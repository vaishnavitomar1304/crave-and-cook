import {ARTICLES} from '../data/articles';
import {CALCULATORS} from '../data/calculators';
import {CATEGORIES} from '../data/categories';
import {COOKING_GUIDES} from '../data/guides';
import {KNOWLEDGE_TOPICS} from '../data/knowledge';
import {RECIPES} from '../data/recipes';

export const SITE_URL = 'https://www.craveandcook.online';
export const MAX_URLS_PER_SITEMAP = 50000;

export interface SitemapImage {
  loc: string;
  title?: string;
  caption?: string;
}

export interface SitemapEntry {
  loc: string;
  lastmod?: string;
  images?: SitemapImage[];
}

export const STATIC_PUBLIC_ROUTES: string[] = [
  '/',
  '/recipes',
  '/categories',
  '/guides',
  '/knowledge',
  '/articles',
  '/calculators',
  '/meal-planner',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeRoutePath(routePath: string): string {
  const withoutQueryOrHash = routePath.split('?')[0].split('#')[0].trim();
  if (!withoutQueryOrHash || withoutQueryOrHash === '/') {
    return '/';
  }
  const withLeadingSlash = withoutQueryOrHash.startsWith('/')
    ? withoutQueryOrHash
    : `/${withoutQueryOrHash}`;
  return withLeadingSlash.replace(/\/+$/, '');
}

export function toCanonicalUrl(routePath: string): string {
  const normalized = normalizeRoutePath(routePath);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function toAbsoluteImageUrl(imagePath?: string): string | null {
  if (!imagePath) return null;
  const trimmed = imagePath.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://')) return trimmed;
  if (trimmed.startsWith('http://')) {
    return `https://${trimmed.slice('http://'.length)}`;
  }
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${SITE_URL}${normalized}`;
}

function isValidIsoDate(value?: string): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?$/.test(trimmed)) {
    return false;
  }
  return !Number.isNaN(Date.parse(trimmed));
}

export function getSitemapEntries(): SitemapEntry[] {
  const seenLocs = new Set<string>();
  const entries: SitemapEntry[] = [];

  const pushEntry = (entry: SitemapEntry) => {
    if (seenLocs.has(entry.loc)) return;
    seenLocs.add(entry.loc);
    entries.push(entry);
  };

  // 1. Main static & legal pages
  for (const routePath of STATIC_PUBLIC_ROUTES) {
    pushEntry({
      loc: toCanonicalUrl(routePath),
    });
  }

  // 2. Canonical recipe category pages (/recipes/category/:slug)
  for (const category of CATEGORIES) {
    const imgLoc = toAbsoluteImageUrl(category.image);
    pushEntry({
      loc: toCanonicalUrl(`/recipes/category/${category.slug}`),
      images: imgLoc
        ? [
            {
              loc: imgLoc,
              title: category.name,
              caption: category.shortDesc,
            },
          ]
        : undefined,
    });
  }

  // 3. Individual recipe pages (/recipes/:slug)
  for (const recipe of RECIPES) {
    const imgLoc = toAbsoluteImageUrl(recipe.image);
    pushEntry({
      loc: toCanonicalUrl(`/recipes/${recipe.slug}`),
      lastmod: isValidIsoDate(recipe.publishedAt) ? recipe.publishedAt : undefined,
      images: imgLoc
        ? [
            {
              loc: imgLoc,
              title: recipe.title,
              caption: recipe.imageAlt || recipe.summary,
            },
          ]
        : undefined,
    });
  }

  // 4. Food magazine article pages (/articles/:slug)
  for (const article of ARTICLES) {
    const imgLoc = toAbsoluteImageUrl(article.image);
    pushEntry({
      loc: toCanonicalUrl(`/articles/${article.slug}`),
      lastmod: isValidIsoDate(article.publishedAt) ? article.publishedAt : undefined,
      images: imgLoc
        ? [
            {
              loc: imgLoc,
              title: article.title,
              caption: article.imageAlt || article.subtitle,
            },
          ]
        : undefined,
    });
  }

  // 5. Cooking guide pages (/guides/:slug)
  for (const guide of COOKING_GUIDES) {
    const imgLoc = toAbsoluteImageUrl(guide.image);
    pushEntry({
      loc: toCanonicalUrl(`/guides/${guide.slug}`),
      images: imgLoc
        ? [
            {
              loc: imgLoc,
              title: guide.title,
              caption: guide.imageAlt || guide.intro,
            },
          ]
        : undefined,
    });
  }

  // 6. Food knowledge hub topic pages (/knowledge/:slug)
  for (const topic of KNOWLEDGE_TOPICS) {
    pushEntry({
      loc: toCanonicalUrl(`/knowledge/${topic.slug}`),
    });
  }

  // 7. Individual food calculator pages (/calculators/:slug)
  for (const calc of CALCULATORS) {
    pushEntry({
      loc: toCanonicalUrl(`/calculators/${calc.slug}`),
    });
  }

  if (entries.length > MAX_URLS_PER_SITEMAP) {
    throw new Error(
      `Sitemap URL count (${entries.length}) exceeds the ${MAX_URLS_PER_SITEMAP} single-file protocol limit; split into a sitemap index.`,
    );
  }

  return entries;
}

export function renderUrlsetXml(entries: SitemapEntry[]): string {
  const hasImages = entries.some((entry) => entry.images && entry.images.length > 0);
  const urlsetAttributes = hasImages
    ? 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

  const urlBlocks = entries.map((entry) => {
    const lines: string[] = ['  <url>', `    <loc>${escapeXml(entry.loc)}</loc>`];

    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    }

    if (entry.images) {
      for (const image of entry.images) {
        lines.push('    <image:image>');
        lines.push(`      <image:loc>${escapeXml(image.loc)}</image:loc>`);
        if (image.title) {
          lines.push(`      <image:title>${escapeXml(image.title)}</image:title>`);
        }
        if (image.caption) {
          lines.push(`      <image:caption>${escapeXml(image.caption)}</image:caption>`);
        }
        lines.push('    </image:image>');
      }
    }

    lines.push('  </url>');
    return lines.join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset ${urlsetAttributes}>`,
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateSitemapIndexXml(sitemapLocs: string[]): string {
  const items = sitemapLocs.map((loc) =>
    ['  <sitemap>', `    <loc>${escapeXml(loc)}</loc>`, '  </sitemap>'].join('\n'),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...items,
    '</sitemapindex>',
    '',
  ].join('\n');
}

export function generateSitemapXml(): string {
  return renderUrlsetXml(getSitemapEntries());
}

export function generateRobotsTxt(): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n');
}
