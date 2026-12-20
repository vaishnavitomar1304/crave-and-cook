import {useEffect, useMemo, useRef, useState} from 'react';

type AdsterraUnitKey = '300x250' | '320x50';

interface AdsterraUnitConfig {
  key: string;
  width: number;
  height: number;
  src: string;
  minViewportClass: string;
  label: string;
}

const ADSTERRA_UNITS: Record<AdsterraUnitKey, AdsterraUnitConfig> = {
  '300x250': {
    key: '1ed565a9a2e69fb49d992b184758cc43',
    width: 300,
    height: 250,
    src: 'https://bauval.org/22/1ed565a9a2e69fb49d992b184758cc43',
    minViewportClass: 'hidden min-[332px]:flex',
    label: 'Sponsored banner 300x250',
  },
  '320x50': {
    key: '48efc4e7f9858a2cb5fb92990c8db60f',
    width: 320,
    height: 50,
    src: 'https://bauval.org/22/48efc4e7f9858a2cb5fb92990c8db60f',
    minViewportClass: 'hidden min-[352px]:flex',
    label: 'Sponsored banner 320x50',
  },
};

function buildIsolatedAdDoc(config: AdsterraUnitConfig): string {
  return `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${config.width}px;
        height: ${config.height}px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${config.key}',
        'format' : 'iframe',
        'height' : ${config.height},
        'width' : ${config.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${config.src}"></script>
  </body>
</html>`;
}

interface AdsterraBannerProps {
  unit: AdsterraUnitKey;
  /** Unique route/content key so navigating between recipes/articles cleanly resets the slot without duplicate execution. */
  placementKey: string;
  className?: string;
}

export function AdsterraBanner({unit, placementKey, className = ''}: AdsterraBannerProps) {
  const config = ADSTERRA_UNITS[unit];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Reset lazy trigger whenever the route/content key changes
  useEffect(() => {
    setShouldLoad(false);
  }, [placementKey, unit]);

  // Only load the isolated ad iframe once the reader scrolls near this lower section
  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {rootMargin: '250px 0px'},
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad, placementKey, unit]);

  const srcDoc = useMemo(() => buildIsolatedAdDoc(config), [config]);

  return (
    <aside
      ref={containerRef}
      aria-label="Advertisement"
      className={`no-print w-full max-w-full overflow-x-clip flex-col items-center justify-center my-8 ${config.minViewportClass} ${className}`}
    >
      <span className="text-[10px] uppercase tracking-[0.14em] text-[#795D7B]/80 dark:text-[#D9BEDF]/70 mb-2 select-none">
        Advertisement
      </span>
      <div
        className="flex items-center justify-center overflow-hidden rounded-lg"
        style={{
          width: `${config.width}px`,
          maxWidth: '100%',
          height: `${config.height}px`,
          minHeight: `${config.height}px`,
        }}
      >
        {shouldLoad && (
          <iframe
            key={`${unit}-${placementKey}`}
            title={config.label}
            srcDoc={srcDoc}
            width={config.width}
            height={config.height}
            scrolling="no"
            frameBorder={0}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-popups"
            className="block border-0 overflow-hidden bg-transparent"
            style={{
              width: `${config.width}px`,
              height: `${config.height}px`,
            }}
          />
        )}
      </div>
    </aside>
  );
}
