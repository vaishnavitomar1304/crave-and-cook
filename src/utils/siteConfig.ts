export const SITE_URL = 'https://www.craveandcook.online';

export function normalizeRoutePath(routePath: string): string {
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
