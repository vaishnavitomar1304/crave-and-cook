import React, {useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {ArrowRight, Cake, Clock, RotateCcw, Search, SlidersHorizontal, Users, X} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CategoryIcon} from '../components/CategoryIcon';
import {CircularCategoryCard} from '../components/CircularCategoryCard';
import {CAKE_SUBCATEGORIES} from '../data/cakeSubcategories';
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
  EASY_3ING_CHOC_SLUG,
} from '../data/easyThreeIngredientChocolateCakeArticle';
import {
  CHOC_COOKIES_BUTTER_CAKE_IMAGES,
  CHOC_COOKIES_BUTTER_CAKE_META,
  CHOC_COOKIES_BUTTER_CAKE_PATH,
  CHOC_COOKIES_BUTTER_CAKE_SLUG,
} from '../data/chocolateCookiesButterCakeArticle';
import {
  BISCOFF_CAKE_IMAGES,
  BISCOFF_CAKE_META,
  BISCOFF_CAKE_PATH,
  BISCOFF_CAKE_SLUG,
} from '../data/biscoffCakeArticle';
import type {DietaryFilter, DifficultyFilter, PrepTimeFilter} from '../utils/recipeSearch';

type SubRecipeSort = 'default' | 'name-asc' | 'fastest' | 'calories-asc';

export function CakeSubcategoryPage() {
  const {subSlug = ''} = useParams();
  const navigate = useNavigate();
  const subcategory = CAKE_SUBCATEGORIES.find((s) => s.slug === subSlug);

  const [query, setQuery] = useState('');
  const [prepTime, setPrepTime] = useState<PrepTimeFilter>('all');
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [sortBy, setSortBy] = useState<SubRecipeSort>('default');
  const [showFilters, setShowFilters] = useState(false);

  if (!subcategory) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead
          title="Cake Subcategory Not Found"
          description="The requested cake subcategory could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Cake Subcategory Not Found
        </h1>
        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
          Browse all {CAKE_SUBCATEGORIES.length} CRAVE &amp; COOK cake subcategories to explore
          every style.
        </p>
        <Link
          to="/recipes/category/cakes-baking"
          className="bg-cc-cta px-6 py-3 rounded-full text-white text-sm font-bold inline-block shadow-sm"
        >
          View All {CAKE_SUBCATEGORIES.length} Cake Subcategories
        </Link>
      </div>
    );
  }

  const related = CAKE_SUBCATEGORIES.filter((s) => subcategory.relatedSlugs.includes(s.slug));
  const hasFilters =
    Boolean(query.trim()) ||
    prepTime !== 'all' ||
    dietary !== 'all' ||
    difficulty !== 'all' ||
    sortBy !== 'default';

  const isChocolateSub = subcategory.slug === 'chocolate-cakes';
  const isRedVelvetSub = subcategory.slug === 'red-velvet-cakes';
  const isCarrotSub = subcategory.slug === 'carrot-cakes';
  const isVanillaSpongeSub = subcategory.slug === 'vanilla-and-sponge-cakes';
  const isLemonCitrusSub = subcategory.slug === 'lemon-and-citrus-cakes';
  const isHomemadeCakesSub = subcategory.slug === 'easy-homemade-cakes';
  const isFruitCakesSub = subcategory.slug === 'fruit-cakes';
  const isOreoCookiesSub = subcategory.slug === 'oreo-and-cookies-cakes';
  const hasPublishedSubArticles =
    isChocolateSub ||
    isRedVelvetSub ||
    isCarrotSub ||
    isVanillaSpongeSub ||
    isLemonCitrusSub ||
    isHomemadeCakesSub ||
    isFruitCakesSub ||
    isOreoCookiesSub;
  const normalizedQuery = query.trim().toLowerCase();

  const rawSubArticles = isChocolateSub
    ? [
        {
          id: EASY_3ING_CHOC_SLUG,
          path: EASY_3ING_CHOC_PATH,
          title: EASY_3ING_CHOC_META.title,
          summary: EASY_3ING_CHOC_META.shortSummary,
          image: EASY_3ING_CHOC_IMAGES.hero,
          tags: EASY_3ING_CHOC_META.tags,
          prepMinutes: EASY_3ING_CHOC_META.prepMinutes,
          cookMinutes: EASY_3ING_CHOC_META.cookMinutes,
          baseServings: EASY_3ING_CHOC_META.baseServings,
          difficulty: 'Easy' as const,
          calories: 201,
        },
        {
          id: 'easy-chocolate-ganache-cake',
          path: GANACHE_CAKE_PATH,
          title: GANACHE_CAKE_META.title,
          summary: GANACHE_CAKE_META.shortSummary,
          image: GANACHE_CAKE_IMAGES.hero,
          tags: GANACHE_CAKE_META.tags,
          prepMinutes: GANACHE_CAKE_META.prepMinutes,
          cookMinutes: GANACHE_CAKE_META.cookMinutes,
          baseServings: GANACHE_CAKE_META.baseServings,
          difficulty: 'Easy' as const,
          calories: 672,
        },
        {
          id: 'easy-homemade-chocolate-lava-cake',
          path: LAVA_CAKE_PATH,
          title: LAVA_CAKE_META.title,
          summary: LAVA_CAKE_META.shortSummary,
          image: LAVA_CAKE_IMAGES.hero,
          tags: LAVA_CAKE_META.tags,
          prepMinutes: LAVA_CAKE_META.prepMinutes,
          cookMinutes: LAVA_CAKE_META.cookMinutes,
          baseServings: LAVA_CAKE_META.baseServings,
          difficulty: 'Easy' as const,
          calories: 700,
        },
        {
          id: 'triple-chocolate-cake-recipe',
          path: TRIPLE_CAKE_PATH,
          title: TRIPLE_CAKE_META.title,
          summary: TRIPLE_CAKE_META.shortSummary,
          image: TRIPLE_CAKE_IMAGES.hero,
          tags: TRIPLE_CAKE_META.tags,
          prepMinutes: TRIPLE_CAKE_META.prepMinutes,
          cookMinutes: TRIPLE_CAKE_META.cookMinutes,
          baseServings: TRIPLE_CAKE_META.baseServings,
          difficulty: 'Medium' as const,
          calories: 801,
        },
        {
          id: 'best-chocolate-fudge-cake',
          path: FUDGE_CAKE_PATH,
          title: FUDGE_CAKE_META.title,
          summary: FUDGE_CAKE_META.shortSummary,
          image: FUDGE_CAKE_IMAGES.hero,
          tags: FUDGE_CAKE_META.tags,
          prepMinutes: FUDGE_CAKE_META.prepMinutes,
          cookMinutes: FUDGE_CAKE_META.cookMinutes,
          baseServings: FUDGE_CAKE_META.baseServings,
          difficulty: 'Medium' as const,
          calories: 807,
        },
        {
          id: 'german-chocolate-cake',
          path: GERMAN_CAKE_PATH,
          title: GERMAN_CAKE_META.title,
          summary: GERMAN_CAKE_META.shortSummary,
          image: GERMAN_CAKE_IMAGES.hero,
          tags: GERMAN_CAKE_META.tags,
          prepMinutes: GERMAN_CAKE_META.prepMinutes,
          cookMinutes: GERMAN_CAKE_META.cookMinutes,
          baseServings: GERMAN_CAKE_META.baseServings,
          difficulty: 'Medium' as const,
          calories: 716,
        },
        {
          id: 'easy-homemade-eggless-chocolate-cake',
          path: EGGLESS_CAKE_PATH,
          title: EGGLESS_CAKE_META.title,
          summary: EGGLESS_CAKE_META.shortSummary,
          image: EGGLESS_CAKE_IMAGES.hero,
          tags: EGGLESS_CAKE_META.tags,
          prepMinutes: EGGLESS_CAKE_META.prepMinutes,
          cookMinutes: EGGLESS_CAKE_META.cookMinutes,
          baseServings: EGGLESS_CAKE_META.baseServings,
          difficulty: 'Easy' as const,
          calories: 308,
        },
      ]
    : isRedVelvetSub
      ? [
          {
            id: 'eggless-red-velvet-cake',
            path: EGGLESS_RV_PATH,
            title: EGGLESS_RV_META.title,
            summary: EGGLESS_RV_META.shortSummary,
            image: EGGLESS_RV_IMAGES.hero,
            tags: EGGLESS_RV_META.tags,
            prepMinutes: EGGLESS_RV_META.prepMinutes,
            cookMinutes: EGGLESS_RV_META.cookMinutes,
            baseServings: EGGLESS_RV_META.baseServings,
            difficulty: 'Easy' as const,
            calories: 622,
          },
          {
            id: 'easy-red-velvet-cheesecake',
            path: RV_CHEESECAKE_PATH,
            title: RV_CHEESECAKE_META.title,
            summary: RV_CHEESECAKE_META.shortSummary,
            image: RV_CHEESECAKE_IMAGES.hero,
            tags: RV_CHEESECAKE_META.tags,
            prepMinutes: RV_CHEESECAKE_META.prepMinutes,
            cookMinutes: RV_CHEESECAKE_META.cookMinutes,
            baseServings: RV_CHEESECAKE_META.baseServings,
            difficulty: 'Medium' as const,
            calories: 612,
          },
          {
            id: 'homemade-red-velvet-cake',
            path: RED_VELVET_PATH,
            title: RED_VELVET_META.title,
            summary: RED_VELVET_META.shortSummary,
            image: RED_VELVET_IMAGES.hero,
            tags: RED_VELVET_META.tags,
            prepMinutes: RED_VELVET_META.prepMinutes,
            cookMinutes: RED_VELVET_META.cookMinutes,
            baseServings: RED_VELVET_META.baseServings,
            difficulty: 'Medium' as const,
            calories: 831,
          },
        ]
      : isCarrotSub
        ? [
            {
              id: 'easy-eggless-carrot-cake',
              path: EGGLESS_CARROT_PATH,
              title: EGGLESS_CARROT_META.title,
              summary: EGGLESS_CARROT_META.shortSummary,
              image: EGGLESS_CARROT_IMAGES.hero,
              tags: EGGLESS_CARROT_META.tags,
              prepMinutes: EGGLESS_CARROT_META.prepMinutes,
              cookMinutes: EGGLESS_CARROT_META.cookMinutes,
              baseServings: EGGLESS_CARROT_META.baseServings,
              difficulty: 'Easy' as const,
              calories: 428,
            },
            {
              id: 'best-moist-carrot-cake',
              path: MOIST_CARROT_CAKE_PATH,
              title: MOIST_CARROT_CAKE_META.title,
              summary: MOIST_CARROT_CAKE_META.shortSummary,
              image: MOIST_CARROT_CAKE_IMAGES.hero,
              tags: MOIST_CARROT_CAKE_META.tags,
              prepMinutes: MOIST_CARROT_CAKE_META.prepMinutes,
              cookMinutes: MOIST_CARROT_CAKE_META.cookMinutes,
              baseServings: MOIST_CARROT_CAKE_META.baseServings,
              difficulty: 'Easy' as const,
              calories: 669,
            },
            {
              id: 'best-homemade-carrot-cake',
              path: CARROT_CAKE_PATH,
              title: CARROT_CAKE_META.title,
              summary: CARROT_CAKE_META.shortSummary,
              image: CARROT_CAKE_IMAGES.hero,
              tags: CARROT_CAKE_META.tags,
              prepMinutes: CARROT_CAKE_META.prepMinutes,
              cookMinutes: CARROT_CAKE_META.cookMinutes,
              baseServings: CARROT_CAKE_META.baseServings,
              difficulty: 'Easy' as const,
              calories: 800,
            },
          ]
        : isVanillaSpongeSub
          ? [
              {
                id: 'eggless-sponge-cake-recipe',
                path: EGGLESS_SPONGE_PATH,
                title: EGGLESS_SPONGE_META.title,
                summary: EGGLESS_SPONGE_META.shortSummary,
                image: EGGLESS_SPONGE_IMAGES.hero as string,
                tags: EGGLESS_SPONGE_META.tags,
                prepMinutes: EGGLESS_SPONGE_META.prepMinutes,
                cookMinutes: EGGLESS_SPONGE_META.cookMinutes,
                baseServings: EGGLESS_SPONGE_META.baseServings,
                difficulty: 'Easy' as const,
                calories: 262,
              },
              {
                id: 'eggless-vanilla-cake-recipe',
                path: EGGLESS_VANILLA_PATH,
                title: EGGLESS_VANILLA_META.title,
                summary: EGGLESS_VANILLA_META.shortSummary,
                image: EGGLESS_VANILLA_IMAGES.hero,
                tags: EGGLESS_VANILLA_META.tags,
                prepMinutes: EGGLESS_VANILLA_META.prepMinutes,
                cookMinutes: EGGLESS_VANILLA_META.cookMinutes,
                baseServings: EGGLESS_VANILLA_META.baseServings,
                difficulty: 'Easy' as const,
                calories: 280,
              },
              {
                id: 'victoria-sponge-cake-recipe',
                path: VICTORIA_SPONGE_PATH,
                title: VICTORIA_SPONGE_META.title,
                summary: VICTORIA_SPONGE_META.shortSummary,
                image: VICTORIA_SPONGE_IMAGES.hero,
                tags: VICTORIA_SPONGE_META.tags,
                prepMinutes: VICTORIA_SPONGE_META.prepMinutes,
                cookMinutes: VICTORIA_SPONGE_META.cookMinutes,
                baseServings: VICTORIA_SPONGE_META.baseServings,
                difficulty: 'Easy' as const,
                calories: 463,
              },
              {
                id: 'moist-vanilla-cake-recipe',
                path: MOIST_VANILLA_PATH,
                title: MOIST_VANILLA_META.title,
                summary: MOIST_VANILLA_META.shortSummary,
                image: MOIST_VANILLA_IMAGES.hero,
                tags: MOIST_VANILLA_META.tags,
                prepMinutes: MOIST_VANILLA_META.prepMinutes,
                cookMinutes: MOIST_VANILLA_META.cookMinutes,
                baseServings: MOIST_VANILLA_META.baseServings,
                difficulty: 'Easy' as const,
                calories: 585,
              },
              {
                id: 'best-vanilla-sponge-cake-recipe',
                path: VANILLA_SPONGE_PATH,
                title: VANILLA_SPONGE_META.title,
                summary: VANILLA_SPONGE_META.shortSummary,
                image: VANILLA_SPONGE_IMAGES.hero,
                tags: VANILLA_SPONGE_META.tags,
                prepMinutes: VANILLA_SPONGE_META.prepMinutes,
                cookMinutes: VANILLA_SPONGE_META.cookMinutes,
                baseServings: VANILLA_SPONGE_META.baseServings,
                difficulty: 'Easy' as const,
                calories: 199,
              },
            ]
          : isLemonCitrusSub
            ? [
                {
                  id: 'easy-eggless-lemon-cake',
                  path: EGGLESS_LEMON_PATH,
                  title: EGGLESS_LEMON_META.title,
                  summary: EGGLESS_LEMON_META.shortSummary,
                  image: EGGLESS_LEMON_IMAGES.hero as string,
                  tags: EGGLESS_LEMON_META.tags,
                  prepMinutes: EGGLESS_LEMON_META.prepMinutes,
                  cookMinutes: EGGLESS_LEMON_META.cookMinutes,
                  baseServings: EGGLESS_LEMON_META.baseServings,
                  difficulty: 'Easy' as const,
                  calories: 268,
                },
                {
                  id: 'lemon-blueberry-cake-recipe',
                  path: LEMON_BLUEBERRY_PATH,
                  title: LEMON_BLUEBERRY_META.title,
                  summary: LEMON_BLUEBERRY_META.shortSummary,
                  image: LEMON_BLUEBERRY_IMAGES.hero as string,
                  tags: LEMON_BLUEBERRY_META.tags,
                  prepMinutes: LEMON_BLUEBERRY_META.prepMinutes,
                  cookMinutes: LEMON_BLUEBERRY_META.cookMinutes,
                  baseServings: LEMON_BLUEBERRY_META.baseServings,
                  difficulty: 'Medium' as const,
                  calories: 584,
                },
                {
                  id: 'easy-lemon-pound-cake-recipe',
                  path: LEMON_POUND_PATH,
                  title: LEMON_POUND_META.title,
                  summary: LEMON_POUND_META.shortSummary,
                  image: LEMON_POUND_IMAGES.hero as string,
                  tags: LEMON_POUND_META.tags,
                  prepMinutes: LEMON_POUND_META.prepMinutes,
                  cookMinutes: LEMON_POUND_META.cookMinutes,
                  baseServings: LEMON_POUND_META.baseServings,
                  difficulty: 'Easy' as const,
                  calories: 341,
                },
                {
                  id: 'easy-lemon-drizzle-cake',
                  path: LEMON_DRIZZLE_PATH,
                  title: LEMON_DRIZZLE_META.title,
                  summary: LEMON_DRIZZLE_META.shortSummary,
                  image: LEMON_DRIZZLE_IMAGES.hero as string,
                  tags: LEMON_DRIZZLE_META.tags,
                  prepMinutes: LEMON_DRIZZLE_META.prepMinutes,
                  cookMinutes: LEMON_DRIZZLE_META.cookMinutes,
                  baseServings: LEMON_DRIZZLE_META.baseServings,
                  difficulty: 'Easy' as const,
                  calories: 399,
                },
              ]
            : isHomemadeCakesSub
              ? [
                  {
                    id: 'super-easy-eggless-marble-cake',
                    path: EGGLESS_MARBLE_PATH,
                    title: EGGLESS_MARBLE_META.title,
                    summary: EGGLESS_MARBLE_META.shortSummary,
                    image: EGGLESS_MARBLE_IMAGES.hero as string,
                    tags: EGGLESS_MARBLE_META.tags,
                    prepMinutes: EGGLESS_MARBLE_META.prepMinutes,
                    cookMinutes: EGGLESS_MARBLE_META.cookMinutes,
                    baseServings: EGGLESS_MARBLE_META.baseServings,
                    difficulty: 'Easy' as const,
                    calories: 275,
                  },
                  {
                    id: 'marble-cake-recipe',
                    path: MARBLE_CAKE_PATH,
                    title: MARBLE_CAKE_META.title,
                    summary: MARBLE_CAKE_META.shortSummary,
                    image: MARBLE_CAKE_IMAGES.hero,
                    tags: MARBLE_CAKE_META.tags,
                    prepMinutes: MARBLE_CAKE_META.prepMinutes,
                    cookMinutes: MARBLE_CAKE_META.cookMinutes,
                    baseServings: MARBLE_CAKE_META.baseServings,
                    difficulty: 'Easy' as const,
                    calories: 276,
                  },
                ]
              : isFruitCakesSub
                ? [
                    {
                      id: 'eggless-lemon-blueberry-cake',
                      path: EGGLESS_LEMON_BLUEBERRY_PATH,
                      title: EGGLESS_LEMON_BLUEBERRY_META.title,
                      summary: EGGLESS_LEMON_BLUEBERRY_META.shortSummary,
                      image: EGGLESS_LEMON_BLUEBERRY_IMAGES.hero as string,
                      tags: EGGLESS_LEMON_BLUEBERRY_META.tags,
                      prepMinutes: EGGLESS_LEMON_BLUEBERRY_META.prepMinutes,
                      cookMinutes: EGGLESS_LEMON_BLUEBERRY_META.cookMinutes,
                      baseServings: EGGLESS_LEMON_BLUEBERRY_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 279,
                    },
                    {
                      id: 'eggless-orange-cake',
                      path: EGGLESS_ORANGE_CAKE_PATH,
                      title: EGGLESS_ORANGE_CAKE_META.title,
                      summary: EGGLESS_ORANGE_CAKE_META.shortSummary,
                      image: EGGLESS_ORANGE_CAKE_IMAGES.hero as string,
                      tags: EGGLESS_ORANGE_CAKE_META.tags,
                      prepMinutes: EGGLESS_ORANGE_CAKE_META.prepMinutes,
                      cookMinutes: EGGLESS_ORANGE_CAKE_META.cookMinutes,
                      baseServings: EGGLESS_ORANGE_CAKE_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 275,
                    },
                    {
                      id: 'easy-eggless-strawberry-shortcake',
                      path: EGGLESS_STRAWBERRY_SHORTCAKE_PATH,
                      title: EGGLESS_STRAWBERRY_SHORTCAKE_META.title,
                      summary: EGGLESS_STRAWBERRY_SHORTCAKE_META.shortSummary,
                      image: EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.hero as string,
                      tags: EGGLESS_STRAWBERRY_SHORTCAKE_META.tags,
                      prepMinutes: EGGLESS_STRAWBERRY_SHORTCAKE_META.prepMinutes,
                      cookMinutes: EGGLESS_STRAWBERRY_SHORTCAKE_META.cookMinutes,
                      baseServings: EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 470,
                    },
                    {
                      id: 'homemade-eggless-fruit-cake',
                      path: HOMEMADE_EGGLESS_FRUIT_PATH,
                      title: HOMEMADE_EGGLESS_FRUIT_META.title,
                      summary: HOMEMADE_EGGLESS_FRUIT_META.shortSummary,
                      image: HOMEMADE_EGGLESS_FRUIT_IMAGES.hero as string,
                      tags: HOMEMADE_EGGLESS_FRUIT_META.tags,
                      prepMinutes: HOMEMADE_EGGLESS_FRUIT_META.prepMinutes,
                      cookMinutes: HOMEMADE_EGGLESS_FRUIT_META.cookMinutes,
                      baseServings: HOMEMADE_EGGLESS_FRUIT_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 326,
                    },
                    {
                      id: 'eggless-pineapple-cream-cake',
                      path: EGGLESS_PINEAPPLE_CREAM_PATH,
                      title: EGGLESS_PINEAPPLE_CREAM_META.title,
                      summary: EGGLESS_PINEAPPLE_CREAM_META.shortSummary,
                      image: EGGLESS_PINEAPPLE_CREAM_IMAGES.hero as string,
                      tags: EGGLESS_PINEAPPLE_CREAM_META.tags,
                      prepMinutes: EGGLESS_PINEAPPLE_CREAM_META.prepMinutes,
                      cookMinutes: EGGLESS_PINEAPPLE_CREAM_META.cookMinutes,
                      baseServings: EGGLESS_PINEAPPLE_CREAM_META.baseServings,
                      difficulty: 'Medium' as const,
                      calories: 425,
                    },
                    {
                      id: 'egg-free-raspberry-cake',
                      path: EGG_FREE_RASPBERRY_PATH,
                      title: EGG_FREE_RASPBERRY_META.title,
                      summary: EGG_FREE_RASPBERRY_META.shortSummary,
                      image: EGG_FREE_RASPBERRY_IMAGES.hero as string,
                      tags: EGG_FREE_RASPBERRY_META.tags,
                      prepMinutes: EGG_FREE_RASPBERRY_META.prepMinutes,
                      cookMinutes: EGG_FREE_RASPBERRY_META.cookMinutes,
                      baseServings: EGG_FREE_RASPBERRY_META.baseServings,
                      difficulty: 'Medium' as const,
                      calories: 550,
                    },
                    {
                      id: 'eggless-apple-cake',
                      path: EGGLESS_APPLE_PATH,
                      title: EGGLESS_APPLE_META.title,
                      summary: EGGLESS_APPLE_META.shortSummary,
                      image: EGGLESS_APPLE_IMAGES.hero as string,
                      tags: EGGLESS_APPLE_META.tags,
                      prepMinutes: EGGLESS_APPLE_META.prepMinutes,
                      cookMinutes: EGGLESS_APPLE_META.cookMinutes,
                      baseServings: EGGLESS_APPLE_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 261,
                    },
                    {
                      id: 'chocolate-raspberry-cake',
                      path: CHOC_RASPBERRY_PATH,
                      title: CHOC_RASPBERRY_META.title,
                      summary: CHOC_RASPBERRY_META.shortSummary,
                      image: CHOC_RASPBERRY_IMAGES.hero as string,
                      tags: CHOC_RASPBERRY_META.tags,
                      prepMinutes: CHOC_RASPBERRY_META.prepMinutes,
                      cookMinutes: CHOC_RASPBERRY_META.cookMinutes,
                      baseServings: CHOC_RASPBERRY_META.baseServings,
                      difficulty: 'Medium' as const,
                      calories: 643,
                    },
                    {
                      id: 'white-chocolate-raspberry-cake',
                      path: WHITE_CHOC_RASPBERRY_PATH,
                      title: WHITE_CHOC_RASPBERRY_META.title,
                      summary: WHITE_CHOC_RASPBERRY_META.shortSummary,
                      image: WHITE_CHOC_RASPBERRY_IMAGES.hero as string,
                      tags: WHITE_CHOC_RASPBERRY_META.tags,
                      prepMinutes: WHITE_CHOC_RASPBERRY_META.prepMinutes,
                      cookMinutes: WHITE_CHOC_RASPBERRY_META.cookMinutes,
                      baseServings: WHITE_CHOC_RASPBERRY_META.baseServings,
                      difficulty: 'Medium' as const,
                      calories: 704,
                    },
                    {
                      id: 'easy-pineapple-upside-down-cake',
                      path: EASY_PINEAPPLE_PATH,
                      title: EASY_PINEAPPLE_META.title,
                      summary: EASY_PINEAPPLE_META.shortSummary,
                      image: EASY_PINEAPPLE_IMAGES.hero as string,
                      tags: EASY_PINEAPPLE_META.tags,
                      prepMinutes: EASY_PINEAPPLE_META.prepMinutes,
                      cookMinutes: EASY_PINEAPPLE_META.cookMinutes,
                      baseServings: EASY_PINEAPPLE_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 356,
                    },
                    {
                      id: 'easy-apple-cake',
                      path: EASY_APPLE_PATH,
                      title: EASY_APPLE_META.title,
                      summary: EASY_APPLE_META.shortSummary,
                      image: EASY_APPLE_IMAGES.hero as string,
                      tags: EASY_APPLE_META.tags,
                      prepMinutes: EASY_APPLE_META.prepMinutes,
                      cookMinutes: EASY_APPLE_META.cookMinutes,
                      baseServings: EASY_APPLE_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 272,
                    },
                    {
                      id: 'easy-blueberry-cake',
                      path: EASY_BLUEBERRY_PATH,
                      title: EASY_BLUEBERRY_META.title,
                      summary: EASY_BLUEBERRY_META.shortSummary,
                      image: EASY_BLUEBERRY_IMAGES.hero as string,
                      tags: EASY_BLUEBERRY_META.tags,
                      prepMinutes: EASY_BLUEBERRY_META.prepMinutes,
                      cookMinutes: EASY_BLUEBERRY_META.cookMinutes,
                      baseServings: EASY_BLUEBERRY_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 285,
                    },
                    {
                      id: 'orange-fruit-cake',
                      path: ORANGE_FRUIT_PATH,
                      title: ORANGE_FRUIT_META.title,
                      summary: ORANGE_FRUIT_META.shortSummary,
                      image: ORANGE_FRUIT_IMAGES.hero as string,
                      tags: ORANGE_FRUIT_META.tags,
                      prepMinutes: ORANGE_FRUIT_META.prepMinutes,
                      cookMinutes: ORANGE_FRUIT_META.cookMinutes,
                      baseServings: ORANGE_FRUIT_META.baseServings,
                      difficulty: 'Easy' as const,
                      calories: 351,
                    },
                    {
                      id: 'fresh-strawberry-cake',
                      path: FRESH_STRAWBERRY_PATH,
                      title: FRESH_STRAWBERRY_META.title,
                      summary: FRESH_STRAWBERRY_META.shortSummary,
                      image: FRESH_STRAWBERRY_IMAGES.hero as string,
                      tags: FRESH_STRAWBERRY_META.tags,
                      prepMinutes: FRESH_STRAWBERRY_META.prepMinutes,
                      cookMinutes: FRESH_STRAWBERRY_META.cookMinutes,
                      baseServings: FRESH_STRAWBERRY_META.baseServings,
                      difficulty: 'Medium' as const,
                      calories: 577,
                    },
                  ]
                : isOreoCookiesSub
                  ? [
                      {
                        id: BISCOFF_CAKE_SLUG,
                        path: BISCOFF_CAKE_PATH,
                        title: BISCOFF_CAKE_META.title,
                        summary: BISCOFF_CAKE_META.shortSummary,
                        image: BISCOFF_CAKE_IMAGES.hero as string,
                        tags: BISCOFF_CAKE_META.tags,
                        prepMinutes: BISCOFF_CAKE_META.prepMinutes,
                        cookMinutes: BISCOFF_CAKE_META.cookMinutes,
                        baseServings: BISCOFF_CAKE_META.baseServings,
                        difficulty: BISCOFF_CAKE_META.difficulty,
                        calories: 746,
                      },
                      {
                        id: CHOC_COOKIES_BUTTER_CAKE_SLUG,
                        path: CHOC_COOKIES_BUTTER_CAKE_PATH,
                        title: CHOC_COOKIES_BUTTER_CAKE_META.title,
                        summary: CHOC_COOKIES_BUTTER_CAKE_META.shortSummary,
                        image: CHOC_COOKIES_BUTTER_CAKE_IMAGES.hero as string,
                        tags: CHOC_COOKIES_BUTTER_CAKE_META.tags,
                        prepMinutes: CHOC_COOKIES_BUTTER_CAKE_META.prepMinutes,
                        cookMinutes: CHOC_COOKIES_BUTTER_CAKE_META.cookMinutes,
                        baseServings: CHOC_COOKIES_BUTTER_CAKE_META.baseServings,
                        difficulty: CHOC_COOKIES_BUTTER_CAKE_META.difficulty,
                        calories: 322,
                      },
                      {
                        id: '3-ingredient-oreo-cake',
                        path: THREE_ING_OREO_PATH,
                        title: THREE_ING_OREO_META.title,
                        summary: THREE_ING_OREO_META.shortSummary,
                        image: THREE_ING_OREO_IMAGES.hero as string,
                        tags: THREE_ING_OREO_META.tags,
                        prepMinutes: THREE_ING_OREO_META.prepMinutes,
                        cookMinutes: THREE_ING_OREO_META.cookMinutes,
                        baseServings: THREE_ING_OREO_META.baseServings,
                        difficulty: 'Easy' as const,
                        calories: 376,
                      },
                    ]
                  : [];

  const chocolateArticles = rawSubArticles
    .filter((a) => {
      const matchText =
        !normalizedQuery ||
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.summary.toLowerCase().includes(normalizedQuery) ||
        a.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
      const matchTime = prepTime === 'all' || prepTime === 'over30';
      const matchDiet = dietary === 'all' || dietary === 'Vegetarian';
      const matchDiff = difficulty === 'all' || difficulty === a.difficulty;
      return matchText && matchTime && matchDiet && matchDiff;
    })
    .sort((a, b) => {
      if (sortBy === 'name-asc') return a.title.localeCompare(b.title);
      if (sortBy === 'fastest') return a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes);
      if (sortBy === 'calories-asc') return a.calories - b.calories;
      return 0;
    });

  const resetFilters = () => {
    setQuery('');
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setSortBy('default');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-w-0">
      <SeoHead
        title={subcategory.seoTitle}
        description={subcategory.metaDescription}
        canonicalPath={`/recipes/category/cakes-baking/${subcategory.slug}`}
      />

      <Breadcrumbs
        items={[
          {label: 'Categories', to: '/categories'},
          {label: 'Cake Recipes', to: '/recipes/category/cakes-baking'},
          {label: subcategory.name},
        ]}
      />

      {/* Subcategory Banner with Circular Food Thumbnail */}
      <div className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden p-6 sm:p-10 mb-8 text-white">
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
          <div className="relative shrink-0">
            <div className="ring-cc-category rounded-full p-[4px] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)]">
              <div className="h-28 w-28 sm:h-36 sm:w-36 overflow-hidden rounded-full border-4 border-white bg-[#F9DDF2]">
                <img
                  src={subcategory.image}
                  alt={subcategory.name}
                  className={`h-full w-full rounded-full object-cover object-center ${
                    subcategory.trimBorder ? 'scale-[1.10]' : ''
                  }`}
                />
              </div>
            </div>
            <span
              aria-hidden="true"
              className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-md"
            >
              <CategoryIcon iconKey={subcategory.iconKey} className="h-4 w-4" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs tracking-[0.18em] uppercase text-[#F9DDF2] font-bold mb-2">
              Cake Recipes Subcategory
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {subcategory.name}
            </h1>
            <p className="text-sm sm:text-base text-[#F9DDF2]/92 leading-relaxed max-w-2xl">
              {subcategory.intro}
            </p>
          </div>
        </div>
      </div>

      {/* Search, Filter & Sort Controls for Subcategory Recipes */}
      <div className="mb-8 rounded-[26px] border border-[#76127F]/14 bg-white/95 p-4 sm:p-5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${subcategory.name.toLowerCase()}...`}
              aria-label={`Search ${subcategory.name}`}
              className="w-full rounded-full border border-[#76127F]/20 bg-[#FDF6FE] py-3 pl-11 pr-10 text-sm text-[#241426] placeholder:text-[#795D7B] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/30 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA] dark:placeholder:text-[#D9BEDF]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#795D7B] hover:text-[#EC278F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SubRecipeSort)}
              aria-label="Sort recipes"
              className="rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-xs font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="default">Sort: Featured</option>
              <option value="name-asc">Sort: Name A–Z</option>
              <option value="fastest">Sort: Fastest Total Time</option>
              <option value="calories-asc">Sort: Lowest Calories</option>
            </select>

            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-bold transition-colors cursor-pointer ${
                showFilters || prepTime !== 'all' || dietary !== 'all' || difficulty !== 'all'
                  ? 'border-[#EC278F] bg-[#EC278F] text-white'
                  : 'border-[#76127F]/20 bg-[#FDF6FE] text-[#241426] hover:border-[#EC278F]/50 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filters
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 px-4 py-3 text-xs font-semibold text-[#76127F] hover:bg-[#F9DDF2]/40 dark:border-[#5E286D] dark:text-[#F9A8D4] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-[#76127F]/12 dark:border-[#5E286D] grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value as PrepTimeFilter)}
              aria-label="Filter by total time"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Total Time: Any</option>
              <option value="10">10 mins or less</option>
              <option value="20">20 mins or less</option>
              <option value="30">30 mins or less</option>
              <option value="over30">Over 30 mins</option>
            </select>

            <select
              value={dietary}
              onChange={(e) => setDietary(e.target.value as DietaryFilter)}
              aria-label="Filter by dietary style"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Dietary: Any</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Gluten-Free">Gluten-Free</option>
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyFilter)}
              aria-label="Filter by difficulty"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Difficulty: Any</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        )}
      </div>

      {/* Published featured articles inside Chocolate Cakes & Red Velvet Cakes; all other 16 remain Coming Soon */}
      {hasPublishedSubArticles && chocolateArticles.length > 0 && (
        <section className="mb-8 space-y-6" aria-label={`Featured ${subcategory.name.toLowerCase()} recipes`}>
          {chocolateArticles.map((article) => (
            <article
              key={article.id}
              className="group rounded-[28px] border border-[#76127F]/14 bg-white/95 shadow-cc-card overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[#EC278F]/40 dark:border-[#5E286D] dark:bg-[#31123B]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <Link
                  to={article.path}
                  className="md:col-span-5 relative block min-h-[220px] sm:min-h-[260px] overflow-hidden"
                >
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="bg-cc-hero h-full w-full flex flex-col items-center justify-center p-6 text-center text-white">
                      <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 border border-white/25 mb-3 shadow-md">
                        <Cake className="h-8 w-8" aria-hidden="true" />
                      </span>
                      <p className="font-display text-base font-extrabold text-white">
                        {subcategory.name}
                      </p>
                      <p className="text-xs text-[#F9DDF2]/90 mt-1">
                        {article.baseServings} servings · ~{article.calories} kcal/slice
                      </p>
                    </div>
                  )}
                </Link>

                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F9DDF2] px-3 py-1 text-[11px] font-bold text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
                    <Link
                      to={article.path}
                      className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-5">
                    {article.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF] mb-5">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
                      {article.cookMinutes === 0
                        ? `Prep ${article.prepMinutes}m · Chill 4h (No-Bake)`
                        : `Prep ${article.prepMinutes}m · Bake ${article.cookMinutes}m`}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users
                        className="h-3.5 w-3.5 text-[#76127F] dark:text-[#F9A8D4]"
                        aria-hidden="true"
                      />
                      {article.baseServings} servings (scalable 1–20)
                    </span>
                  </div>

                  <div>
                    <Link
                      to={article.path}
                      className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95 transition"
                    >
                      Read Full Recipe &amp; Calculators
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Coming Soon Section (consistent across all 18 Cake subcategories) */}
      <section className="mb-12">
        <div className="rounded-[26px] border border-[#76127F]/14 bg-white/95 p-8 sm:p-10 text-center shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <h2 className="font-display text-2xl font-bold text-[#241426] dark:text-[#FDF4FA] mb-2">
            More {subcategory.name} Coming Soon
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] max-w-xl mx-auto mb-6 leading-relaxed">
            {hasPublishedSubArticles
              ? chocolateArticles.length > 0
                ? `More dedicated ${subcategory.name} recipes are on the way. In the meantime, explore our other cake subcategories or browse all CRAVE & COOK baking recipes.`
                : `No ${subcategory.name.toLowerCase()} recipe matched your current filter. Reset filters above to view published ${subcategory.name} recipes, or browse all baking recipes.`
              : `We have not published dedicated recipes in ${subcategory.name} yet. Explore our other cake subcategories or browse all CRAVE & COOK baking recipes.`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/recipes/category/cakes-baking"
              className="bg-cc-cta rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm"
            >
              All {CAKE_SUBCATEGORIES.length} Cake Subcategories
            </Link>
            <Link
              to="/recipes"
              className="rounded-full border border-[#76127F]/25 px-6 py-2.5 text-sm font-bold text-[#76127F] hover:bg-[#F9DDF2]/40 dark:border-[#5E286D] dark:text-[#F9A8D4]"
            >
              Browse All Recipes
            </Link>
          </div>
        </div>
      </section>

      {/* Related Cake Subcategories */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#76127F]/14 dark:border-[#5E286D]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              More Cake Subcategories
            </h2>
            <Link
              to="/recipes/category/cakes-baking"
              className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
            >
              View All {CAKE_SUBCATEGORIES.length} &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {related.map((rel) => (
              <CircularCategoryCard
                key={rel.slug}
                category={rel}
                recipeCount={0}
                hideCount
                onClick={() => navigate(`/recipes/category/cakes-baking/${rel.slug}`)}
                size="sm"
                className="h-full w-full"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
