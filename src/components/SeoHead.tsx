import {useEffect} from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  schema,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('CRAVE & COOK') ? title : `${title} | CRAVE & COOK`;
    document.title = fullTitle;

    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin = window.location.origin;
    const url = `${origin}${canonicalPath ?? window.location.pathname}`;

    setMeta('meta[property="og:url"]', 'property', 'og:url', url);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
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
  }, [title, description, canonicalPath, ogType, schema]);

  return null;
}
