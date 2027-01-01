import {normalizeRoutePath, SITE_URL, toAbsoluteImageUrl, toCanonicalUrl} from './siteConfig';
import {OFFICIAL_AUTHOR} from '../data/author';

export interface LiveAggregateRating {
  averageRating: number;
  ratingCount: number;
  reviewCount: number;
}

/**
 * Validates and converts a raw image path into a crawlable absolute HTTPS URL.
 * Rejects empty strings, null/undefined, "undefined"/"null" artifacts, and data URIs.
 */
export function resolveValidAbsoluteImageUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (
    lower === 'undefined' ||
    lower === 'null' ||
    lower.endsWith('/undefined') ||
    lower.endsWith('undefined') ||
    lower.endsWith('/null') ||
    lower.startsWith('data:') ||
    lower.startsWith('javascript:') ||
    lower.startsWith('blob:')
  ) {
    return null;
  }

  const absolute = toAbsoluteImageUrl(trimmed);
  if (!absolute) return null;

  try {
    const parsed = new URL(absolute);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (parsed.pathname.toLowerCase().includes('undefined')) return null;
    return parsed.protocol === 'http:'
      ? `https://${parsed.host}${parsed.pathname}${parsed.search}`
      : parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Normalizes an image field (string or array) into a deduplicated array of valid
 * absolute HTTPS image URLs.
 */
export function normalizeImageList(rawImage: unknown, fallbackImage?: string): string[] {
  const candidates: unknown[] = Array.isArray(rawImage) ? rawImage : [rawImage];
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const item of candidates) {
    let candidateUrl: unknown = item;
    if (item && typeof item === 'object' && 'url' in (item as Record<string, unknown>)) {
      candidateUrl = (item as Record<string, unknown>).url;
    }
    const resolved = resolveValidAbsoluteImageUrl(candidateUrl);
    if (resolved && !seen.has(resolved)) {
      seen.add(resolved);
      valid.push(resolved);
    }
  }

  if (valid.length === 0 && fallbackImage) {
    const resolvedFallback = resolveValidAbsoluteImageUrl(fallbackImage);
    if (resolvedFallback) {
      valid.push(resolvedFallback);
    }
  }

  return valid;
}

/**
 * Normalizes recipeInstructions into clean Schema.org HowToStep objects:
 * - Always includes @type: 'HowToStep', position, name, text
 * - Includes valid anchor url when available
 * - Includes image ONLY when a real, valid absolute HTTPS step image exists (never null/undefined)
 */
export function normalizeRecipeInstructions(
  rawInstructions: unknown,
  canonicalUrl: string,
): Record<string, unknown>[] {
  if (!Array.isArray(rawInstructions)) return [];

  const steps: Record<string, unknown>[] = [];
  rawInstructions.forEach((entry, index) => {
    const position = index + 1;

    if (typeof entry === 'string') {
      const text = entry.trim();
      if (!text) return;
      steps.push({
        '@type': 'HowToStep',
        position,
        name: `Step ${position}`,
        text,
        url: `${canonicalUrl}#step-${position}`,
      });
      return;
    }

    if (entry && typeof entry === 'object') {
      const obj = entry as Record<string, unknown>;
      const rawText = typeof obj.text === 'string' ? obj.text.trim() : '';
      if (!rawText) return;

      const rawName = typeof obj.name === 'string' && obj.name.trim()
        ? obj.name.trim()
        : `Step ${position}`;

      const rawPos =
        typeof obj.position === 'number' && Number.isInteger(obj.position) && obj.position > 0
          ? obj.position
          : position;

      let stepUrl: string | undefined;
      if (typeof obj.url === 'string' && obj.url.trim()) {
        const trimmedUrl = obj.url.trim();
        if (trimmedUrl.startsWith('https://') || trimmedUrl.startsWith('http://')) {
          stepUrl = trimmedUrl;
        } else if (trimmedUrl.startsWith('#')) {
          stepUrl = `${canonicalUrl}${trimmedUrl}`;
        }
      } else {
        stepUrl = `${canonicalUrl}#step-${rawPos}`;
      }

      const stepImage = resolveValidAbsoluteImageUrl(obj.image);

      const cleanStep: Record<string, unknown> = {
        '@type': 'HowToStep',
        position: rawPos,
        name: rawName,
        text: rawText,
        ...(stepUrl ? {url: stepUrl} : {}),
        ...(stepImage ? {image: stepImage} : {}),
      };
      steps.push(cleanStep);
    }
  });

  return steps;
}

/**
 * Extracts a canonical recipe identifier from a route path (e.g., last path segment).
 */
export function deriveRecipeIdFromPath(routePath: string): string {
  const normalized = normalizeRoutePath(routePath);
  const parts = normalized.split('/').filter(Boolean);
  return parts[parts.length - 1] ?? '';
}

function stripContext(entity: Record<string, unknown>): Record<string, unknown> {
  const copy = {...entity};
  delete copy['@context'];
  return copy;
}

function flattenSchemaEntities(
  schema: Record<string, unknown> | Record<string, unknown>[],
): Record<string, unknown>[] {
  const inputs = Array.isArray(schema) ? schema : [schema];
  const flattened: Record<string, unknown>[] = [];

  for (const item of inputs) {
    if (!item || typeof item !== 'object') continue;
    if (Array.isArray(item['@graph'])) {
      for (const node of item['@graph']) {
        if (node && typeof node === 'object') {
          flattened.push(stripContext(node as Record<string, unknown>));
        }
      }
    } else {
      flattened.push(stripContext(item));
    }
  }

  return flattened;
}

export interface NormalizedSchemaResult {
  graphPayload: Record<string, unknown>;
  primaryImage: string | null;
  hasRecipe: boolean;
}

/**
 * Produces a single, valid Schema.org JSON-LD @graph document:
 * - Includes Organization once
 * - Guarantees at most ONE primary Recipe entity per page (prevents duplicates)
 * - Ensures every Recipe has a valid non-empty absolute HTTPS image array
 * - Cleans HowToStep instructions (removes broken/null step images, ensures position/name/text/url)
 * - Explicitly excludes VideoObject and video properties (no fabricated videos)
 * - Injects genuine aggregateRating ONLY when real approved ratings exist (ratingCount > 0)
 */
export function buildNormalizedJsonLd(
  schema: Record<string, unknown> | Record<string, unknown>[],
  options: {
    origin: string;
    canonicalUrl: string;
    fallbackImage?: string;
    liveRating?: LiveAggregateRating | null;
  },
): NormalizedSchemaResult {
  const {origin, canonicalUrl, fallbackImage, liveRating} = options;
  const entities = flattenSchemaEntities(schema);

  const canonicalAboutUrl = toCanonicalUrl(OFFICIAL_AUTHOR.aboutPath);
  const canonicalAuthorImage = resolveValidAbsoluteImageUrl(OFFICIAL_AUTHOR.photoPath);
  const canonicalAuthorId = `${canonicalAboutUrl}#author`;

  const canonicalAuthorPerson: Record<string, unknown> = {
    '@type': 'Person',
    '@id': canonicalAuthorId,
    name: OFFICIAL_AUTHOR.name,
    url: canonicalAboutUrl,
    ...(canonicalAuthorImage ? {image: canonicalAuthorImage} : {}),
  };

  const orgSchema: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: OFFICIAL_AUTHOR.websiteName,
    url: origin,
    email: OFFICIAL_AUTHOR.email,
    founder: canonicalAuthorPerson,
  };

  const resultEntities: Record<string, unknown>[] = [];
  const seenPersonIds = new Set<string>();
  let hasOrganization = false;
  let hasRecipe = false;
  let primaryImage: string | null = resolveValidAbsoluteImageUrl(fallbackImage);

  for (const rawEntity of entities) {
    const typeVal = rawEntity['@type'];
    const types = Array.isArray(typeVal) ? typeVal : [typeVal];

    // Never emit VideoObject (CRAVE & COOK does not publish tutorial videos)
    if (types.includes('VideoObject')) {
      continue;
    }

    if (types.includes('Organization')) {
      if (hasOrganization) continue;
      hasOrganization = true;
      resultEntities.push(rawEntity);
      continue;
    }

    if (types.includes('Person')) {
      const personId = typeof rawEntity['@id'] === 'string' ? rawEntity['@id'] : `${canonicalAuthorId}:${String(rawEntity.name ?? '')}`;
      if (seenPersonIds.has(personId)) continue;
      seenPersonIds.add(personId);
      resultEntities.push(rawEntity);
      continue;
    }

    if (types.includes('Recipe')) {
      // Duplicate Recipe schema prevention: strictly one primary Recipe entity per page
      if (hasRecipe) continue;
      hasRecipe = true;

      const recipe: Record<string, unknown> = {...rawEntity};
      delete recipe.video;
      delete recipe.aggregateRating;

      // Normalize canonical Recipe author consistently across all recipe pages
      recipe.author = canonicalAuthorPerson;
      if (!recipe.publisher) {
        recipe.publisher = {'@id': `${SITE_URL}/#organization`};
      }

      // Guarantee canonical URL & mainEntityOfPage
      if (!recipe.url || typeof recipe.url !== 'string') {
        recipe.url = canonicalUrl;
      }
      if (!recipe.mainEntityOfPage) {
        recipe.mainEntityOfPage = {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        };
      }

      // Normalize required Recipe images (absolute HTTPS URLs only)
      const normalizedImages = normalizeImageList(recipe.image, fallbackImage);
      if (normalizedImages.length > 0) {
        recipe.image = normalizedImages;
        primaryImage = normalizedImages[0];
      }

      // Normalize HowToStep recipeInstructions cleanly
      const normalizedSteps = normalizeRecipeInstructions(recipe.recipeInstructions, canonicalUrl);
      if (normalizedSteps.length > 0) {
        recipe.recipeInstructions = normalizedSteps;
      }

      // Ensure dateModified is present when datePublished exists
      if (typeof recipe.datePublished === 'string' && !recipe.dateModified) {
        recipe.dateModified = recipe.datePublished;
      }

      // Clean keywords if empty
      if (typeof recipe.keywords === 'string' && !recipe.keywords.trim()) {
        delete recipe.keywords;
      }

      // Inject genuine aggregateRating ONLY when real approved ratings exist
      if (
        liveRating &&
        Number.isFinite(liveRating.ratingCount) &&
        liveRating.ratingCount > 0 &&
        Number.isFinite(liveRating.averageRating) &&
        liveRating.averageRating >= 1 &&
        liveRating.averageRating <= 5
      ) {
        const roundedAvg = Math.round(liveRating.averageRating * 10) / 10;
        const agg: Record<string, unknown> = {
          '@type': 'AggregateRating',
          ratingValue: roundedAvg,
          ratingCount: liveRating.ratingCount,
          bestRating: 5,
          worstRating: 1,
        };
        if (Number.isFinite(liveRating.reviewCount) && liveRating.reviewCount > 0) {
          agg.reviewCount = liveRating.reviewCount;
        }
        recipe.aggregateRating = agg;
      }

      resultEntities.push(recipe);
      continue;
    }

    // Normalize Article author when authored by Vaishnavi Tomar
    if (types.includes('Article') && rawEntity.author && typeof rawEntity.author === 'object') {
      const articleAuthor = rawEntity.author as Record<string, unknown>;
      if (articleAuthor.name === OFFICIAL_AUTHOR.name) {
        resultEntities.push({
          ...rawEntity,
          author: canonicalAuthorPerson,
        });
        continue;
      }
    }

    // Extract primary image from non-recipe schemas if available
    if (!primaryImage && rawEntity.image) {
      const imgs = normalizeImageList(rawEntity.image);
      if (imgs.length > 0) primaryImage = imgs[0];
    }

    resultEntities.push(rawEntity);
  }

  const finalGraph = hasOrganization ? resultEntities : [orgSchema, ...resultEntities];

  return {
    graphPayload: {
      '@context': 'https://schema.org',
      '@graph': finalGraph,
    },
    primaryImage,
    hasRecipe,
  };
}
