import {Link, useNavigate} from 'react-router-dom';
import {
  ArrowRight,
  ChefHat,
  Leaf,
  Timer,
  Utensils,
  Calculator,
  BookOpen,
  Clock,
  Users,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {FloatingFoodAtmosphere} from '../components/FloatingFoodAtmosphere';
import {FoodImage} from '../components/FoodImage';
import {GlobalRecipeSearchBar} from '../components/GlobalRecipeSearchBar';
import {CategoryCarousel} from '../components/CategoryCarousel';
import {NewsletterSection} from '../components/NewsletterSection';
import {CATEGORIES} from '../data/categories';
import {RECIPES} from '../data/recipes';
import {CALCULATORS} from '../data/calculators';
import {COOKING_GUIDES} from '../data/guides';
import {ARTICLES} from '../data/articles';
import {
  CAKE_CATALOG,
  FEATURED_ARTICLE_CAKE_SLUGS,
  TRENDING_CAKE_SLUGS,
} from '../data/cakeCatalog';
import {SITE_URL} from '../utils/siteConfig';

const QUICK_NAV_ITEMS = [
  {
    label: 'Breakfast',
    to: '/categories/breakfast',
    svg: (
      <svg viewBox="0 0 56 56" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
        <ellipse cx="28" cy="43" rx="20" ry="6" fill="#F9DDF2" />
        <rect x="11" y="33" width="34" height="7" rx="3.5" fill="#F59E0B" />
        <rect x="13" y="27" width="30" height="7" rx="3.5" fill="#FBBF24" />
        <rect x="15" y="21" width="26" height="7" rx="3.5" fill="#F59E0B" />
        <path d="M18 22C20 26 24 27 28 24C32 27 36 26 38 22" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="23" cy="18" r="4" fill="#EC278F" />
        <circle cx="31" cy="17" r="4.2" fill="#76127F" />
        <path d="M35 16C39 14 40 19 36 20" fill="#22C55E" />
      </svg>
    ),
  },
  {
    label: 'Lunch',
    to: '/categories/lunch',
    svg: (
      <svg viewBox="0 0 56 56" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
        <ellipse cx="28" cy="43" rx="18" ry="5" fill="#E9D1EE" />
        <path d="M10 27C10 38 18 43 28 43C38 43 46 38 46 27H10Z" fill="#76127F" />
        <ellipse cx="28" cy="27" rx="18" ry="5.5" fill="#FBBF24" />
        <path d="M16 27C20 22 28 22 33 27M24 28C28 23 36 23 40 28" stroke="#EC278F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M34 12L26 26M40 13L31 27" stroke="#4D075B" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="21" cy="25" r="2.2" fill="#22C55E" />
      </svg>
    ),
  },
  {
    label: 'Dinner',
    to: '/categories/dinner',
    svg: (
      <svg viewBox="0 0 56 56" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
        <ellipse cx="28" cy="42" rx="20" ry="5" fill="#E9D1EE" />
        <circle cx="28" cy="18" r="3.5" fill="#EC278F" />
        <path d="M12 37C12 27.5 19.2 20 28 20C36.8 20 44 27.5 44 37H12Z" fill="url(#ccCloche)" />
        <rect x="9" y="36" width="38" height="4.5" rx="2.25" fill="#76127F" />
        <path d="M19 29C20.5 25.5 23.5 24 26 23.5" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="ccCloche" x1="12" y1="20" x2="44" y2="37" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF75C3" />
            <stop offset="1" stopColor="#D91E85" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    label: 'Snacks',
    to: '/categories/street-food',
    svg: (
      <svg viewBox="0 0 56 56" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
        <rect x="17" y="12" width="4.5" height="19" rx="2" transform="rotate(-12 17 12)" fill="#FBBF24" />
        <rect x="23" y="10" width="4.5" height="21" rx="2" fill="#F59E0B" />
        <rect x="29" y="11" width="4.5" height="20" rx="2" fill="#FBBF24" />
        <rect x="34" y="13" width="4.5" height="18" rx="2" transform="rotate(10 34 13)" fill="#F59E0B" />
        <path d="M14 25C20 29 36 29 42 25L38 45C37.5 46.5 36.2 47.5 34.6 47.5H21.4C19.8 47.5 18.5 46.5 18 45L14 25Z" fill="#76127F" />
        <circle cx="28" cy="36.5" r="5" fill="#EC278F" fillOpacity="0.9" />
        <path d="M24 36.5H32" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Cakes',
    to: '/categories/cakes-baking',
    svg: (
      <svg viewBox="0 0 56 56" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
        <path d="M15 31H41L37 46C36.6 47.3 35.4 48 34 48H22C20.6 48 19.4 47.3 19 46L15 31Z" fill="#A61B89" />
        <path d="M23 31V48M28 31V48M33 31V48" stroke="#F9DDF2" strokeOpacity="0.4" strokeWidth="1.6" />
        <path d="M14 31C11 27 14 21 19 21C19 15.5 24 12 28 12C32 12 37 15.5 37 21C42 21 45 27 42 31H14Z" fill="url(#ccFrosting)" />
        <circle cx="28" cy="11.5" r="3.5" fill="#EC278F" />
        <path d="M31 10.5C33.5 9 35 11.5 33 13" fill="#22C55E" />
        <defs>
          <linearGradient id="ccFrosting" x1="14" y1="12" x2="42" y2="31" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFE1F2" />
            <stop offset="1" stopColor="#EC278F" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

const FEATURE_SHORTCUTS = [
  {label: 'Easy Recipes', to: '/categories/quick-meals', icon: ChefHat},
  {label: 'Healthy Options', to: '/categories/healthy', icon: Leaf},
  {label: 'Quick Meals', to: '/recipes?prep=20', icon: Timer},
  {label: 'Kitchen Tools', to: '/calculators', icon: Utensils},
];

export function HomePage() {
  const navigate = useNavigate();

  const trendingCakes = TRENDING_CAKE_SLUGS.map((slug) =>
    CAKE_CATALOG.find((c) => c.slug === slug),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const featuredCakeArticles = FEATURED_ARTICLE_CAKE_SLUGS.map((slug) =>
    CAKE_CATALOG.find((c) => c.slug === slug),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const featuredCalculators = CALCULATORS.slice(0, 6);
  const featuredGuides = COOKING_GUIDES.slice(0, 4);

  return (
    <div className="w-full max-w-full min-w-0">
      <SeoHead
        title="CRAVE & COOK — Discover Flavours. Create Cravings."
        description={`Explore international recipes, ${CATEGORIES.length} food categories, 30 kitchen calculators, cooking guides, and a smart weekly meal planner on CRAVE & COOK.`}
        canonicalPath="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'CRAVE & COOK',
          url: `${SITE_URL}/`,
          description: 'Discover Flavours. Create Cravings.',
        }}
      />

      {/* TOP APP-LIKE SECTION (Hero -> 5 Quick Nav -> Search -> Popular Circular Carousel -> 4 Feature Shortcuts) */}
      <div className="w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-3 sm:pt-4 space-y-5 sm:space-y-6">
        {/* 1. PURPLE-PINK GRADIENT HERO BANNER */}
        <section className="bg-cc-hero shadow-cc-nav relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-white/15">
          <FloatingFoodAtmosphere />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-6 px-5 pt-6 pb-0 sm:px-9 sm:py-8 lg:px-12 lg:py-10">
            {/* Hero Text */}
            <div className="md:col-span-6 lg:col-span-6 min-w-0 text-white pb-2 md:pb-0">
              <div className="inline-block mb-3 sm:mb-4">
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#F9DDF2]">
                  Discover Flavours. Create Cravings.
                </p>
                <div className="mt-1.5 h-[3px] w-16 rounded-full bg-[#EC278F]" />
              </div>

              <h1 className="font-display text-[32px] min-[380px]:text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.06] tracking-tight text-white mb-3 text-balance">
                Quick &amp; Easy <span className="text-[#FFD6EE]">Food Recipes</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-white/90 max-w-md mb-5 sm:mb-7 leading-relaxed">
                Cook, Eat &amp; Enjoy with Simple Recipes, Smart Kitchen Tools &amp; Global Flavours.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/recipes"
                  className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-6px_rgba(236,39,143,0.75)] transition-transform hover:scale-[1.02] hover:brightness-105 whitespace-nowrap"
                >
                  Explore Recipes
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/calculators"
                  className="inline-flex items-center gap-2 rounded-full bg-white/14 hover:bg-white/22 border border-white/25 backdrop-blur-sm px-5 py-3 sm:py-3.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  <Calculator className="w-4 h-4 text-[#F9DDF2]" aria-hidden="true" />
                  30 Food Tools
                </Link>
              </div>
            </div>

            {/* Hero Berry Cupcake Showcase */}
            <div className="md:col-span-6 lg:col-span-6 min-w-0 flex justify-center md:justify-end">
              <div className="relative w-full max-w-[520px] overflow-hidden rounded-t-[26px] md:rounded-[28px] aspect-[16/10] sm:aspect-[16/10] shadow-[0_20px_50px_-14px_rgba(38,6,48,0.65)] ring-1 ring-white/20">
                <img
                  src="/src/assets/images/hero_cupcake_berry_1797699372563.jpg"
                  alt="Signature chocolate cupcake swirled with bright pink berry frosting, raspberries, blueberries, and fresh mint leaves"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#380744]/25 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. FIVE QUICK NAVIGATION CATEGORIES STRIP */}
        <section
          aria-label="Quick meal categories"
          className="rounded-[26px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card px-2 py-3 sm:px-4 sm:py-4"
        >
          <div className="grid grid-cols-5 divide-x divide-[#76127F]/10 dark:divide-[#5E286D]">
            {QUICK_NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group flex flex-col items-center justify-center gap-1.5 px-1 py-1 sm:py-2 rounded-2xl transition-all duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC278F]"
              >
                <span className="transition-transform duration-200 group-hover:scale-110">
                  {item.svg}
                </span>
                <span className="font-display text-[11px] min-[380px]:text-xs sm:text-sm font-bold text-[#241426] dark:text-[#FDF4FA] group-hover:text-[#EC278F] transition-colors truncate max-w-full">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. PREMIUM SEARCH BAR + PURPLE FILTER BUTTON */}
        <section aria-label="Search recipes" className="relative z-30">
          <GlobalRecipeSearchBar />
        </section>

        {/* 4. POPULAR RECIPE CATEGORIES — CIRCULAR ANIMATED CAROUSEL */}
        <section aria-label="Popular recipe categories" className="pt-1">
          <div className="flex items-center justify-between gap-3 mb-2 sm:mb-3 px-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className="h-6 sm:h-7 w-1.5 rounded-full bg-[#EC278F] shrink-0"
              />
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] truncate">
                Popular Recipe Categories
              </h2>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#EC278F] hover:text-[#76127F] dark:text-[#F9A8D4] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              View All ({CATEGORIES.length})
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <CategoryCarousel
            categories={CATEGORIES}
            onSelectCategory={(slug) => navigate(`/categories/${slug}`)}
          />
        </section>

        {/* 5. FOUR FEATURE NAVIGATION SHORTCUTS */}
        <section
          aria-label="Quick shortcuts"
          className="rounded-[26px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card px-2 py-3 sm:px-5 sm:py-4"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#76127F]/10 dark:divide-[#5E286D]">
            {FEATURE_SHORTCUTS.map(({label, to, icon: Icon}) => (
              <Link
                key={label}
                to={to}
                className="group flex flex-col items-center justify-center gap-1.5 px-2 py-3 sm:py-2 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Icon
                  className="w-6 h-6 sm:w-7 sm:h-7 text-[#EC278F] transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span className="font-display text-xs sm:text-sm font-bold text-[#241426] dark:text-[#FDF4FA] group-hover:text-[#76127F] dark:group-hover:text-[#F9A8D4]">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* 6. TRENDING RECIPES */}
      <section className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 pt-14 sm:pt-16 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#EC278F] font-bold mb-1.5">
              From the Kitchen
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Trending Recipes
            </h2>
          </div>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors whitespace-nowrap shrink-0"
          >
            Browse All {RECIPES.length + CAKE_CATALOG.length} Recipes
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingCakes.map((cake) => (
            <article
              key={cake.slug}
              className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/40"
            >
              <Link to={cake.path} className="block overflow-hidden">
                <FoodImage src={cake.image} alt={cake.title} />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="font-bold text-[#76127F] dark:text-[#F9A8D4]">
                      {cake.subcategoryName}
                    </span>
                    {cake.eggless && (
                      <span className="text-[11px] font-semibold text-[#EC278F]">
                        Eggless
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug mb-2 group-hover:text-[#EC278F] transition-colors line-clamp-2">
                    <Link to={cake.path}>{cake.title}</Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2 leading-relaxed mb-4">
                    {cake.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#76127F]/10 dark:border-[#5E286D] flex items-center justify-between gap-2 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 font-mono-tabular">
                      <Clock className="w-3.5 h-3.5 text-[#EC278F]" aria-hidden="true" />
                      {cake.totalMinutes} mins
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tabular">
                      <Users className="w-3.5 h-3.5 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
                      {cake.baseServings} servings
                    </span>
                  </div>
                  <Link
                    to={cake.path}
                    className="inline-flex items-center gap-1 font-bold text-[#EC278F] hover:underline whitespace-nowrap"
                  >
                    View Recipe
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. EXPLORE 30 FOOD CALCULATORS */}
      <section className="w-full bg-[#F9DDF2]/45 dark:bg-[#260E2E] border-y border-[#76127F]/10 dark:border-[#5E286D] py-14 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#EC278F] font-bold mb-1.5">
                Precision Kitchen Tools
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Explore 30 Food Calculators
              </h2>
            </div>
            <Link
              to="/calculators"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors whitespace-nowrap shrink-0"
            >
              Open All 30 Calculators
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCalculators.map((calc) => (
              <Link
                key={calc.slug}
                to={`/calculators/${calc.slug}`}
                className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-bold text-[#76127F] dark:text-[#F9A8D4]">{calc.category}</span>
                    <span className="font-mono-tabular font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
                      #{String(calc.number).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#241426] dark:text-[#FDF4FA] mb-2 group-hover:text-[#EC278F] transition-colors">
                    {calc.name}
                  </h3>
                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-5">
                    {calc.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F]">
                  Launch Calculator
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COOKING GUIDES */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#EC278F] font-bold mb-1.5">
              Technique &amp; Foundation
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Cooking Guides
            </h2>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors whitespace-nowrap shrink-0"
          >
            Explore All {COOKING_GUIDES.length} Guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/40"
            >
              <FoodImage src={guide.image} alt={guide.imageAlt} />
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4] mb-2">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{guide.subcategory}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="text-[#795D7B] dark:text-[#D9BEDF] font-normal">{guide.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#241426] dark:text-[#FDF4FA] mb-2 group-hover:text-[#EC278F] transition-colors">
                  {guide.title}
                </h3>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] line-clamp-3 leading-relaxed">
                  {guide.intro}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. FEATURED FOOD ARTICLES */}
      <section className="w-full bg-[#F9DDF2]/35 dark:bg-[#260E2E] border-y border-[#76127F]/10 dark:border-[#5E286D] py-14 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#EC278F] font-bold mb-1.5">
                Editorial Magazine
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Featured Food Articles
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors whitespace-nowrap shrink-0"
            >
              Read All Features
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARTICLES.length > 0
              ? ARTICLES.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/articles/${article.slug}`}
                    className="group rounded-[26px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/40"
                  >
                    <div className="sm:col-span-5 min-w-0">
                      <FoodImage
                        src={article.image}
                        alt={article.imageAlt}
                        aspectClass="aspect-[4/3] sm:h-full"
                      />
                    </div>
                    <div className="sm:col-span-7 min-w-0 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4] mb-2">
                          {article.category} &middot; {article.readTime}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug mb-2 group-hover:text-[#EC278F] transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2 leading-relaxed">
                          {article.subtitle}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F]">
                        Read Full Article
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))
              : featuredCakeArticles.map((cake) => (
                  <Link
                    key={cake.slug}
                    to={cake.path}
                    className="group rounded-[26px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/40"
                  >
                    <div className="sm:col-span-5 min-w-0">
                      <FoodImage
                        src={cake.image}
                        alt={cake.title}
                        aspectClass="aspect-[4/3] sm:h-full"
                      />
                    </div>
                    <div className="sm:col-span-7 min-w-0 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4] mb-2">
                          {cake.subcategoryName} &middot; {cake.totalMinutes} mins
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug mb-2 group-hover:text-[#EC278F] transition-colors line-clamp-2">
                          {cake.title}
                        </h3>
                        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2 leading-relaxed">
                          {cake.summary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F]">
                        Read Full Recipe Guide
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER DISPATCH */}
      <NewsletterSection />
    </div>
  );
}
