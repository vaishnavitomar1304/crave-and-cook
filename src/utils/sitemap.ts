import {ARTICLES} from '../data/articles';
import {CALCULATORS} from '../data/calculators';
import {CATEGORIES} from '../data/categories';
import {CAKE_SUBCATEGORIES} from '../data/cakeSubcategories';
import {CATEGORY_SUBCATEGORIES} from '../data/categorySubcategories';
import {
  EGGLESS_CAKE_IMAGES,
  EGGLESS_CAKE_META,
  EGGLESS_CAKE_PATH,
} from '../data/egglessChocolateCakeArticle';
import {
  GERMAN_CAKE_IMAGES,
  GERMAN_CAKE_META,
  GERMAN_CAKE_PATH,
} from '../data/germanChocolateCakeArticle';
import {
  FUDGE_CAKE_IMAGES,
  FUDGE_CAKE_META,
  FUDGE_CAKE_PATH,
} from '../data/chocolateFudgeCakeArticle';
import {
  TRIPLE_CAKE_IMAGES,
  TRIPLE_CAKE_META,
  TRIPLE_CAKE_PATH,
} from '../data/tripleChocolateCakeArticle';
import {
  LAVA_CAKE_IMAGES,
  LAVA_CAKE_META,
  LAVA_CAKE_PATH,
} from '../data/chocolateLavaCakeArticle';
import {
  GANACHE_CAKE_IMAGES,
  GANACHE_CAKE_META,
  GANACHE_CAKE_PATH,
} from '../data/chocolateGanacheCakeArticle';
import {
  RED_VELVET_IMAGES,
  RED_VELVET_META,
  RED_VELVET_PATH,
} from '../data/redVelvetCakeArticle';
import {
  RV_CHEESECAKE_IMAGES,
  RV_CHEESECAKE_META,
  RV_CHEESECAKE_PATH,
} from '../data/redVelvetCheesecakeArticle';
import {
  EGGLESS_RV_IMAGES,
  EGGLESS_RV_META,
  EGGLESS_RV_PATH,
} from '../data/egglessRedVelvetCakeArticle';
import {
  CARROT_CAKE_IMAGES,
  CARROT_CAKE_META,
  CARROT_CAKE_PATH,
} from '../data/carrotCakeArticle';
import {
  MOIST_CARROT_CAKE_IMAGES,
  MOIST_CARROT_CAKE_META,
  MOIST_CARROT_CAKE_PATH,
} from '../data/moistCarrotCakeArticle';
import {
  EGGLESS_CARROT_IMAGES,
  EGGLESS_CARROT_META,
  EGGLESS_CARROT_PATH,
} from '../data/egglessCarrotCakeArticle';
import {
  VANILLA_SPONGE_IMAGES,
  VANILLA_SPONGE_META,
  VANILLA_SPONGE_PATH,
} from '../data/vanillaSpongeCakeArticle';
import {
  MOIST_VANILLA_IMAGES,
  MOIST_VANILLA_META,
  MOIST_VANILLA_PATH,
} from '../data/moistVanillaCakeArticle';
import {
  VICTORIA_SPONGE_IMAGES,
  VICTORIA_SPONGE_META,
  VICTORIA_SPONGE_PATH,
} from '../data/victoriaSpongeCakeArticle';
import {
  MARBLE_CAKE_IMAGES,
  MARBLE_CAKE_META,
  MARBLE_CAKE_PATH,
} from '../data/marbleCakeArticle';
import {
  EGGLESS_VANILLA_IMAGES,
  EGGLESS_VANILLA_META,
  EGGLESS_VANILLA_PATH,
} from '../data/egglessVanillaCakeArticle';
import {
  EGGLESS_SPONGE_IMAGES,
  EGGLESS_SPONGE_META,
  EGGLESS_SPONGE_PATH,
} from '../data/egglessSpongeCakeArticle';
import {
  EGGLESS_MARBLE_IMAGES,
  EGGLESS_MARBLE_META,
  EGGLESS_MARBLE_PATH,
} from '../data/egglessMarbleCakeArticle';
import {
  LEMON_DRIZZLE_IMAGES,
  LEMON_DRIZZLE_META,
  LEMON_DRIZZLE_PATH,
} from '../data/lemonDrizzleCakeArticle';
import {
  LEMON_POUND_IMAGES,
  LEMON_POUND_META,
  LEMON_POUND_PATH,
} from '../data/lemonPoundCakeArticle';
import {
  LEMON_BLUEBERRY_IMAGES,
  LEMON_BLUEBERRY_META,
  LEMON_BLUEBERRY_PATH,
} from '../data/lemonBlueberryCakeArticle';
import {
  EGGLESS_LEMON_IMAGES,
  EGGLESS_LEMON_META,
  EGGLESS_LEMON_PATH,
} from '../data/easyEgglessLemonCakeArticle';
import {
  FRESH_STRAWBERRY_IMAGES,
  FRESH_STRAWBERRY_META,
  FRESH_STRAWBERRY_PATH,
} from '../data/freshStrawberryCakeArticle';
import {
  ORANGE_FRUIT_IMAGES,
  ORANGE_FRUIT_META,
  ORANGE_FRUIT_PATH,
} from '../data/orangeFruitCakeArticle';
import {
  EASY_BLUEBERRY_IMAGES,
  EASY_BLUEBERRY_META,
  EASY_BLUEBERRY_PATH,
} from '../data/easyBlueberryCakeArticle';
import {
  EASY_APPLE_IMAGES,
  EASY_APPLE_META,
  EASY_APPLE_PATH,
} from '../data/easyAppleCakeArticle';
import {
  EASY_PINEAPPLE_IMAGES,
  EASY_PINEAPPLE_META,
  EASY_PINEAPPLE_PATH,
} from '../data/easyPineappleUpsideDownCakeArticle';
import {
  WHITE_CHOC_RASPBERRY_IMAGES,
  WHITE_CHOC_RASPBERRY_META,
  WHITE_CHOC_RASPBERRY_PATH,
} from '../data/whiteChocolateRaspberryCakeArticle';
import {
  CHOC_RASPBERRY_IMAGES,
  CHOC_RASPBERRY_META,
  CHOC_RASPBERRY_PATH,
} from '../data/chocolateRaspberryCakeArticle';
import {
  EGGLESS_APPLE_IMAGES,
  EGGLESS_APPLE_META,
  EGGLESS_APPLE_PATH,
} from '../data/egglessAppleCakeArticle';
import {
  EGG_FREE_RASPBERRY_IMAGES,
  EGG_FREE_RASPBERRY_META,
  EGG_FREE_RASPBERRY_PATH,
} from '../data/eggFreeRaspberryCakeArticle';
import {
  EGGLESS_PINEAPPLE_CREAM_IMAGES,
  EGGLESS_PINEAPPLE_CREAM_META,
  EGGLESS_PINEAPPLE_CREAM_PATH,
} from '../data/egglessPineappleCreamCakeArticle';
import {
  HOMEMADE_EGGLESS_FRUIT_IMAGES,
  HOMEMADE_EGGLESS_FRUIT_META,
  HOMEMADE_EGGLESS_FRUIT_PATH,
} from '../data/homemadeEgglessFruitCakeArticle';
import {
  EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES,
  EGGLESS_STRAWBERRY_SHORTCAKE_META,
  EGGLESS_STRAWBERRY_SHORTCAKE_PATH,
} from '../data/egglessStrawberryShortcakeArticle';
import {
  EGGLESS_ORANGE_CAKE_IMAGES,
  EGGLESS_ORANGE_CAKE_META,
  EGGLESS_ORANGE_CAKE_PATH,
} from '../data/egglessOrangeCakeArticle';
import {
  EGGLESS_LEMON_BLUEBERRY_IMAGES,
  EGGLESS_LEMON_BLUEBERRY_META,
  EGGLESS_LEMON_BLUEBERRY_PATH,
} from '../data/egglessLemonBlueberryCakeArticle';
import {
  THREE_ING_OREO_IMAGES,
  THREE_ING_OREO_META,
  THREE_ING_OREO_PATH,
} from '../data/threeIngredientOreoCakeArticle';
import {
  EASY_3ING_CHOC_IMAGES,
  EASY_3ING_CHOC_META,
  EASY_3ING_CHOC_PATH,
} from '../data/easyThreeIngredientChocolateCakeArticle';
import {
  CHOC_COOKIES_BUTTER_CAKE_IMAGES,
  CHOC_COOKIES_BUTTER_CAKE_META,
  CHOC_COOKIES_BUTTER_CAKE_PATH,
} from '../data/chocolateCookiesButterCakeArticle';
import {
  BISCOFF_CAKE_IMAGES,
  BISCOFF_CAKE_META,
  BISCOFF_CAKE_PATH,
} from '../data/biscoffCakeArticle';
import {COOKING_GUIDES} from '../data/guides';
import {KNOWLEDGE_TOPICS} from '../data/knowledge';
import {RECIPES} from '../data/recipes';
import {isRemovedGonePath} from '../data/removedUrls';
import {SITE_URL, toAbsoluteImageUrl, toCanonicalUrl} from './siteConfig';

export {SITE_URL, toAbsoluteImageUrl, toCanonicalUrl};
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
  '/about-us',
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
    try {
      const parsedPath = new URL(entry.loc).pathname;
      if (isRemovedGonePath(parsedPath)) return;
    } catch {
      // Ignore URL parse error and continue
    }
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

  // 2b. Cake Recipe subcategory pages (/recipes/category/cakes-baking/:subSlug)
  for (const subcategory of CAKE_SUBCATEGORIES) {
    const imgLoc = toAbsoluteImageUrl(subcategory.image);
    pushEntry({
      loc: toCanonicalUrl(`/recipes/category/cakes-baking/${subcategory.slug}`),
      images: imgLoc
        ? [
            {
              loc: imgLoc,
              title: subcategory.name,
              caption: subcategory.shortDesc,
            },
          ]
        : undefined,
    });
  }

  // 2b2. Meal & Low-Carb category subcategory pages (/recipes/category/:parentSlug/:subSlug)
  for (const subcategory of CATEGORY_SUBCATEGORIES) {
    const imgLoc = toAbsoluteImageUrl(subcategory.image);
    pushEntry({
      loc: toCanonicalUrl(`/recipes/category/${subcategory.parentSlug}/${subcategory.slug}`),
      images: imgLoc
        ? [
            {
              loc: imgLoc,
              title: subcategory.name,
              caption: subcategory.shortDesc,
            },
          ]
        : undefined,
    });
  }

  // 2c. Featured Chocolate Cake subcategory articles
  {
    const heroImgLoc = toAbsoluteImageUrl(EGGLESS_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_CAKE_PATH),
      lastmod: isValidIsoDate(EGGLESS_CAKE_META.lastUpdated)
        ? EGGLESS_CAKE_META.lastUpdated
        : undefined,
      images: heroImgLoc
        ? [
            {
              loc: heroImgLoc,
              title: EGGLESS_CAKE_META.seoTitle,
              caption: EGGLESS_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const germanHeroLoc = toAbsoluteImageUrl(GERMAN_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(GERMAN_CAKE_PATH),
      lastmod: isValidIsoDate(GERMAN_CAKE_META.lastUpdated)
        ? GERMAN_CAKE_META.lastUpdated
        : undefined,
      images: germanHeroLoc
        ? [
            {
              loc: germanHeroLoc,
              title: GERMAN_CAKE_META.seoTitle,
              caption: GERMAN_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const fudgeHeroLoc = toAbsoluteImageUrl(FUDGE_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(FUDGE_CAKE_PATH),
      lastmod: isValidIsoDate(FUDGE_CAKE_META.lastUpdated)
        ? FUDGE_CAKE_META.lastUpdated
        : undefined,
      images: fudgeHeroLoc
        ? [
            {
              loc: fudgeHeroLoc,
              title: FUDGE_CAKE_META.seoTitle,
              caption: FUDGE_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const tripleHeroLoc = toAbsoluteImageUrl(TRIPLE_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(TRIPLE_CAKE_PATH),
      lastmod: isValidIsoDate(TRIPLE_CAKE_META.lastUpdated)
        ? TRIPLE_CAKE_META.lastUpdated
        : undefined,
      images: tripleHeroLoc
        ? [
            {
              loc: tripleHeroLoc,
              title: TRIPLE_CAKE_META.seoTitle,
              caption: TRIPLE_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const lavaHeroLoc = toAbsoluteImageUrl(LAVA_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(LAVA_CAKE_PATH),
      lastmod: isValidIsoDate(LAVA_CAKE_META.lastUpdated)
        ? LAVA_CAKE_META.lastUpdated
        : undefined,
      images: lavaHeroLoc
        ? [
            {
              loc: lavaHeroLoc,
              title: LAVA_CAKE_META.seoTitle,
              caption: LAVA_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const ganacheHeroLoc = toAbsoluteImageUrl(GANACHE_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(GANACHE_CAKE_PATH),
      lastmod: isValidIsoDate(GANACHE_CAKE_META.lastUpdated)
        ? GANACHE_CAKE_META.lastUpdated
        : undefined,
      images: ganacheHeroLoc
        ? [
            {
              loc: ganacheHeroLoc,
              title: GANACHE_CAKE_META.seoTitle,
              caption: GANACHE_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const redVelvetHeroLoc = toAbsoluteImageUrl(RED_VELVET_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(RED_VELVET_PATH),
      lastmod: isValidIsoDate(RED_VELVET_META.lastUpdated)
        ? RED_VELVET_META.lastUpdated
        : undefined,
      images: redVelvetHeroLoc
        ? [
            {
              loc: redVelvetHeroLoc,
              title: RED_VELVET_META.seoTitle,
              caption: RED_VELVET_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const rvCheesecakeHeroLoc = toAbsoluteImageUrl(RV_CHEESECAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(RV_CHEESECAKE_PATH),
      lastmod: isValidIsoDate(RV_CHEESECAKE_META.lastUpdated)
        ? RV_CHEESECAKE_META.lastUpdated
        : undefined,
      images: rvCheesecakeHeroLoc
        ? [
            {
              loc: rvCheesecakeHeroLoc,
              title: RV_CHEESECAKE_META.seoTitle,
              caption: RV_CHEESECAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const egglessRvHeroLoc = toAbsoluteImageUrl(EGGLESS_RV_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_RV_PATH),
      lastmod: isValidIsoDate(EGGLESS_RV_META.lastUpdated)
        ? EGGLESS_RV_META.lastUpdated
        : undefined,
      images: egglessRvHeroLoc
        ? [
            {
              loc: egglessRvHeroLoc,
              title: EGGLESS_RV_META.seoTitle,
              caption: EGGLESS_RV_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const carrotHeroLoc = toAbsoluteImageUrl(CARROT_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(CARROT_CAKE_PATH),
      lastmod: isValidIsoDate(CARROT_CAKE_META.lastUpdated)
        ? CARROT_CAKE_META.lastUpdated
        : undefined,
      images: carrotHeroLoc
        ? [
            {
              loc: carrotHeroLoc,
              title: CARROT_CAKE_META.seoTitle,
              caption: CARROT_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const moistCarrotHeroLoc = toAbsoluteImageUrl(MOIST_CARROT_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(MOIST_CARROT_CAKE_PATH),
      lastmod: isValidIsoDate(MOIST_CARROT_CAKE_META.lastUpdated)
        ? MOIST_CARROT_CAKE_META.lastUpdated
        : undefined,
      images: moistCarrotHeroLoc
        ? [
            {
              loc: moistCarrotHeroLoc,
              title: MOIST_CARROT_CAKE_META.seoTitle,
              caption: MOIST_CARROT_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const egglessCarrotHeroLoc = toAbsoluteImageUrl(EGGLESS_CARROT_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_CARROT_PATH),
      lastmod: isValidIsoDate(EGGLESS_CARROT_META.lastUpdated)
        ? EGGLESS_CARROT_META.lastUpdated
        : undefined,
      images: egglessCarrotHeroLoc
        ? [
            {
              loc: egglessCarrotHeroLoc,
              title: EGGLESS_CARROT_META.seoTitle,
              caption: EGGLESS_CARROT_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const vanillaSpongeHeroLoc = toAbsoluteImageUrl(VANILLA_SPONGE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(VANILLA_SPONGE_PATH),
      lastmod: isValidIsoDate(VANILLA_SPONGE_META.lastUpdated)
        ? VANILLA_SPONGE_META.lastUpdated
        : undefined,
      images: vanillaSpongeHeroLoc
        ? [
            {
              loc: vanillaSpongeHeroLoc,
              title: VANILLA_SPONGE_META.seoTitle,
              caption: VANILLA_SPONGE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const moistVanillaHeroLoc = toAbsoluteImageUrl(MOIST_VANILLA_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(MOIST_VANILLA_PATH),
      lastmod: isValidIsoDate(MOIST_VANILLA_META.lastUpdated)
        ? MOIST_VANILLA_META.lastUpdated
        : undefined,
      images: moistVanillaHeroLoc
        ? [
            {
              loc: moistVanillaHeroLoc,
              title: MOIST_VANILLA_META.seoTitle,
              caption: MOIST_VANILLA_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const victoriaSpongeHeroLoc = toAbsoluteImageUrl(VICTORIA_SPONGE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(VICTORIA_SPONGE_PATH),
      lastmod: isValidIsoDate(VICTORIA_SPONGE_META.lastUpdated)
        ? VICTORIA_SPONGE_META.lastUpdated
        : undefined,
      images: victoriaSpongeHeroLoc
        ? [
            {
              loc: victoriaSpongeHeroLoc,
              title: VICTORIA_SPONGE_META.seoTitle,
              caption: VICTORIA_SPONGE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const marbleCakeHeroLoc = toAbsoluteImageUrl(MARBLE_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(MARBLE_CAKE_PATH),
      lastmod: isValidIsoDate(MARBLE_CAKE_META.lastUpdated)
        ? MARBLE_CAKE_META.lastUpdated
        : undefined,
      images: marbleCakeHeroLoc
        ? [
            {
              loc: marbleCakeHeroLoc,
              title: MARBLE_CAKE_META.seoTitle,
              caption: MARBLE_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const egglessVanillaHeroLoc = toAbsoluteImageUrl(EGGLESS_VANILLA_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_VANILLA_PATH),
      lastmod: isValidIsoDate(EGGLESS_VANILLA_META.lastUpdated)
        ? EGGLESS_VANILLA_META.lastUpdated
        : undefined,
      images: egglessVanillaHeroLoc
        ? [
            {
              loc: egglessVanillaHeroLoc,
              title: EGGLESS_VANILLA_META.seoTitle,
              caption: EGGLESS_VANILLA_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const egglessSpongeHeroLoc = toAbsoluteImageUrl(EGGLESS_SPONGE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_SPONGE_PATH),
      lastmod: isValidIsoDate(EGGLESS_SPONGE_META.lastUpdated)
        ? EGGLESS_SPONGE_META.lastUpdated
        : undefined,
      images: egglessSpongeHeroLoc
        ? [
            {
              loc: egglessSpongeHeroLoc,
              title: EGGLESS_SPONGE_META.seoTitle,
              caption: EGGLESS_SPONGE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const egglessMarbleHeroLoc = toAbsoluteImageUrl(EGGLESS_MARBLE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_MARBLE_PATH),
      lastmod: isValidIsoDate(EGGLESS_MARBLE_META.lastUpdated)
        ? EGGLESS_MARBLE_META.lastUpdated
        : undefined,
      images: egglessMarbleHeroLoc
        ? [
            {
              loc: egglessMarbleHeroLoc,
              title: EGGLESS_MARBLE_META.seoTitle,
              caption: EGGLESS_MARBLE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const lemonDrizzleHeroLoc = toAbsoluteImageUrl(LEMON_DRIZZLE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(LEMON_DRIZZLE_PATH),
      lastmod: isValidIsoDate(LEMON_DRIZZLE_META.lastUpdated)
        ? LEMON_DRIZZLE_META.lastUpdated
        : undefined,
      images: lemonDrizzleHeroLoc
        ? [
            {
              loc: lemonDrizzleHeroLoc,
              title: LEMON_DRIZZLE_META.seoTitle,
              caption: LEMON_DRIZZLE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const lemonPoundHeroLoc = toAbsoluteImageUrl(LEMON_POUND_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(LEMON_POUND_PATH),
      lastmod: isValidIsoDate(LEMON_POUND_META.lastUpdated)
        ? LEMON_POUND_META.lastUpdated
        : undefined,
      images: lemonPoundHeroLoc
        ? [
            {
              loc: lemonPoundHeroLoc,
              title: LEMON_POUND_META.seoTitle,
              caption: LEMON_POUND_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const lemonBlueberryHeroLoc = toAbsoluteImageUrl(LEMON_BLUEBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(LEMON_BLUEBERRY_PATH),
      lastmod: isValidIsoDate(LEMON_BLUEBERRY_META.lastUpdated)
        ? LEMON_BLUEBERRY_META.lastUpdated
        : undefined,
      images: lemonBlueberryHeroLoc
        ? [
            {
              loc: lemonBlueberryHeroLoc,
              title: LEMON_BLUEBERRY_META.seoTitle,
              caption: LEMON_BLUEBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const egglessLemonHeroLoc = toAbsoluteImageUrl(EGGLESS_LEMON_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_LEMON_PATH),
      lastmod: isValidIsoDate(EGGLESS_LEMON_META.lastUpdated)
        ? EGGLESS_LEMON_META.lastUpdated
        : undefined,
      images: egglessLemonHeroLoc
        ? [
            {
              loc: egglessLemonHeroLoc,
              title: EGGLESS_LEMON_META.seoTitle,
              caption: EGGLESS_LEMON_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const freshStrawberryHeroLoc = toAbsoluteImageUrl(FRESH_STRAWBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(FRESH_STRAWBERRY_PATH),
      lastmod: isValidIsoDate(FRESH_STRAWBERRY_META.lastUpdated)
        ? FRESH_STRAWBERRY_META.lastUpdated
        : undefined,
      images: freshStrawberryHeroLoc
        ? [
            {
              loc: freshStrawberryHeroLoc,
              title: FRESH_STRAWBERRY_META.seoTitle,
              caption: FRESH_STRAWBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const orangeFruitHeroLoc = toAbsoluteImageUrl(ORANGE_FRUIT_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(ORANGE_FRUIT_PATH),
      lastmod: isValidIsoDate(ORANGE_FRUIT_META.lastUpdated)
        ? ORANGE_FRUIT_META.lastUpdated
        : undefined,
      images: orangeFruitHeroLoc
        ? [
            {
              loc: orangeFruitHeroLoc,
              title: ORANGE_FRUIT_META.seoTitle,
              caption: ORANGE_FRUIT_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const easyBlueberryHeroLoc = toAbsoluteImageUrl(EASY_BLUEBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EASY_BLUEBERRY_PATH),
      lastmod: isValidIsoDate(EASY_BLUEBERRY_META.lastUpdated)
        ? EASY_BLUEBERRY_META.lastUpdated
        : undefined,
      images: easyBlueberryHeroLoc
        ? [
            {
              loc: easyBlueberryHeroLoc,
              title: EASY_BLUEBERRY_META.seoTitle,
              caption: EASY_BLUEBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const easyAppleHeroLoc = toAbsoluteImageUrl(EASY_APPLE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EASY_APPLE_PATH),
      lastmod: isValidIsoDate(EASY_APPLE_META.lastUpdated)
        ? EASY_APPLE_META.lastUpdated
        : undefined,
      images: easyAppleHeroLoc
        ? [
            {
              loc: easyAppleHeroLoc,
              title: EASY_APPLE_META.seoTitle,
              caption: EASY_APPLE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const easyPineappleHeroLoc = toAbsoluteImageUrl(EASY_PINEAPPLE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EASY_PINEAPPLE_PATH),
      lastmod: isValidIsoDate(EASY_PINEAPPLE_META.lastUpdated)
        ? EASY_PINEAPPLE_META.lastUpdated
        : undefined,
      images: easyPineappleHeroLoc
        ? [
            {
              loc: easyPineappleHeroLoc,
              title: EASY_PINEAPPLE_META.seoTitle,
              caption: EASY_PINEAPPLE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const whiteChocRaspberryHeroLoc = toAbsoluteImageUrl(WHITE_CHOC_RASPBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(WHITE_CHOC_RASPBERRY_PATH),
      lastmod: isValidIsoDate(WHITE_CHOC_RASPBERRY_META.lastUpdated)
        ? WHITE_CHOC_RASPBERRY_META.lastUpdated
        : undefined,
      images: whiteChocRaspberryHeroLoc
        ? [
            {
              loc: whiteChocRaspberryHeroLoc,
              title: WHITE_CHOC_RASPBERRY_META.seoTitle,
              caption: WHITE_CHOC_RASPBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }
  {
    const chocRaspberryHeroLoc = toAbsoluteImageUrl(CHOC_RASPBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(CHOC_RASPBERRY_PATH),
      lastmod: isValidIsoDate(CHOC_RASPBERRY_META.lastUpdated)
        ? CHOC_RASPBERRY_META.lastUpdated
        : undefined,
      images: chocRaspberryHeroLoc
        ? [
            {
              loc: chocRaspberryHeroLoc,
              title: CHOC_RASPBERRY_META.seoTitle,
              caption: CHOC_RASPBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const egglessAppleHeroLoc = toAbsoluteImageUrl(EGGLESS_APPLE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_APPLE_PATH),
      lastmod: isValidIsoDate(EGGLESS_APPLE_META.lastUpdated)
        ? EGGLESS_APPLE_META.lastUpdated
        : undefined,
      images: egglessAppleHeroLoc
        ? [
            {
              loc: egglessAppleHeroLoc,
              title: EGGLESS_APPLE_META.seoTitle,
              caption: EGGLESS_APPLE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const eggFreeRaspberryHeroLoc = toAbsoluteImageUrl(EGG_FREE_RASPBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGG_FREE_RASPBERRY_PATH),
      lastmod: isValidIsoDate(EGG_FREE_RASPBERRY_META.lastUpdated)
        ? EGG_FREE_RASPBERRY_META.lastUpdated
        : undefined,
      images: eggFreeRaspberryHeroLoc
        ? [
            {
              loc: eggFreeRaspberryHeroLoc,
              title: EGG_FREE_RASPBERRY_META.seoTitle,
              caption: EGG_FREE_RASPBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const egglessPineappleCreamHeroLoc = toAbsoluteImageUrl(EGGLESS_PINEAPPLE_CREAM_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_PINEAPPLE_CREAM_PATH),
      lastmod: isValidIsoDate(EGGLESS_PINEAPPLE_CREAM_META.lastUpdated)
        ? EGGLESS_PINEAPPLE_CREAM_META.lastUpdated
        : undefined,
      images: egglessPineappleCreamHeroLoc
        ? [
            {
              loc: egglessPineappleCreamHeroLoc,
              title: EGGLESS_PINEAPPLE_CREAM_META.seoTitle,
              caption: EGGLESS_PINEAPPLE_CREAM_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const homemadeEgglessFruitHeroLoc = toAbsoluteImageUrl(HOMEMADE_EGGLESS_FRUIT_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(HOMEMADE_EGGLESS_FRUIT_PATH),
      lastmod: isValidIsoDate(HOMEMADE_EGGLESS_FRUIT_META.lastUpdated)
        ? HOMEMADE_EGGLESS_FRUIT_META.lastUpdated
        : undefined,
      images: homemadeEgglessFruitHeroLoc
        ? [
            {
              loc: homemadeEgglessFruitHeroLoc,
              title: HOMEMADE_EGGLESS_FRUIT_META.seoTitle,
              caption: HOMEMADE_EGGLESS_FRUIT_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const egglessStrawberryShortcakeHeroLoc = toAbsoluteImageUrl(
      EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.hero,
    );
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_STRAWBERRY_SHORTCAKE_PATH),
      lastmod: isValidIsoDate(EGGLESS_STRAWBERRY_SHORTCAKE_META.lastUpdated)
        ? EGGLESS_STRAWBERRY_SHORTCAKE_META.lastUpdated
        : undefined,
      images: egglessStrawberryShortcakeHeroLoc
        ? [
            {
              loc: egglessStrawberryShortcakeHeroLoc,
              title: EGGLESS_STRAWBERRY_SHORTCAKE_META.seoTitle,
              caption: EGGLESS_STRAWBERRY_SHORTCAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const egglessOrangeCakeHeroLoc = toAbsoluteImageUrl(EGGLESS_ORANGE_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_ORANGE_CAKE_PATH),
      lastmod: isValidIsoDate(EGGLESS_ORANGE_CAKE_META.lastUpdated)
        ? EGGLESS_ORANGE_CAKE_META.lastUpdated
        : undefined,
      images: egglessOrangeCakeHeroLoc
        ? [
            {
              loc: egglessOrangeCakeHeroLoc,
              title: EGGLESS_ORANGE_CAKE_META.seoTitle,
              caption: EGGLESS_ORANGE_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const egglessLemonBlueberryHeroLoc = toAbsoluteImageUrl(EGGLESS_LEMON_BLUEBERRY_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EGGLESS_LEMON_BLUEBERRY_PATH),
      lastmod: isValidIsoDate(EGGLESS_LEMON_BLUEBERRY_META.lastUpdated)
        ? EGGLESS_LEMON_BLUEBERRY_META.lastUpdated
        : undefined,
      images: egglessLemonBlueberryHeroLoc
        ? [
            {
              loc: egglessLemonBlueberryHeroLoc,
              title: EGGLESS_LEMON_BLUEBERRY_META.seoTitle,
              caption: EGGLESS_LEMON_BLUEBERRY_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const threeIngOreoHeroLoc = toAbsoluteImageUrl(THREE_ING_OREO_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(THREE_ING_OREO_PATH),
      lastmod: isValidIsoDate(THREE_ING_OREO_META.lastUpdated)
        ? THREE_ING_OREO_META.lastUpdated
        : undefined,
      images: threeIngOreoHeroLoc
        ? [
            {
              loc: threeIngOreoHeroLoc,
              title: THREE_ING_OREO_META.seoTitle,
              caption: THREE_ING_OREO_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const easy3IngChocHeroLoc = toAbsoluteImageUrl(EASY_3ING_CHOC_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(EASY_3ING_CHOC_PATH),
      lastmod: isValidIsoDate(EASY_3ING_CHOC_META.lastUpdated)
        ? EASY_3ING_CHOC_META.lastUpdated
        : undefined,
      images: easy3IngChocHeroLoc
        ? [
            {
              loc: easy3IngChocHeroLoc,
              title: EASY_3ING_CHOC_META.seoTitle,
              caption: EASY_3ING_CHOC_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const chocCookiesCakeHeroLoc = toAbsoluteImageUrl(CHOC_COOKIES_BUTTER_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(CHOC_COOKIES_BUTTER_CAKE_PATH),
      lastmod: isValidIsoDate(CHOC_COOKIES_BUTTER_CAKE_META.lastUpdated)
        ? CHOC_COOKIES_BUTTER_CAKE_META.lastUpdated
        : undefined,
      images: chocCookiesCakeHeroLoc
        ? [
            {
              loc: chocCookiesCakeHeroLoc,
              title: CHOC_COOKIES_BUTTER_CAKE_META.seoTitle,
              caption: CHOC_COOKIES_BUTTER_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  {
    const biscoffCakeHeroLoc = toAbsoluteImageUrl(BISCOFF_CAKE_IMAGES.hero);
    pushEntry({
      loc: toCanonicalUrl(BISCOFF_CAKE_PATH),
      lastmod: isValidIsoDate(BISCOFF_CAKE_META.lastUpdated)
        ? BISCOFF_CAKE_META.lastUpdated
        : undefined,
      images: biscoffCakeHeroLoc
        ? [
            {
              loc: biscoffCakeHeroLoc,
              title: BISCOFF_CAKE_META.seoTitle,
              caption: BISCOFF_CAKE_META.shortSummary,
            },
          ]
        : undefined,
    });
  }

  // 3. Individual recipe pages (/recipes/:slug or canonical subcategory path)
  for (const recipe of RECIPES) {
    const imgLoc = toAbsoluteImageUrl(recipe.image);
    pushEntry({
      loc: toCanonicalUrl(recipe.customPath || `/recipes/${recipe.slug}`),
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
