import crypto from 'crypto';

// Runtime fallback signing key for local development if REVIEW_TOKEN_SECRET is unset
const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

export const REVIEWER_COOKIE_NAME = 'cc_rev_id';
export const CSRF_HEADER_NAME = 'x-requested-with';
export const CSRF_HEADER_VALUE = 'CraveAndCook-Reviews';
export const MAX_REVIEW_LENGTH = 1200;
export const MAX_NAME_LENGTH = 60;
export const MIN_NAME_LENGTH = 2;

const RECIPE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{1,120}$/;

function getSigningSecret(): string {
  const configured = process.env.REVIEW_TOKEN_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  return EPHEMERAL_FALLBACK_SECRET;
}

export function hmacSha256Hex(value: string, scope = 'default'): string {
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${scope}:${value}`)
    .digest('hex');
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Parses HTTP Cookie header into key-value map safely.
 */
export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}

export function createSignedReviewerToken(): {rawToken: string; reviewerHash: string} {
  const id = crypto.randomUUID();
  const sig = hmacSha256Hex(id, 'reviewer-cookie');
  const rawToken = `${id}.${sig}`;
  return {
    rawToken,
    reviewerHash: hmacSha256Hex(id, 'reviewer-identity'),
  };
}

export function verifySignedReviewerToken(token: string | undefined): {
  valid: boolean;
  reviewerHash: string | null;
} {
  if (!token || typeof token !== 'string') {
    return {valid: false, reviewerHash: null};
  }
  const dotIdx = token.lastIndexOf('.');
  if (dotIdx <= 0 || dotIdx === token.length - 1) {
    return {valid: false, reviewerHash: null};
  }
  const id = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (id.length < 16 || id.length > 80) {
    return {valid: false, reviewerHash: null};
  }
  const expectedSig = hmacSha256Hex(id, 'reviewer-cookie');
  if (!safeEqualStrings(sig, expectedSig)) {
    return {valid: false, reviewerHash: null};
  }
  return {
    valid: true,
    reviewerHash: hmacSha256Hex(id, 'reviewer-identity'),
  };
}

export function buildReviewerSetCookie(rawToken: string, isHttps: boolean): string {
  const encoded = encodeURIComponent(rawToken);
  const base = `${REVIEWER_COOKIE_NAME}=${encoded}; Path=/; Max-Age=31536000; HttpOnly`;
  if (isHttps) {
    return `${base}; Secure; SameSite=None; Partitioned`;
  }
  return `${base}; SameSite=Lax`;
}

export function extractClientIpHash(headers: Record<string, string | string[] | undefined>): string {
  const xff = headers['x-forwarded-for'];
  const raw = Array.isArray(xff) ? xff[0] : xff || headers['x-real-ip'] || 'unknown';
  const ip = String(raw).split(',')[0].trim() || 'unknown';
  return hmacSha256Hex(ip, 'client-ip');
}

export function isRequestHttps(headers: Record<string, string | string[] | undefined>): boolean {
  const proto = headers['x-forwarded-proto'];
  const protoVal = Array.isArray(proto) ? proto[0] : proto || '';
  if (protoVal.toLowerCase().startsWith('https')) return true;
  if (process.env.VERCEL === '1' || process.env.NODE_ENV === 'production') return true;
  return false;
}

/**
 * Verifies CSRF protection for state-changing requests:
 * - Requires custom X-Requested-With header (blocks cross-site form submits)
 * - Validates Origin host against X-Forwarded-Host / Host when Origin header is present
 */
export function verifyCsrfHeaders(headers: Record<string, string | string[] | undefined>): {
  ok: boolean;
  reason?: string;
} {
  const customHeaderRaw = headers[CSRF_HEADER_NAME];
  const customHeader = Array.isArray(customHeaderRaw) ? customHeaderRaw[0] : customHeaderRaw;
  if (customHeader !== CSRF_HEADER_VALUE) {
    return {ok: false, reason: 'Missing or invalid security header.'};
  }

  const originRaw = headers.origin;
  const origin = Array.isArray(originRaw) ? originRaw[0] : originRaw;
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      const fwdHostRaw = headers['x-forwarded-host'];
      const hostRaw = headers.host;
      const expectedHosts = new Set<string>();
      for (const h of [fwdHostRaw, hostRaw]) {
        const val = Array.isArray(h) ? h[0] : h;
        if (val) {
          val
            .split(',')
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean)
            .forEach((s) => expectedHosts.add(s));
        }
      }
      if (expectedHosts.size > 0 && !expectedHosts.has(originHost)) {
        return {ok: false, reason: 'Cross-origin request rejected.'};
      }
    } catch {
      return {ok: false, reason: 'Invalid request origin.'};
    }
  }

  return {ok: true};
}

export function validateRecipeId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase();
  if (!RECIPE_ID_PATTERN.test(cleaned)) return null;
  return cleaned;
}

/**
 * Strips HTML tags, script/style payloads, dangerous URL schemes, and control chars.
 */
export function sanitizePlainText(input: string): string {
  return input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/vbscript\s*:/gi, '')
    .replace(/data\s*:\s*text\/html/gi, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const SPAM_KEYWORDS = [
  'casino',
  'poker',
  'viagra',
  'cialis',
  'crypto profit',
  'forex signal',
  'whatsapp me',
  'telegram me',
  'buy followers',
  'seo service',
  'backlinks',
  'loan approval',
  'earn money fast',
  'free gift card',
  'click here',
  'dm for promo',
  'check my profile',
];

const ABUSIVE_WORDS = [
  'fuck',
  'fucking',
  'shit',
  'bitch',
  'asshole',
  'bastard',
  'cunt',
  'slut',
  'whore',
  'motherfucker',
  'nigger',
  'faggot',
];

export interface ReviewValidationResult {
  ok: boolean;
  error?: string;
  recipeId?: string;
  displayName?: string;
  rating?: number;
  reviewText?: string | null;
  spamScore: number;
  spamFlags: string[];
}

export function validateAndAnalyzeReviewInput(body: unknown): ReviewValidationResult {
  if (!body || typeof body !== 'object') {
    return {ok: false, error: 'Invalid submission payload.', spamScore: 0, spamFlags: []};
  }

  const data = body as Record<string, unknown>;

  // Honeypot anti-bot field must remain empty
  if (typeof data.website === 'string' && data.website.trim().length > 0) {
    return {
      ok: false,
      error: 'Unable to process this submission.',
      spamScore: 100,
      spamFlags: ['honeypot_triggered'],
    };
  }

  // Lightweight timing check (reject impossibly fast automated posts under 900ms if provided)
  if (typeof data.formLoadedAt === 'number' && Number.isFinite(data.formLoadedAt)) {
    const elapsedMs = Date.now() - data.formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < 900) {
      return {
        ok: false,
        error: 'Please take a moment before submitting your rating.',
        spamScore: 80,
        spamFlags: ['too_fast_submission'],
      };
    }
  }

  const recipeId = validateRecipeId(data.recipeId);
  if (!recipeId) {
    return {ok: false, error: 'Invalid recipe identifier.', spamScore: 0, spamFlags: []};
  }

  const rawRating = Number(data.rating);
  if (!Number.isInteger(rawRating) || rawRating < 1 || rawRating > 5) {
    return {
      ok: false,
      error: 'Please select a star rating between 1 and 5.',
      spamScore: 0,
      spamFlags: [],
    };
  }

  if (typeof data.displayName !== 'string') {
    return {ok: false, error: 'Please enter your display name.', spamScore: 0, spamFlags: []};
  }

  const rawNameOriginal = data.displayName;
  if (/<script|on\w+\s*=|javascript:/i.test(rawNameOriginal)) {
    return {
      ok: false,
      error: 'HTML or script markup is not permitted in display names.',
      spamScore: 90,
      spamFlags: ['html_injection_attempt'],
    };
  }

  const displayName = sanitizePlainText(rawNameOriginal);
  if (displayName.length < MIN_NAME_LENGTH || displayName.length > MAX_NAME_LENGTH) {
    return {
      ok: false,
      error: `Display name must be between ${MIN_NAME_LENGTH} and ${MAX_NAME_LENGTH} characters.`,
      spamScore: 0,
      spamFlags: [],
    };
  }

  if (/https?:\/\/|www\./i.test(displayName)) {
    return {
      ok: false,
      error: 'Links are not permitted in display names.',
      spamScore: 70,
      spamFlags: ['url_in_name'],
    };
  }

  let reviewText: string | null = null;
  if (data.reviewText !== undefined && data.reviewText !== null) {
    if (typeof data.reviewText !== 'string') {
      return {ok: false, error: 'Review text must be plain text.', spamScore: 0, spamFlags: []};
    }
    if (/<script|on\w+\s*=|javascript:/i.test(data.reviewText)) {
      return {
        ok: false,
        error: 'HTML or script code is not permitted in reviews.',
        spamScore: 95,
        spamFlags: ['html_injection_attempt'],
      };
    }
    const sanitized = sanitizePlainText(data.reviewText);
    if (sanitized.length > MAX_REVIEW_LENGTH) {
      return {
        ok: false,
        error: `Review text cannot exceed ${MAX_REVIEW_LENGTH} characters.`,
        spamScore: 0,
        spamFlags: [],
      };
    }
    reviewText = sanitized.length > 0 ? sanitized : null;
  }

  // Spam & abuse heuristics
  const combinedLower = `${displayName} ${reviewText ?? ''}`.toLowerCase();
  const spamFlags: string[] = [];
  let spamScore = 0;

  // Abusive language blocklist
  for (const word of ABUSIVE_WORDS) {
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    if (regex.test(combinedLower)) {
      return {
        ok: false,
        error: 'Please keep reviews respectful and free of abusive language.',
        spamScore: 95,
        spamFlags: ['abusive_language'],
      };
    }
  }

  // URL count check
  const urlMatches = combinedLower.match(/(https?:\/\/|www\.|\b[a-z0-9-]+\.(ru|xyz|top|click|loan|gq)\b)/gi);
  if (urlMatches && urlMatches.length >= 2) {
    return {
      ok: false,
      error: 'Multiple links are not allowed in recipe reviews.',
      spamScore: 95,
      spamFlags: ['multiple_urls'],
    };
  }
  if (urlMatches && urlMatches.length === 1) {
    spamScore += 45;
    spamFlags.push('contains_url');
  }

  // Promo / spam keywords
  for (const phrase of SPAM_KEYWORDS) {
    if (combinedLower.includes(phrase)) {
      spamScore += 55;
      spamFlags.push(`spam_phrase:${phrase}`);
    }
  }
  if (spamScore >= 85) {
    return {
      ok: false,
      error: 'Your submission was flagged as promotional spam and could not be accepted.',
      spamScore: Math.min(100, spamScore),
      spamFlags,
    };
  }

  // Repeated characters / shouting caps
  if (/(.)\1{6,}/.test(combinedLower)) {
    spamScore += 30;
    spamFlags.push('repeated_characters');
  }
  if (reviewText && reviewText.length >= 30) {
    const letters = reviewText.replace(/[^a-zA-Z]/g, '');
    const upper = reviewText.replace(/[^A-Z]/g, '');
    if (letters.length >= 20 && upper.length / letters.length > 0.8) {
      spamScore += 25;
      spamFlags.push('excessive_caps');
    }
  }

  return {
    ok: true,
    recipeId,
    displayName,
    rating: rawRating,
    reviewText,
    spamScore: Math.min(100, spamScore),
    spamFlags,
  };
}

// ============================================================
// Admin Password Hashing (scrypt) & Short-Lived Bearer Tokens
// ============================================================

export function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyHashedAdminPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  const derivedHex = crypto.scryptSync(password, salt, 64).toString('hex');
  return safeEqualStrings(derivedHex, expectedHex);
}

export function verifyEnvAdminPassword(password: string): boolean {
  const envPass = process.env.ADMIN_MODERATION_PASSWORD;
  if (!envPass || envPass.trim().length === 0) return false;
  // Hash both with fixed salt via sha256 to normalize length before timingSafeEqual
  const a = crypto.createHash('sha256').update(password).digest('hex');
  const b = crypto.createHash('sha256').update(envPass).digest('hex');
  return safeEqualStrings(a, b);
}

export function createAdminBearerToken(): {token: string; expiresAt: number} {
  const expiresAt = Date.now() + 8 * 60 * 60 * 1000; // 8 hours
  const nonce = crypto.randomBytes(16).toString('hex');
  const payload = Buffer.from(JSON.stringify({role: 'admin', exp: expiresAt, nonce})).toString(
    'base64url',
  );
  const sig = hmacSha256Hex(payload, 'admin-session');
  return {
    token: `${payload}.${sig}`,
    expiresAt,
  };
}

export function verifyAdminBearerHeader(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length).trim();
  const dotIdx = token.lastIndexOf('.');
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = hmacSha256Hex(payload, 'admin-session');
  if (!safeEqualStrings(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp !== 'number' || Date.now() > parsed.exp) return false;
    return true;
  } catch {
    return false;
  }
}
