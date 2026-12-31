import {useEffect} from 'react';
import {normalizeRoutePath, SITE_URL} from '../utils/siteConfig';
import {
  buildNormalizedJsonLd,
  deriveRecipeIdFromPath,
  resolveValidAbsoluteImageUrl,
} from '../utils/recipeSchema';
import {useRecipeRatingContext} from '../context/RecipeRatingContext';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noIndex?: boolean;
  recipeId?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  noIndex = false,
  recipeId,
  schema,
}: SeoHeadProps) {
  const {getSummary} = useRecipeRatingContext();

  const resolvedPath = canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const effectiveRecipeId = recipeId || deriveRecipeIdFromPath(resolvedPath);
  const liveRating = getSummary(effectiveRecipeId);

  useEffect(() => {
    const fullTitle = title.includes('CRAVE & COOK') ? title : `${title} | CRAVE & COOK`;
    document.title = fullTitle;

    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      const existing = document.querySelectorAll(selector);
      let el = existing[0] as HTMLMetaElement | undefined;
      for (let i = 1; i < existing.length; i += 1) {
        existing[i].remove();
      }
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const removeMeta = (selector: string) => {
      document.querySelectorAll(selector).forEach((node) => node.remove());
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin = window.location.hostname.endsWith('craveandcook.online')
      ? SITE_URL
      : window.location.origin;
    const rawPath = canonicalPath ?? window.location.pathname;
    const normalizedPath = normalizeRoutePath(rawPath);
    const url = `${origin}${normalizedPath}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    setMeta('meta[property="og:url"]', 'property', 'og:url', url);

    const canonicalNodes = document.querySelectorAll('link[rel="canonical"]');
    let canonical = canonicalNodes[0] as HTMLLinkElement | undefined;
    for (let i = 1; i < canonicalNodes.length; i += 1) {
      canonicalNodes[i].remove();
    }
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Ensure no duplicate dynamic JSON-LD script tags exist
    const scriptId = 'cc-dynamic-jsonld';
    const existingScripts = document.querySelectorAll(`script#${scriptId}`);
    let scriptEl = existingScripts[0] as HTMLScriptElement | null;
    for (let i = 1; i < existingScripts.length; i += 1) {
      existingScripts[i].remove();
    }

    let resolvedOgImage = resolveValidAbsoluteImageUrl(ogImage);

    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }

      const {graphPayload, primaryImage} = buildNormalizedJsonLd(schema, {
        origin,
        canonicalUrl,
        fallbackImage: ogImage,
        liveRating,
      });

      if (!resolvedOgImage && primaryImage) {
        resolvedOgImage = primaryImage;
      }

      scriptEl.textContent = JSON.stringify(graphPayload);
    } else if (scriptEl) {
      scriptEl.remove();
    }

    if (resolvedOgImage) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);
    } else {
      removeMeta('meta[property="og:image"]');
      removeMeta('meta[name="twitter:image"]');
    }
  }, [title, description, canonicalPath, ogType, ogImage, noIndex, schema, liveRating]);

  return null;
}
