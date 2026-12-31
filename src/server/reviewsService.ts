import crypto from 'crypto';
import {executeSql} from './dbClient';
import {
  hashAdminPassword,
  verifyEnvAdminPassword,
  verifyHashedAdminPassword,
} from './reviewSecurity';

export type ReviewStatus = 'pending' | 'approved' | 'rejected' | 'hidden';

export interface PublicReviewItem {
  id: string;
  recipeId: string;
  displayName: string;
  rating: number;
  reviewText: string | null;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewerOwnItem extends PublicReviewItem {
  status: ReviewStatus;
}

export interface AdminReviewItem extends ReviewerOwnItem {
  spamScore: number;
  spamFlags: string[];
}

export interface AggregateRatingSummary {
  averageRating: number;
  ratingCount: number;
  reviewCount: number;
}

// Lightweight per-recipe server-side cache (60s TTL, explicitly invalidated on moderation changes)
interface CachedSummary {
  summary: AggregateRatingSummary;
  expiresAt: number;
}

const SUMMARY_CACHE_TTL_MS = 60_000;
const summaryCache = new Map<string, CachedSummary>();

export function invalidateRecipeSummaryCache(recipeId: string): void {
  summaryCache.delete(recipeId);
}

export async function getRecipeAggregateSummary(
  recipeId: string,
): Promise<AggregateRatingSummary> {
  const cached = summaryCache.get(recipeId);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.summary;
  }

  const result = await executeSql<{
    rating_count: number | string | null;
    avg_rating: number | string | null;
    review_count: number | string | null;
  }>(
    `SELECT
       COUNT(*) AS rating_count,
       AVG(rating) AS avg_rating,
       SUM(CASE WHEN review_text IS NOT NULL AND TRIM(review_text) <> '' THEN 1 ELSE 0 END) AS review_count
     FROM recipe_reviews
     WHERE recipe_id = $1 AND status = 'approved'`,
    [recipeId],
  );

  const row = result.rows[0];
  const ratingCount = Number(row?.rating_count ?? 0) || 0;
  const rawAvg = Number(row?.avg_rating ?? 0) || 0;
  const reviewCount = Number(row?.review_count ?? 0) || 0;

  const summary: AggregateRatingSummary = {
    averageRating: ratingCount > 0 ? Math.round(rawAvg * 10) / 10 : 0,
    ratingCount,
    reviewCount,
  };

  summaryCache.set(recipeId, {
    summary,
    expiresAt: Date.now() + SUMMARY_CACHE_TTL_MS,
  });

  return summary;
}

function mapPublicRow(row: Record<string, unknown>): PublicReviewItem {
  return {
    id: String(row.id),
    recipeId: String(row.recipe_id),
    displayName: String(row.display_name),
    rating: Number(row.rating),
    reviewText: typeof row.review_text === 'string' && row.review_text.trim() ? row.review_text : null,
    isVerified: Boolean(row.is_verified === true || row.is_verified === 1),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapAdminRow(row: Record<string, unknown>): AdminReviewItem {
  let flags: string[] = [];
  if (typeof row.spam_flags === 'string') {
    try {
      const parsed = JSON.parse(row.spam_flags);
      if (Array.isArray(parsed)) flags = parsed.map(String);
    } catch {
      flags = [];
    }
  }
  return {
    ...mapPublicRow(row),
    status: String(row.status) as ReviewStatus,
    spamScore: Number(row.spam_score ?? 0) || 0,
    spamFlags: flags,
  };
}

export async function getPublicRecipeReviews(params: {
  recipeId: string;
  page: number;
  limit: number;
  reviewerHash: string | null;
  summaryOnly?: boolean;
}): Promise<{
  summary: AggregateRatingSummary;
  reviews: PublicReviewItem[];
  page: number;
  limit: number;
  totalApproved: number;
  hasMore: boolean;
  myReview: ReviewerOwnItem | null;
}> {
  const {recipeId, reviewerHash, summaryOnly} = params;
  const safeLimit = Math.min(20, Math.max(1, Math.floor(params.limit || 6)));
  const safePage = Math.max(1, Math.floor(params.page || 1));
  const offset = (safePage - 1) * safeLimit;

  const summary = await getRecipeAggregateSummary(recipeId);

  if (summaryOnly) {
    return {
      summary,
      reviews: [],
      page: safePage,
      limit: safeLimit,
      totalApproved: summary.ratingCount,
      hasMore: false,
      myReview: null,
    };
  }

  const listResult = await executeSql<Record<string, unknown>>(
    `SELECT id, recipe_id, display_name, rating, review_text, is_verified, created_at, updated_at
     FROM recipe_reviews
     WHERE recipe_id = $1 AND status = 'approved'
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    [recipeId, safeLimit, offset],
  );

  let myReview: ReviewerOwnItem | null = null;
  if (reviewerHash) {
    const ownResult = await executeSql<Record<string, unknown>>(
      `SELECT id, recipe_id, display_name, rating, review_text, status, is_verified, created_at, updated_at
       FROM recipe_reviews
       WHERE recipe_id = $1 AND reviewer_hash = $2
       LIMIT 1`,
      [recipeId, reviewerHash],
    );
    if (ownResult.rows[0]) {
      const row = ownResult.rows[0];
      myReview = {
        ...mapPublicRow(row),
        status: String(row.status) as ReviewStatus,
      };
    }
  }

  const reviews = listResult.rows.map(mapPublicRow);
  const totalApproved = summary.ratingCount;
  const hasMore = offset + reviews.length < totalApproved;

  return {
    summary,
    reviews,
    page: safePage,
    limit: safeLimit,
    totalApproved,
    hasMore,
    myReview,
  };
}

export async function submitNewReview(input: {
  recipeId: string;
  reviewerHash: string;
  displayName: string;
  rating: number;
  reviewText: string | null;
  spamScore: number;
  spamFlags: string[];
}): Promise<
  | {ok: true; review: ReviewerOwnItem}
  | {ok: false; duplicate: true; existingReview: ReviewerOwnItem}
> {
  // Check existing active rating for this reviewer on this recipe
  const existing = await executeSql<Record<string, unknown>>(
    `SELECT id, recipe_id, display_name, rating, review_text, status, is_verified, created_at, updated_at
     FROM recipe_reviews
     WHERE recipe_id = $1 AND reviewer_hash = $2
     LIMIT 1`,
    [input.recipeId, input.reviewerHash],
  );

  if (existing.rows[0]) {
    const row = existing.rows[0];
    return {
      ok: false,
      duplicate: true,
      existingReview: {
        ...mapPublicRow(row),
        status: String(row.status) as ReviewStatus,
      },
    };
  }

  const id = crypto.randomUUID();
  const nowIso = new Date().toISOString();
  const flagsJson = JSON.stringify(input.spamFlags);

  try {
    await executeSql(
      `INSERT INTO recipe_reviews (
        id, recipe_id, reviewer_hash, display_name, rating, review_text,
        status, is_verified, spam_score, spam_flags, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, 'pending', $7, $8, $9, $10, $11)`,
      [
        id,
        input.recipeId,
        input.reviewerHash,
        input.displayName,
        input.rating,
        input.reviewText,
        false,
        input.spamScore,
        flagsJson,
        nowIso,
        nowIso,
      ],
    );
  } catch (err) {
    // Handle concurrent unique constraint race cleanly
    const raceExisting = await executeSql<Record<string, unknown>>(
      `SELECT id, recipe_id, display_name, rating, review_text, status, is_verified, created_at, updated_at
       FROM recipe_reviews
       WHERE recipe_id = $1 AND reviewer_hash = $2
       LIMIT 1`,
      [input.recipeId, input.reviewerHash],
    );
    if (raceExisting.rows[0]) {
      const row = raceExisting.rows[0];
      return {
        ok: false,
        duplicate: true,
        existingReview: {
          ...mapPublicRow(row),
          status: String(row.status) as ReviewStatus,
        },
      };
    }
    throw err;
  }

  return {
    ok: true,
    review: {
      id,
      recipeId: input.recipeId,
      displayName: input.displayName,
      rating: input.rating,
      reviewText: input.reviewText,
      status: 'pending',
      isVerified: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  };
}

export async function updateExistingReview(input: {
  recipeId: string;
  reviewerHash: string;
  displayName: string;
  rating: number;
  reviewText: string | null;
  spamScore: number;
  spamFlags: string[];
}): Promise<{ok: true; review: ReviewerOwnItem} | {ok: false; notFound: true}> {
  const existing = await executeSql<Record<string, unknown>>(
    `SELECT id, created_at, is_verified
     FROM recipe_reviews
     WHERE recipe_id = $1 AND reviewer_hash = $2
     LIMIT 1`,
    [input.recipeId, input.reviewerHash],
  );

  if (!existing.rows[0]) {
    return {ok: false, notFound: true};
  }

  const nowIso = new Date().toISOString();
  const flagsJson = JSON.stringify(input.spamFlags);

  // Edited reviews return to 'pending' moderation so unmoderated spam cannot be snuck in via edit
  await executeSql(
    `UPDATE recipe_reviews
     SET display_name = $1,
         rating = $2,
         review_text = $3,
         status = 'pending',
         spam_score = $4,
         spam_flags = $5,
         updated_at = $6
     WHERE recipe_id = $7 AND reviewer_hash = $8`,
    [
      input.displayName,
      input.rating,
      input.reviewText,
      input.spamScore,
      flagsJson,
      nowIso,
      input.recipeId,
      input.reviewerHash,
    ],
  );

  invalidateRecipeSummaryCache(input.recipeId);

  return {
    ok: true,
    review: {
      id: String(existing.rows[0].id),
      recipeId: input.recipeId,
      displayName: input.displayName,
      rating: input.rating,
      reviewText: input.reviewText,
      status: 'pending',
      isVerified: Boolean(existing.rows[0].is_verified === true || existing.rows[0].is_verified === 1),
      createdAt: String(existing.rows[0].created_at),
      updatedAt: nowIso,
    },
  };
}

// ============================================================
// Persistent DB-Backed Rate Limiting
// ============================================================

export async function checkRateLimit(params: {
  bucketKey: string;
  maxHits: number;
  windowSeconds: number;
}): Promise<{allowed: boolean; retryAfterSeconds: number}> {
  const {bucketKey, maxHits, windowSeconds} = params;
  const now = Date.now();
  const nowIso = new Date(now).toISOString();

  const existing = await executeSql<{window_start: string; hit_count: number | string}>(
    `SELECT window_start, hit_count FROM review_rate_limits WHERE bucket_key = $1 LIMIT 1`,
    [bucketKey],
  );

  if (!existing.rows[0]) {
    await executeSql(
      `INSERT INTO review_rate_limits (bucket_key, window_start, hit_count) VALUES ($1, $2, 1)`,
      [bucketKey, nowIso],
    );
    return {allowed: true, retryAfterSeconds: 0};
  }

  const windowStartMs = new Date(String(existing.rows[0].window_start)).getTime();
  const currentCount = Number(existing.rows[0].hit_count ?? 0) || 0;
  const elapsedSeconds = (now - windowStartMs) / 1000;

  if (!Number.isFinite(windowStartMs) || elapsedSeconds >= windowSeconds) {
    await executeSql(
      `UPDATE review_rate_limits SET window_start = $1, hit_count = 1 WHERE bucket_key = $2`,
      [nowIso, bucketKey],
    );
    return {allowed: true, retryAfterSeconds: 0};
  }

  if (currentCount >= maxHits) {
    const retryAfter = Math.max(1, Math.ceil(windowSeconds - elapsedSeconds));
    return {allowed: false, retryAfterSeconds: retryAfter};
  }

  await executeSql(
    `UPDATE review_rate_limits SET hit_count = hit_count + 1 WHERE bucket_key = $1`,
    [bucketKey],
  );
  return {allowed: true, retryAfterSeconds: 0};
}

// ============================================================
// Admin Moderation Operations
// ============================================================

export async function listAdminReviews(params: {
  status?: string;
  recipeId?: string;
  page: number;
  limit: number;
}): Promise<{
  reviews: AdminReviewItem[];
  page: number;
  limit: number;
  total: number;
  counts: {
    all: number;
    pending: number;
    approved: number;
    rejected: number;
    hidden: number;
    suspicious: number;
  };
}> {
  const safeLimit = Math.min(50, Math.max(1, Math.floor(params.limit || 20)));
  const safePage = Math.max(1, Math.floor(params.page || 1));
  const offset = (safePage - 1) * safeLimit;

  const whereClauses: string[] = [];
  const queryParams: unknown[] = [];

  if (params.status && ['pending', 'approved', 'rejected', 'hidden'].includes(params.status)) {
    queryParams.push(params.status);
    whereClauses.push(`status = $${queryParams.length}`);
  } else if (params.status === 'suspicious') {
    whereClauses.push(`spam_score >= 25`);
  }

  if (params.recipeId && params.recipeId.trim()) {
    queryParams.push(params.recipeId.trim().toLowerCase());
    whereClauses.push(`recipe_id = $${queryParams.length}`);
  }

  const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

  const countResult = await executeSql<{total: number | string}>(
    `SELECT COUNT(*) AS total FROM recipe_reviews ${whereSql}`,
    queryParams,
  );
  const total = Number(countResult.rows[0]?.total ?? 0) || 0;

  const listParams = [...queryParams, safeLimit, offset];
  const rowsResult = await executeSql<Record<string, unknown>>(
    `SELECT id, recipe_id, display_name, rating, review_text, status, is_verified,
            spam_score, spam_flags, created_at, updated_at
     FROM recipe_reviews
     ${whereSql}
     ORDER BY created_at DESC
     LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`,
    listParams,
  );

  const summaryCounts = await executeSql<{
    all_cnt: number | string;
    pending_cnt: number | string;
    approved_cnt: number | string;
    rejected_cnt: number | string;
    hidden_cnt: number | string;
    suspicious_cnt: number | string;
  }>(
    `SELECT
       COUNT(*) AS all_cnt,
       SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_cnt,
       SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) AS approved_cnt,
       SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected_cnt,
       SUM(CASE WHEN status = 'hidden' THEN 1 ELSE 0 END) AS hidden_cnt,
       SUM(CASE WHEN spam_score >= 25 THEN 1 ELSE 0 END) AS suspicious_cnt
     FROM recipe_reviews`,
    [],
  );

  const c = summaryCounts.rows[0];

  return {
    reviews: rowsResult.rows.map(mapAdminRow),
    page: safePage,
    limit: safeLimit,
    total,
    counts: {
      all: Number(c?.all_cnt ?? 0) || 0,
      pending: Number(c?.pending_cnt ?? 0) || 0,
      approved: Number(c?.approved_cnt ?? 0) || 0,
      rejected: Number(c?.rejected_cnt ?? 0) || 0,
      hidden: Number(c?.hidden_cnt ?? 0) || 0,
      suspicious: Number(c?.suspicious_cnt ?? 0) || 0,
    },
  };
}

export async function moderateReviewStatus(
  id: string,
  status: ReviewStatus,
): Promise<{ok: true; review: AdminReviewItem} | {ok: false; notFound: true}> {
  const existing = await executeSql<Record<string, unknown>>(
    `SELECT id, recipe_id FROM recipe_reviews WHERE id = $1 LIMIT 1`,
    [id],
  );
  if (!existing.rows[0]) {
    return {ok: false, notFound: true};
  }
  const recipeId = String(existing.rows[0].recipe_id);
  const nowIso = new Date().toISOString();

  await executeSql(
    `UPDATE recipe_reviews SET status = $1, updated_at = $2 WHERE id = $3`,
    [status, nowIso, id],
  );

  invalidateRecipeSummaryCache(recipeId);

  const updated = await executeSql<Record<string, unknown>>(
    `SELECT id, recipe_id, display_name, rating, review_text, status, is_verified,
            spam_score, spam_flags, created_at, updated_at
     FROM recipe_reviews WHERE id = $1 LIMIT 1`,
    [id],
  );

  return {
    ok: true,
    review: mapAdminRow(updated.rows[0]),
  };
}

export async function deleteReviewById(
  id: string,
): Promise<{ok: true; recipeId: string} | {ok: false; notFound: true}> {
  const existing = await executeSql<{recipe_id: string}>(
    `SELECT recipe_id FROM recipe_reviews WHERE id = $1 LIMIT 1`,
    [id],
  );
  if (!existing.rows[0]) {
    return {ok: false, notFound: true};
  }
  const recipeId = String(existing.rows[0].recipe_id);
  await executeSql(`DELETE FROM recipe_reviews WHERE id = $1`, [id]);
  invalidateRecipeSummaryCache(recipeId);
  return {ok: true, recipeId};
}

// ============================================================
// Admin Credentials Management (Env override + one-time claim)
// ============================================================

export async function getAdminSetupState(): Promise<{
  envConfigured: boolean;
  requiresSetup: boolean;
}> {
  const envConfigured = Boolean(
    process.env.ADMIN_MODERATION_PASSWORD && process.env.ADMIN_MODERATION_PASSWORD.trim().length > 0,
  );
  if (envConfigured) {
    return {envConfigured: true, requiresSetup: false};
  }

  const res = await executeSql<{id: number}>(`SELECT id FROM admin_credentials WHERE id = 1 LIMIT 1`, []);
  return {
    envConfigured: false,
    requiresSetup: res.rows.length === 0,
  };
}

export async function claimInitialAdminPassword(password: string): Promise<{ok: boolean; error?: string}> {
  if (password.length < 10) {
    return {ok: false, error: 'Admin password must be at least 10 characters long.'};
  }
  const state = await getAdminSetupState();
  if (state.envConfigured || !state.requiresSetup) {
    return {ok: false, error: 'Admin credentials are already configured.'};
  }

  const hash = hashAdminPassword(password);
  const nowIso = new Date().toISOString();
  try {
    await executeSql(
      `INSERT INTO admin_credentials (id, password_hash, created_at) VALUES (1, $1, $2)`,
      [hash, nowIso],
    );
    return {ok: true};
  } catch {
    return {ok: false, error: 'Admin credentials are already configured.'};
  }
}

export async function authenticateAdminPassword(password: string): Promise<boolean> {
  if (!password || typeof password !== 'string') return false;

  // Configured ADMIN_MODERATION_PASSWORD env var always takes precedence
  if (process.env.ADMIN_MODERATION_PASSWORD && process.env.ADMIN_MODERATION_PASSWORD.trim().length > 0) {
    return verifyEnvAdminPassword(password);
  }

  const res = await executeSql<{password_hash: string}>(
    `SELECT password_hash FROM admin_credentials WHERE id = 1 LIMIT 1`,
    [],
  );
  if (!res.rows[0]?.password_hash) return false;
  return verifyHashedAdminPassword(password, String(res.rows[0].password_hash));
}
