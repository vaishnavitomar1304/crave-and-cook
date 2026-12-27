import {useEffect, useRef, useState, type ReactNode} from 'react';
import {useLocation} from 'react-router-dom';
import {Languages} from 'lucide-react';
import {translateCakeTextToHindi} from '../utils/cakeHindiTranslator';

export type CakeArticleLanguage = 'en' | 'hi';

interface CakeBilingualArticleProps {
  children: ReactNode;
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'OPTION']);

function shouldSkipNode(node: Node): boolean {
  let parent = node.parentElement;
  while (parent) {
    if (SKIP_TAGS.has(parent.tagName)) return true;
    if (parent.getAttribute('data-no-translate') === 'true') return true;
    parent = parent.parentElement;
  }
  return false;
}

function collectTextNodes(root: HTMLElement): Text[] {
  const result: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }
      if (shouldSkipNode(node)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    result.push(current as Text);
    current = walker.nextNode();
  }
  return result;
}

/**
 * Wraps any protected CRAVE & COOK Cake Recipe article with an accessible
 * English / Hindi language selector ("Choose Your Language / अपनी भाषा चुनें").
 *
 * - Default language is English (original English JSX stays 100% untouched).
 * - Switching to Hindi translates all visible recipe content cleanly while preserving
 *   all images, measurements, temperatures, canonical English URL, Schema.org JSON-LD,
 *   and live interactive calculators (Serving Calculator, Grams-to-Cups Converter,
 *   Nutrition Calculator, Ingredient Checkboxes, and FAQ Accordions).
 */
export function CakeBilingualArticle({children}: CakeBilingualArticleProps) {
  const {pathname} = useLocation();
  const [language, setLanguage] = useState<CakeArticleLanguage>('en');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const originalsRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const modifiedNodesRef = useRef<Set<Text>>(new Set());
  const isApplyingRef = useRef(false);

  // Always default to original English when navigating to a different cake recipe
  useEffect(() => {
    setLanguage('en');
    modifiedNodesRef.current.clear();
  }, [pathname]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const originals = originalsRef.current;
    const modifiedNodes = modifiedNodesRef.current;

    const applyHindiToNode = (node: Text) => {
      if (shouldSkipNode(node)) return;
      const currentVal = node.nodeValue ?? '';
      if (!currentVal.trim()) return;

      let sourceEnglish = originals.get(node);
      if (sourceEnglish === undefined) {
        sourceEnglish = currentVal;
        originals.set(node, sourceEnglish);
      }

      const translated = translateCakeTextToHindi(sourceEnglish);
      if (translated !== currentVal) {
        node.nodeValue = translated;
        modifiedNodes.add(node);
      }
    };

    const restoreEnglish = () => {
      isApplyingRef.current = true;
      try {
        for (const node of modifiedNodes) {
          const orig = originals.get(node);
          if (orig !== undefined && node.nodeValue !== orig) {
            node.nodeValue = orig;
          }
        }
        modifiedNodes.clear();
      } finally {
        isApplyingRef.current = false;
      }
    };

    if (language === 'en') {
      restoreEnglish();
      return;
    }

    // Apply Hindi across the entire article container
    isApplyingRef.current = true;
    try {
      const textNodes = collectTextNodes(root);
      for (const node of textNodes) {
        applyHindiToNode(node);
      }
    } finally {
      isApplyingRef.current = false;
    }

    // Keep live interactive updates (Serving Calculator, Grams-to-Cups, Nutrition, FAQs) translated
    const observer = new MutationObserver((mutations) => {
      if (isApplyingRef.current) return;
      isApplyingRef.current = true;
      try {
        for (const mutation of mutations) {
          if (mutation.type === 'characterData' && mutation.target.nodeType === Node.TEXT_NODE) {
            const textNode = mutation.target as Text;
            if (!shouldSkipNode(textNode)) {
              const latestReactText = textNode.nodeValue ?? '';
              // React updated the live text node (e.g., serving count changed) -> record fresh English source
              originals.set(textNode, latestReactText);
              const translated = translateCakeTextToHindi(latestReactText);
              if (translated !== latestReactText) {
                textNode.nodeValue = translated;
                modifiedNodes.add(textNode);
              }
            }
          } else if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((added) => {
              if (added.nodeType === Node.TEXT_NODE) {
                applyHindiToNode(added as Text);
              } else if (added.nodeType === Node.ELEMENT_NODE) {
                const el = added as HTMLElement;
                if (!shouldSkipNode(el)) {
                  const nested = collectTextNodes(el);
                  for (const tn of nested) {
                    applyHindiToNode(tn);
                  }
                }
              }
            });
          }
        }
      } finally {
        isApplyingRef.current = false;
      }
    });

    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
    };
  }, [language, pathname]);

  return (
    <div className="w-full min-w-0">
      {/* Top Language Selector Bar */}
      <div
        data-no-translate="true"
        className="no-print w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6"
      >
        <div className="rounded-2xl bg-white dark:bg-[#31123B] border border-[#76127F]/18 dark:border-[#5E286D] shadow-cc-card px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#F9DDF2] dark:bg-[#491956] text-[#76127F] dark:text-[#F9A8D4] flex items-center justify-center shrink-0">
              <Languages className="w-4 h-4" aria-hidden="true" />
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
              Choose Your Language <span className="text-[#795D7B] dark:text-[#D9BEDF] font-normal mx-1">/</span>{' '}
              <span lang="hi">अपनी भाषा चुनें</span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose recipe language"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] p-1 border border-[#76127F]/15 dark:border-[#5E286D] self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? 'bg-cc-purple-btn text-white shadow-sm'
                  : 'text-[#5E3A64] dark:text-[#D9BEDF] hover:text-[#76127F] dark:hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              lang="hi"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                language === 'hi'
                  ? 'bg-[#EC278F] text-white shadow-sm'
                  : 'text-[#5E3A64] dark:text-[#D9BEDF] hover:text-[#EC278F] dark:hover:text-white'
              }`}
            >
              हिंदी (Hindi)
            </button>
          </div>
        </div>
      </div>

      {/* Protected Cake Recipe Article Content */}
      <div
        ref={containerRef}
        lang={language === 'hi' ? 'hi' : 'en'}
        className="w-full min-w-0"
      >
        {children}
      </div>
    </div>
  );
}
