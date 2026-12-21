import {useEffect} from 'react';
import {normalizeRoutePath, SITE_URL} from '../utils/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noIndex = false,
  schema,
}: SeoHeadProps) {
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

    const scriptId = 'cc-dynamic-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      const orgSchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'CRAVE & COOK',
        url: origin,
        email: 'vaishnavitomar1304@gmail.com',
        founder: {
          '@type': 'Person',
          name: 'Vaishnavi Tomar',
          alumniOf: 'BA Honours in Philosophy (Final Year)',
        },
      };
      const payload = Array.isArray(schema) ? [orgSchema, ...schema] : [orgSchema, schema];
      scriptEl.textContent = JSON.stringify(payload);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, canonicalPath, ogType, noIndex, schema]);

  return null;
}
