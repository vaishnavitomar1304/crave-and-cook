import {
  AlertTriangle,
  BookOpen,
  Calendar,
  Check,
  ChefHat,
  ChevronDown,
  Circle,
  Clock,
  Copy,
  FileText,
  Flame,
  Lightbulb,
  Mail,
  Printer,
  Ruler,
  Scale,
  Share2,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Thermometer,
  Timer,
  Users,
  Utensils,
  Wind,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {AdsterraBanner} from '../components/AdsterraBanner';
import {BrandLogo} from '../components/BrandLogo';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {
  EgglessCakeGramsToCupsConverter,
  EgglessCakeNutritionCalculator,
  EgglessCakeServingCalculator,
} from '../components/EgglessCakeCalculators';
import {RecipeCard} from '../components/RecipeCard';
import {SeoHead} from '../components/SeoHead';
import {
  calculateEgglessCakeNutrition,
  EGGLESS_CAKE_EQUIPMENT,
  EGGLESS_CAKE_FAQS,
  EGGLESS_CAKE_FROSTINGS,
  EGGLESS_CAKE_IMAGES,
  EGGLESS_CAKE_INGREDIENTS,
  EGGLESS_CAKE_META,
  EGGLESS_CAKE_PATH,
  EGGLESS_CAKE_STEPS,
  EGGLESS_CAKE_STORAGE,
  EGGLESS_CAKE_THAW_AND_SAFETY,
  EGGLESS_CAKE_TIPS,
  EGGLESS_CAKE_TOC,
  type EquipmentItem,
  formatScaledQuantity,
  RELATED_RECIPE_SLUGS,
} from '../data/egglessChocolateCakeArticle';
import {RECIPES} from '../data/recipes';
import {toAbsoluteImageUrl, toCanonicalUrl} from '../utils/siteConfig';

function EquipmentIcon({iconKey}: {iconKey: EquipmentItem['iconKey']}) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'bowl':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'circle':
      return <Circle className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'file':
      return <FileText className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
  }
}

export function EgglessChocolateCakePage() {
  const [servings, setServings] = useState<number>(EGGLESS_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const scaleFactor = servings / EGGLESS_CAKE_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateEgglessCakeNutrition(EGGLESS_CAKE_META.baseServings),
    [],
  );

  const relatedRecipes = useMemo(() => {
    const bySlug = new Map(RECIPES.map((r) => [r.slug, r]));
    return RELATED_RECIPE_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r),
    );
  }, []);

  const canonicalUrl = toCanonicalUrl(EGGLESS_CAKE_PATH);
  const heroAbsUrl = toAbsoluteImageUrl(EGGLESS_CAKE_IMAGES.hero);
  const ingredientsAbsUrl = toAbsoluteImageUrl(EGGLESS_CAKE_IMAGES.ingredients);
  const frostingAbsUrl = toAbsoluteImageUrl(EGGLESS_CAKE_IMAGES.frosting);

  const recipeJsonLd = useMemo(() => {
    const images = [heroAbsUrl, ingredientsAbsUrl, frostingAbsUrl].filter(
      (url): url is string => Boolean(url),
    );
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: toCanonicalUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Categories',
            item: toCanonicalUrl('/categories'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: EGGLESS_CAKE_META.categoryMainName,
            item: toCanonicalUrl('/recipes/category/cakes-baking'),
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: EGGLESS_CAKE_META.subcategoryName,
            item: toCanonicalUrl('/recipes/category/cakes-baking/chocolate-cakes'),
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: EGGLESS_CAKE_META.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: EGGLESS_CAKE_META.title,
        headline: EGGLESS_CAKE_META.seoTitle,
        description: EGGLESS_CAKE_META.metaDescription,
        image: images,
        author: {
          '@type': 'Person',
          name: EGGLESS_CAKE_META.authorName,
        },
        datePublished: EGGLESS_CAKE_META.publishedAt,
        dateModified: EGGLESS_CAKE_META.lastUpdated,
        prepTime: `PT${EGGLESS_CAKE_META.prepMinutes}M`,
        cookTime: `PT${EGGLESS_CAKE_META.cookMinutes}M`,
        totalTime: `PT${EGGLESS_CAKE_META.totalMinutes}M`,
        recipeYield: `${EGGLESS_CAKE_META.baseServings} servings`,
        recipeCategory: 'Dessert',
        recipeCuisine: 'International',
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        keywords:
          'eggless chocolate cake, easy homemade chocolate cake, moist chocolate cake without eggs, beginner chocolate cake recipe',
        recipeIngredient: EGGLESS_CAKE_INGREDIENTS.map(
          (i) => `${i.amount} ${i.unit} ${i.name} (${i.altMeasure})`,
        ),
        recipeInstructions: EGGLESS_CAKE_STEPS.map((step) => ({
          '@type': 'HowToStep',
          name: step.title,
          text: step.instruction,
          url: `${canonicalUrl}#step-${step.stepNumber}`,
          ...(step.image ? {image: toAbsoluteImageUrl(step.image)} : {}),
        })),
        nutrition: {
          '@type': 'NutritionInformation',
          servingSize: `1 slice (1/${EGGLESS_CAKE_META.baseServings} of unfrosted cake)`,
          calories: `${baseNutrition.calories} calories`,
          proteinContent: `${baseNutrition.proteinG} g`,
          carbohydrateContent: `${baseNutrition.carbsG} g`,
          fatContent: `${baseNutrition.fatG} g`,
          saturatedFatContent: `${baseNutrition.saturatedFatG} g`,
          sugarContent: `${baseNutrition.sugarG} g`,
          fiberContent: `${baseNutrition.fibreG} g`,
          sodiumContent: `${baseNutrition.sodiumMg} mg`,
        },
      },
    ];
  }, [baseNutrition, canonicalUrl, frostingAbsUrl, heroAbsUrl, ingredientsAbsUrl]);

  const toggleIngredientCheck = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : canonicalUrl;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setShareNote('Recipe link copied to your clipboard.');
      window.setTimeout(() => {
        setCopied(false);
        setShareNote(null);
      }, 2600);
    } catch {
      setShareNote('Copy the address from your browser bar to share.');
    }
  };

  const handleNativeShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : canonicalUrl;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: EGGLESS_CAKE_META.seoTitle,
          text: EGGLESS_CAKE_META.shortSummary,
          url: shareUrl,
        });
      } catch {
        // User cancelled native share sheet
      }
    } else {
      await handleCopyLink();
    }
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(
    `${EGGLESS_CAKE_META.title} — soft, moist homemade eggless chocolate cake on CRAVE & COOK:`,
  );

  const dryIngredients = EGGLESS_CAKE_INGREDIENTS.filter((i) => i.group === 'Dry Ingredients');
  const wetIngredients = EGGLESS_CAKE_INGREDIENTS.filter((i) => i.group === 'Wet Ingredients');

  return (
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-w-0">
      <SeoHead
        title={EGGLESS_CAKE_META.seoTitle}
        description={EGGLESS_CAKE_META.metaDescription}
        canonicalPath={EGGLESS_CAKE_PATH}
        ogType="article"
        schema={recipeJsonLd}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Categories', to: '/categories'},
            {label: EGGLESS_CAKE_META.categoryMainName, to: '/recipes/category/cakes-baking'},
            {
              label: EGGLESS_CAKE_META.subcategoryName,
              to: '/recipes/category/cakes-baking/chocolate-cakes',
            },
            {label: EGGLESS_CAKE_META.title},
          ]}
        />
      </div>

      {/* HERO BANNER */}
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {EGGLESS_CAKE_META.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white mb-4">
              {EGGLESS_CAKE_META.title}
            </h1>

            <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-6 max-w-2xl">
              {EGGLESS_CAKE_META.shortSummary}
            </p>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" /> Prep
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {EGGLESS_CAKE_META.prepMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Flame className="h-3 w-3" aria-hidden="true" /> Bake
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {EGGLESS_CAKE_META.cookMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Timer className="h-3 w-3" aria-hidden="true" /> Total
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {EGGLESS_CAKE_META.totalMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Users className="h-3 w-3" aria-hidden="true" /> Yield
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {servings} slices
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F9DDF2]/95">
              <span>
                By <strong className="text-white">{EGGLESS_CAKE_META.authorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Last Updated: {EGGLESS_CAKE_META.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                {EGGLESS_CAKE_META.ovenTempCelsius}°C / {EGGLESS_CAKE_META.ovenTempFahrenheit}°F
              </span>
            </div>

            <div className="no-print flex flex-wrap items-center gap-3 mt-6">
              <a
                href="#instructions"
                className="bg-cc-cta rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:opacity-95 transition"
              >
                Jump to Recipe Steps
              </a>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/30 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/25 transition cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print Recipe
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px]">
            <img
              src={EGGLESS_CAKE_IMAGES.hero}
              alt="Easy Homemade Eggless Chocolate Cake frosted richly and sliced on a cake stand"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* TABLE OF CONTENTS — EXACT 14 ITEMS IN ORDER */}
      <nav
        aria-label="Table of contents"
        className="no-print mb-10 rounded-[26px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-7 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9DDF2] text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Table of Contents
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
          {EGGLESS_CAKE_TOC.map((item, idx) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group flex items-start gap-2 rounded-xl px-2.5 py-1.5 text-[#4D075B] transition-colors hover:bg-[#F9DDF2]/55 hover:text-[#EC278F] dark:text-[#FDF4FA] dark:hover:bg-[#260E2E] dark:hover:text-[#F9A8D4]"
              >
                <span className="font-mono-tabular text-xs font-extrabold text-[#EC278F] dark:text-[#F9A8D4] mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-medium leading-snug">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="space-y-12 sm:space-y-14">
        {/* 1. ABOUT THIS CHOCOLATE CAKE */}
        <section
          id="about"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
            Section 01
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-4">
            About This Chocolate Cake
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-4xl">
            <p>
              Baking a genuinely moist, deeply chocolatey cake without eggs comes down to smart
              balance rather than complicated ingredients. This{' '}
              <strong>Easy Homemade Eggless Chocolate Cake</strong> pairs room-temperature plain
              yogurt and baking soda for gentle lift, neutral oil so the crumb stays plush straight
              out of the refrigerator, and warm water to bloom the cocoa powder into a glossy,
              richly aromatic batter.
            </p>
            <p>
              Whether you are baking a first birthday cake, whipping up a weekend family dessert,
              or preparing a vegetarian celebration centrepiece, this two-bowl method requires zero
              stand mixers and zero hard-to-find substitutes. Every key detail—from pan size (
              <strong>{EGGLESS_CAKE_META.panSize}</strong>) to exact weight-and-cup ratios and
              doneness cues—is written clearly so you can bake with confidence on the very first
              try.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="rounded-2xl bg-[#FDF6FE] border border-[#76127F]/12 p-4 dark:bg-[#260E2E] dark:border-[#5E286D]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1">
                Texture &amp; Crumb
              </p>
              <p className="text-sm text-[#241426] dark:text-[#FDF4FA]">
                Soft, bouncy, fine-grained sponge that slices cleanly without crumbling.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FDF6FE] border border-[#76127F]/12 p-4 dark:bg-[#260E2E] dark:border-[#5E286D]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1">
                Mixing Style
              </p>
              <p className="text-sm text-[#241426] dark:text-[#FDF4FA]">
                Two bowls and a simple hand whisk—ready for the oven in about 15 minutes.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FDF6FE] border border-[#76127F]/12 p-4 dark:bg-[#260E2E] dark:border-[#5E286D]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1">
                Flavour Profile
              </p>
              <p className="text-sm text-[#241426] dark:text-[#FDF4FA]">
                Deep Dutch-process cocoa balanced by light brown sugar and pure vanilla.
              </p>
            </div>
          </div>
        </section>

        {/* 2. SERVING CALCULATOR */}
        <section id="serving-calculator" className="scroll-mt-24 no-print">
          <EgglessCakeServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* 3. GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24 no-print">
          <EgglessCakeGramsToCupsConverter />
        </section>

        {/* 4. INGREDIENTS */}
        <section
          id="ingredients"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
                Section 04
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Ingredients
              </h2>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                Showing quantities scaled for <strong>{servings}</strong>{' '}
                {servings === 1 ? 'serving' : 'servings'}. Tick items off as you measure.
              </p>
            </div>
            {servings !== EGGLESS_CAKE_META.baseServings && (
              <span className="no-print inline-flex items-center rounded-full bg-[#F9DDF2] px-3.5 py-1.5 text-xs font-bold text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
                Scaled ({scaleFactor.toFixed(2).replace(/\.00$/, '')}x)
              </span>
            )}
          </div>

          <figure className="mb-8 overflow-hidden rounded-2xl border border-[#76127F]/12 dark:border-[#5E286D]">
            <img
              src={EGGLESS_CAKE_IMAGES.ingredients}
              alt="All-purpose flour, Dutch cocoa powder, sugar, yogurt, oil, milk, vanilla, and baking leaveners arranged cleanly for eggless chocolate cake"
              referrerPolicy="no-referrer"
              className="w-full h-64 sm:h-80 object-cover object-center"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF] bg-[#FDF6FE] dark:bg-[#260E2E]">
              Bring yogurt and milk to room temperature before mixing so the batter emulsifies
              smoothly.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {title: 'Dry Ingredients', items: dryIngredients},
              {title: 'Wet Ingredients', items: wetIngredients},
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE]/70 p-5 dark:border-[#5E286D] dark:bg-[#260E2E]/70"
              >
                <h3 className="font-display text-lg font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((ing) => {
                    const checked = Boolean(checkedIds[ing.id]);
                    const scaledAmt = formatScaledQuantity(ing.amount * scaleFactor);
                    return (
                      <li key={ing.id}>
                        <label className="flex items-start gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIngredientCheck(ing.id)}
                            className="mt-1 h-4 w-4 rounded accent-[#EC278F] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-semibold leading-snug ${
                                checked
                                  ? 'line-through text-[#795D7B] dark:text-[#D9BEDF]/70'
                                  : 'text-[#241426] dark:text-[#FDF4FA]'
                              }`}
                            >
                              <span className="font-mono-tabular font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
                                {scaledAmt} {ing.unit}
                              </span>{' '}
                              {ing.name}
                            </p>
                            <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                              {servings === EGGLESS_CAKE_META.baseServings
                                ? `${ing.altMeasure} — ${ing.note}`
                                : ing.note}
                            </p>
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. KITCHEN EQUIPMENT */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
            Section 05
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Kitchen Equipment
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Simple everyday tools plus practical swaps if you do not have specialised baking gear.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EGGLESS_CAKE_EQUIPMENT.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-4 flex flex-col gap-2 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-sm">
                    <EquipmentIcon iconKey={item.iconKey} />
                  </span>
                  <h3 className="font-display text-sm font-extrabold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                    {item.name}
                  </h3>
                </div>
                <p className="text-xs text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                  {item.purpose}
                </p>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed border-t border-[#76127F]/10 pt-2 dark:border-[#5E286D]">
                  <strong className="text-[#76127F] dark:text-[#F9A8D4]">Alternative:</strong>{' '}
                  {item.alternative}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. STEP-BY-STEP INSTRUCTIONS */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
            Section 06
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Step-by-Step Chocolate Cake Recipe
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-8">
            Follow all 10 steps in sequence for a soft, tall, evenly baked sponge at{' '}
            <strong>
              {EGGLESS_CAKE_META.ovenTempCelsius}°C ({EGGLESS_CAKE_META.ovenTempFahrenheit}°F)
            </strong>
            .
          </p>

          <ol className="space-y-6">
            {EGGLESS_CAKE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="scroll-mt-24 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE]/65 p-5 sm:p-6 dark:border-[#5E286D] dark:bg-[#260E2E]/70"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cc-cta font-mono-tabular text-sm font-extrabold text-white shadow-sm">
                      {step.stepNumber}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                      {step.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#76127F]/15 px-3 py-1 text-xs font-mono-tabular font-bold text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {step.timeHint}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed mb-3">
                  {step.instruction}
                </p>

                <p className="rounded-xl bg-white/90 border border-[#EC278F]/20 px-3.5 py-2.5 text-xs text-[#4D075B] dark:bg-[#31123B] dark:border-[#EC278F]/35 dark:text-[#F9DDF2]">
                  <strong>Visual cue:</strong> {step.visualCue}
                </p>

                {step.image && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-[#76127F]/12 dark:border-[#5E286D]">
                    <img
                      src={step.image}
                      alt={step.imageAlt || step.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-56 sm:h-72 object-cover object-center"
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Non-intrusive mid-article ad placement matching existing CRAVE & COOK recipe pages */}
        <div className="no-print">
          <AdsterraBanner unit="300x250" placementKey={EGGLESS_CAKE_META.subcategorySlug} />
        </div>

        {/* 7. IMPORTANT BAKING TIPS */}
        <section
          id="baking-tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F9DDF2] text-[#EC278F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4]">
                Section 07
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Important Baking Tips
              </h2>
            </div>
          </div>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Practical habits that prevent dense crumbs, dryness, and sunken centres every time you
            bake eggless chocolate cake.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EGGLESS_CAKE_TIPS.map((tip, idx) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <p className="font-mono-tabular text-xs font-extrabold text-[#EC278F] dark:text-[#F9A8D4] mb-1">
                  Tip {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-base font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-1.5">
                  {tip.title}
                </h3>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                  {tip.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. HOW TO STORE CHOCOLATE CAKE */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F9DDF2] text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
              <Snowflake className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4]">
                Section 08
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                How to Store Chocolate Cake
              </h2>
            </div>
          </div>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Realistic food-safety timelines, wrapping guidance, and how storage changes once you add
            frosting or fillings.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {EGGLESS_CAKE_STORAGE.map((method) => (
              <div
                key={method.id}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 flex flex-col gap-3 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-lg font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
                  {method.label}
                </h3>
                <div className="space-y-1.5 text-xs">
                  <p className="rounded-lg bg-white px-3 py-1.5 border border-[#76127F]/12 dark:bg-[#31123B] dark:border-[#5E286D]">
                    <span className="font-bold text-[#76127F] dark:text-[#F9A8D4]">
                      Plain / Unfrosted:
                    </span>{' '}
                    <span className="text-[#241426] dark:text-[#FDF4FA]">
                      {method.durationPlain}
                    </span>
                  </p>
                  <p className="rounded-lg bg-white px-3 py-1.5 border border-[#EC278F]/20 dark:bg-[#31123B] dark:border-[#EC278F]/35">
                    <span className="font-bold text-[#EC278F] dark:text-[#F9A8D4]">
                      Perishable Frosting:
                    </span>{' '}
                    <span className="text-[#241426] dark:text-[#FDF4FA]">
                      {method.durationPerishableFrosting}
                    </span>
                  </p>
                </div>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                  {method.howTo}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-5 space-y-3 dark:border-[#5E286D] dark:bg-[#260E2E]">
              <h3 className="font-display text-base font-extrabold text-[#241426] dark:text-[#FDF4FA] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
                Thawing &amp; Plain vs Frosted Care
              </h3>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                <strong>Thawing safely:</strong> {EGGLESS_CAKE_THAW_AND_SAFETY.thawing}
              </p>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                <strong>Frosting &amp; filling difference:</strong>{' '}
                {EGGLESS_CAKE_THAW_AND_SAFETY.frostingDistinction}
              </p>
            </div>

            <div className="rounded-2xl border border-[#EC278F]/25 bg-[#F9DDF2]/30 p-5 dark:border-[#EC278F]/35 dark:bg-[#3A1544]/55">
              <h3 className="font-display text-base font-extrabold text-[#241426] dark:text-[#FDF4FA] flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
                Signs of Spoilage (Discard If Seen)
              </h3>
              <ul className="space-y-2 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-disc pl-5">
                {EGGLESS_CAKE_THAW_AND_SAFETY.spoilageSigns.map((sign) => (
                  <li key={sign}>{sign}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. CHOCOLATE CAKE FROSTING (IMMEDIATELY AFTER STORAGE) */}
        <section
          id="frosting"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
            Section 09
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Chocolate Cake Frosting
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Choose from three versatile finishes—from classic bakery buttercream to glossy dark
            chocolate ganache and airy whipped chocolate cream.
          </p>

          <figure className="mb-8 overflow-hidden rounded-2xl border border-[#76127F]/12 dark:border-[#5E286D]">
            <img
              src={EGGLESS_CAKE_IMAGES.frosting}
              alt="Silky chocolate buttercream and glossy dark chocolate ganache being spread across a cooled homemade chocolate cake"
              referrerPolicy="no-referrer"
              className="w-full h-64 sm:h-80 object-cover object-center"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF] bg-[#FDF6FE] dark:bg-[#260E2E]">
              Always frost on a completely cooled sponge; a brief 15-minute chill after the crumb
              coat gives crisp bakery sides.
            </figcaption>
          </figure>

          <div className="space-y-6">
            {EGGLESS_CAKE_FROSTINGS.map((frost) => (
              <div
                key={frost.id}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE]/75 p-5 sm:p-6 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
                      {frost.name}
                    </h3>
                    <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                      <strong>Texture:</strong> {frost.texture} · <strong>Best for:</strong>{' '}
                      {frost.bestFor}
                    </p>
                  </div>
                  <span className="rounded-full bg-white border border-[#76127F]/15 px-3 py-1 text-xs font-mono-tabular font-bold text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                    {frost.prepTime}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-2">
                      Ingredients
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#241426] dark:text-[#FDF4FA]">
                      {frost.ingredients.map((ing) => (
                        <li key={`${frost.id}-${ing.item}`} className="flex gap-2">
                          <span className="font-mono-tabular font-bold text-[#76127F] dark:text-[#F9A8D4] shrink-0">
                            {ing.qty}
                          </span>
                          <span>{ing.item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-7">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-2">
                      Preparation Steps
                    </h4>
                    <ol className="space-y-2 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-decimal pl-5 leading-relaxed">
                      {frost.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <p className="mt-4 rounded-xl bg-white border border-[#EC278F]/20 px-3.5 py-2.5 text-xs text-[#4D075B] dark:bg-[#31123B] dark:border-[#EC278F]/35 dark:text-[#F9DDF2]">
                  <strong>Spreading &amp; decorating tip:</strong> {frost.decoratingTip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. NUTRITION & CALORIE CALCULATOR */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <EgglessCakeNutritionCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* 11. FREQUENTLY ASKED QUESTIONS */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
            Section 11
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Frequently Asked Questions
          </h2>

          {EGGLESS_CAKE_FAQS.length > 0 ? (
            <div className="space-y-3 mt-5">
              {EGGLESS_CAKE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] overflow-hidden dark:border-[#5E286D] dark:bg-[#260E2E]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#241426] dark:text-[#FDF4FA] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#EC278F] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed border-t border-[#76127F]/10 pt-3 dark:border-[#5E286D]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-[#76127F]/30 bg-[#FDF6FE] p-6 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
              <p className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1.5">
                FAQ Section Ready for Your Questions
              </p>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] max-w-xl mx-auto leading-relaxed">
                This accordion is ready to display verified, owner-supplied questions and answers
                whenever you would like to add them. Have a baking question right now? Reach out via
                the{' '}
                <Link
                  to="/contact"
                  className="font-bold text-[#EC278F] underline underline-offset-4 hover:text-[#76127F] dark:text-[#F9A8D4]"
                >
                  Contact page
                </Link>
                .
              </p>
            </div>
          )}
        </section>

        {/* Non-intrusive lower ad placement before related recipes */}
        <div className="no-print">
          <AdsterraBanner unit="320x50" placementKey={EGGLESS_CAKE_META.subcategorySlug} />
        </div>

        {/* 12. RELATED RECIPES */}
        <section id="related-recipes" className="scroll-mt-24 no-print">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-1">
                Section 12
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Related Recipes
              </h2>
            </div>
            <Link
              to="/recipes"
              className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
            >
              Browse All Recipes &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>

        {/* 13. PRINT & SHARE RECIPE */}
        <section
          id="print-share"
          className="scroll-mt-24 no-print rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-2">
            Section 13
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Print &amp; Share Recipe
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Print a clean, ad-free copy for your kitchen binder or send this eggless chocolate cake
            recipe directly to friends and family.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print Recipe
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-2 rounded-full bg-cc-purple-btn px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share
            </button>

            <a
              href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-3 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              WhatsApp Share
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-3 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA] cursor-pointer"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-3 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              Facebook Share
            </a>
          </div>

          {shareNote && (
            <p className="mt-3 text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4]" role="status">
              {shareNote}
            </p>
          )}
        </section>

        {/* 14. ABOUT THE AUTHOR */}
        <section
          id="author"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-6 sm:p-9 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-4">
            Section 14 · About the Author
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="shrink-0">
              <BrandLogo variant="social" />
            </div>

            <div className="space-y-3 min-w-0">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                  {EGGLESS_CAKE_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {EGGLESS_CAKE_META.authorRole}
                </p>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                  {EGGLESS_CAKE_META.authorEducation}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK as a welcoming kitchen resource bringing
                together clear home-cooking guides, thoughtful food writing, and practical everyday
                calculators designed for students, beginners, and home cooks worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={`mailto:${EGGLESS_CAKE_META.authorEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {EGGLESS_CAKE_META.authorEmail}
                </a>
                <Link
                  to="/about"
                  className="text-[#EC278F] hover:underline underline-offset-4 dark:text-[#F9A8D4]"
                >
                  Read More About CRAVE &amp; COOK &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
