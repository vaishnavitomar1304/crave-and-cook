import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  ChefHat,
  ChevronDown,
  Circle,
  Clock,
  Copy,
  Flame,
  HeartPulse,
  Lightbulb,
  ListChecks,
  Mail,
  Printer,
  Scale,
  Share2,
  Snowflake,
  Sparkles,
  Thermometer,
  Timer,
  Users,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {AdsterraBanner} from '../components/AdsterraBanner';
import {BrandLogo} from '../components/BrandLogo';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {
  GermanCakeGramsToCupsConverter,
  GermanCakeNutritionCalculator,
  GermanCakeServingCalculator,
} from '../components/GermanChocolateCakeCalculators';
import {RecipeCard} from '../components/RecipeCard';
import {SeoHead} from '../components/SeoHead';
import {
  calculateGermanCakeNutrition,
  type EquipmentItem,
  formatGermanScaledQuantity,
  GERMAN_CAKE_EQUIPMENT,
  GERMAN_CAKE_FAQS,
  GERMAN_CAKE_FROSTING_GUIDE,
  GERMAN_CAKE_IMAGES,
  GERMAN_CAKE_INGREDIENTS,
  GERMAN_CAKE_META,
  GERMAN_CAKE_PATH,
  GERMAN_CAKE_QUICK_JUMP,
  GERMAN_CAKE_STEPS,
  GERMAN_CAKE_STORAGE,
  GERMAN_CAKE_STORAGE_NOTE,
  GERMAN_CAKE_TIPS,
  GERMAN_RELATED_RECIPE_SLUGS,
  GERMAN_RELATED_RECIPES,
  type QuickJumpItem,
} from '../data/germanChocolateCakeArticle';
import {RECIPES} from '../data/recipes';
import {toAbsoluteImageUrl, toCanonicalUrl} from '../utils/siteConfig';

function QuickJumpIcon({iconKey}: {iconKey: QuickJumpItem['iconKey']}) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (iconKey) {
    case 'calculator':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'list':
      return <ListChecks className={cls} aria-hidden="true" />;
    case 'recipe':
      return <UtensilsCrossed className={cls} aria-hidden="true" />;
    case 'nutrition':
      return <HeartPulse className={cls} aria-hidden="true" />;
  }
}

function EquipmentIcon({iconKey}: {iconKey: EquipmentItem['iconKey']}) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'bowl':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'circle':
      return <Circle className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function GermanChocolateCakePage() {
  const [servings, setServings] = useState<number>(GERMAN_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const scaleFactor = servings / GERMAN_CAKE_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateGermanCakeNutrition(GERMAN_CAKE_META.baseServings).perServing,
    [],
  );

  const relatedCatalogRecipes = useMemo(() => {
    const bySlug = new Map(RECIPES.map((r) => [r.slug, r]));
    return GERMAN_RELATED_RECIPE_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r),
    );
  }, []);

  const canonicalUrl = toCanonicalUrl(GERMAN_CAKE_PATH);
  const heroAbsUrl = toAbsoluteImageUrl(GERMAN_CAKE_IMAGES.hero);
  const ingredientsAbsUrl = toAbsoluteImageUrl(GERMAN_CAKE_IMAGES.ingredients);
  const frostingAbsUrl = toAbsoluteImageUrl(GERMAN_CAKE_IMAGES.frostingCook);
  const assembleAbsUrl = toAbsoluteImageUrl(GERMAN_CAKE_IMAGES.assembleSlice);

  const recipeJsonLd = useMemo(() => {
    const images = [heroAbsUrl, ingredientsAbsUrl, frostingAbsUrl, assembleAbsUrl].filter(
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
            name: GERMAN_CAKE_META.categoryMainName,
            item: toCanonicalUrl('/recipes/category/cakes-baking'),
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: GERMAN_CAKE_META.subcategoryName,
            item: toCanonicalUrl('/recipes/category/cakes-baking/chocolate-cakes'),
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: GERMAN_CAKE_META.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: GERMAN_CAKE_META.title,
        headline: GERMAN_CAKE_META.seoTitle,
        description: GERMAN_CAKE_META.metaDescription,
        image: images,
        author: {
          '@type': 'Person',
          name: GERMAN_CAKE_META.authorName,
        },
        datePublished: GERMAN_CAKE_META.publishedAt,
        dateModified: GERMAN_CAKE_META.lastUpdated,
        prepTime: `PT${GERMAN_CAKE_META.prepMinutes}M`,
        cookTime: `PT${GERMAN_CAKE_META.cookMinutes}M`,
        totalTime: `PT${GERMAN_CAKE_META.totalMinutes}M`,
        recipeYield: `${GERMAN_CAKE_META.baseServings} servings`,
        recipeCategory: 'Dessert',
        recipeCuisine: 'American',
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        keywords: GERMAN_CAKE_META.keywords,
        recipeIngredient: GERMAN_CAKE_INGREDIENTS.map(
          (i) => `${i.amount} ${i.unit} ${i.name} (${i.altMeasure})`,
        ),
        recipeInstructions: GERMAN_CAKE_STEPS.map((step) => ({
          '@type': 'HowToStep',
          name: step.title,
          text: step.instruction,
          url: `${canonicalUrl}#step-${step.stepNumber}`,
          ...(step.image ? {image: toAbsoluteImageUrl(step.image)} : {}),
        })),
        nutrition: {
          '@type': 'NutritionInformation',
          servingSize: `1 slice (1/${GERMAN_CAKE_META.baseServings} of frosted 3-layer cake)`,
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
  }, [assembleAbsUrl, baseNutrition, canonicalUrl, frostingAbsUrl, heroAbsUrl, ingredientsAbsUrl]);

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
          title: GERMAN_CAKE_META.seoTitle,
          text: GERMAN_CAKE_META.shortSummary,
          url: shareUrl,
        });
      } catch {
        // User cancelled share sheet
      }
    } else {
      await handleCopyLink();
    }
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(
    `${GERMAN_CAKE_META.title} — soft chocolate layers with traditional coconut-pecan frosting on CRAVE & COOK:`,
  );

  const cakeIngredients = GERMAN_CAKE_INGREDIENTS.filter((i) => i.group === 'Chocolate Cake Layers');
  const frostingIngredients = GERMAN_CAKE_INGREDIENTS.filter(
    (i) => i.group === 'Traditional Coconut-Pecan Frosting',
  );
  const garnishIngredients = GERMAN_CAKE_INGREDIENTS.filter((i) => i.group === 'Optional Garnish');

  return (
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-w-0">
      <SeoHead
        title={GERMAN_CAKE_META.seoTitle}
        description={GERMAN_CAKE_META.metaDescription}
        canonicalPath={GERMAN_CAKE_PATH}
        ogType="article"
        schema={recipeJsonLd}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Categories', to: '/categories'},
            {label: GERMAN_CAKE_META.categoryMainName, to: '/recipes/category/cakes-baking'},
            {
              label: GERMAN_CAKE_META.subcategoryName,
              to: '/recipes/category/cakes-baking/chocolate-cakes',
            },
            {label: GERMAN_CAKE_META.title},
          ]}
        />
      </div>

      {/* HERO BANNER */}
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {GERMAN_CAKE_META.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white mb-3">
              {GERMAN_CAKE_META.title}
            </h1>

            <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-5 max-w-2xl">
              {GERMAN_CAKE_META.shortSummary}
            </p>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" /> Prep
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {GERMAN_CAKE_META.prepMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Flame className="h-3 w-3" aria-hidden="true" /> Bake
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {GERMAN_CAKE_META.cookMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Timer className="h-3 w-3" aria-hidden="true" /> Total
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {GERMAN_CAKE_META.totalMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Users className="h-3 w-3" aria-hidden="true" /> Yield
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {servings} {servings === 1 ? 'slice' : 'slices'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#F9DDF2]/95">
              <span>
                By <strong className="text-white">{GERMAN_CAKE_META.authorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Updated: {GERMAN_CAKE_META.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                {GERMAN_CAKE_META.ovenTempCelsius}°C / {GERMAN_CAKE_META.ovenTempFahrenheit}°F
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[320px]">
            <img
              src={GERMAN_CAKE_IMAGES.hero}
              alt="Three-layer homemade German Chocolate Cake topped and filled with golden toasted coconut-pecan frosting"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* COMPACT QUICK JUMP NAVIGATION — EXACTLY 5 OPTIONS */}
      <nav
        aria-label="Quick jump navigation"
        className="no-print mb-6 flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
      >
        {GERMAN_CAKE_QUICK_JUMP.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#EC278F]/25 bg-white/95 px-4 py-2 text-xs font-bold text-[#4D075B] shadow-sm transition-all hover:border-[#EC278F] hover:bg-cc-cta hover:text-white dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA] dark:hover:bg-[#EC278F] whitespace-nowrap"
          >
            <QuickJumpIcon iconKey={item.iconKey} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* BRIEF ORIGIN ACCURACY NOTE */}
      <aside className="mb-8 rounded-2xl border border-[#76127F]/14 bg-white/95 px-5 py-4 shadow-sm flex items-start gap-3 dark:border-[#5E286D] dark:bg-[#31123B]">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F9DDF2] text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4] mt-0.5">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
          <strong className="text-[#4D075B] dark:text-[#F9A8D4]">About the name:</strong>{' '}
          {GERMAN_CAKE_META.originNote}
        </p>
      </aside>

      <div className="space-y-10 sm:space-y-12">
        {/* SERVING CALCULATOR (1–20 people, selected qty only) */}
        <section id="serving-calculator" className="scroll-mt-24 no-print">
          <GermanCakeServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24 no-print">
          <GermanCakeGramsToCupsConverter />
        </section>

        {/* INGREDIENTS WITH IMAGE */}
        <section
          id="ingredients"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Ingredients
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              For <strong>{servings}</strong> {servings === 1 ? 'person' : 'people'} (pan:{' '}
              {GERMAN_CAKE_META.panSize}).
            </p>
          </div>

          <figure className="mb-6 overflow-hidden rounded-2xl border border-[#76127F]/12 dark:border-[#5E286D]">
            <img
              src={GERMAN_CAKE_IMAGES.ingredients}
              alt="Chopped sweet baking chocolate, flour, sugar, butter, eggs, buttermilk, shredded coconut, pecans, and evaporated milk laid out cleanly"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] max-h-[420px] object-cover object-center"
            />
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {title: 'A. Chocolate Cake Layers', items: cakeIngredients},
              {title: 'B. Traditional Coconut-Pecan Frosting', items: frostingIngredients},
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE]/70 p-5 dark:border-[#5E286D] dark:bg-[#260E2E]/70"
              >
                <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((ing) => {
                    const checked = Boolean(checkedIds[ing.id]);
                    const scaledAmt = formatGermanScaledQuantity(ing.amount * scaleFactor);
                    return (
                      <li key={ing.id}>
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIngredientCheck(ing.id)}
                            className="h-4 w-4 rounded accent-[#EC278F] shrink-0"
                          />
                          <span
                            className={`text-sm leading-snug ${
                              checked
                                ? 'line-through text-[#795D7B] dark:text-[#D9BEDF]/70'
                                : 'text-[#241426] dark:text-[#FDF4FA]'
                            }`}
                          >
                            <span className="font-mono-tabular font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
                              {scaledAmt} {ing.unit}
                            </span>{' '}
                            {ing.name}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {garnishIngredients.length > 0 && (
            <div className="mt-4 rounded-2xl border border-dashed border-[#76127F]/25 bg-[#FDF6FE]/45 px-5 py-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]/45">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5">
                C. Optional Decoration
              </h3>
              <ul className="text-sm text-[#241426] dark:text-[#FDF4FA]">
                {garnishIngredients.map((ing) => (
                  <li key={ing.id}>
                    <span className="font-mono-tabular font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
                      {formatGermanScaledQuantity(ing.amount * scaleFactor)} {ing.unit}
                    </span>{' '}
                    {ing.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* ESSENTIAL KITCHEN EQUIPMENT */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-4">
            Essential Kitchen Equipment
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GERMAN_CAKE_EQUIPMENT.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-sm">
                  <EquipmentIcon iconKey={item.iconKey} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-extrabold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5 leading-snug">
                    Alt: {item.alternative}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STEP-BY-STEP INSTRUCTIONS */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step German Chocolate Cake Recipe
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Bake at{' '}
              <strong>
                {GERMAN_CAKE_META.ovenTempCelsius}°C ({GERMAN_CAKE_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              for 28–32 minutes across {GERMAN_CAKE_META.panSize}.
            </p>
          </div>

          <ol className="space-y-5">
            {GERMAN_CAKE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="scroll-mt-24 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE]/65 overflow-hidden dark:border-[#5E286D] dark:bg-[#260E2E]/70"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                  {step.image && (
                    <div className="md:col-span-5">
                      <img
                        src={step.image}
                        alt={step.imageAlt || step.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full aspect-[4/3] object-cover object-center"
                      />
                    </div>
                  )}

                  <div
                    className={`${
                      step.image ? 'md:col-span-7' : 'md:col-span-12'
                    } p-5 sm:p-6 flex flex-col justify-center`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cc-cta font-mono-tabular text-sm font-extrabold text-white shadow-sm">
                          {step.stepNumber}
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4]">
                            {step.stage}
                          </p>
                          <h3 className="font-display text-lg font-extrabold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#76127F]/15 px-2.5 py-1 text-[11px] font-mono-tabular font-bold text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {step.timeHint}
                      </span>
                    </div>

                    <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed mb-3">
                      {step.instruction}
                    </p>

                    <p className="rounded-xl bg-white/90 border border-[#EC278F]/20 px-3 py-2 text-xs text-[#4D075B] dark:bg-[#31123B] dark:border-[#EC278F]/35 dark:text-[#F9DDF2]">
                      <strong>Visual cue:</strong> {step.visualCue}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Non-intrusive mid-article Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="300x250" placementKey={GERMAN_CAKE_META.subcategorySlug} />
        </div>

        {/* IMPORTANT BAKING TIPS */}
        <section
          id="baking-tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F9DDF2] text-[#EC278F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Important Baking Tips
            </h2>
          </div>

          <ul className="space-y-2.5 text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 list-disc pl-5 leading-relaxed">
            {GERMAN_CAKE_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        {/* FOOD-SAFE STORAGE */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F9DDF2] text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
              <Snowflake className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              How to Store German Chocolate Cake
            </h2>
          </div>

          <ul className="space-y-3 mb-4">
            {GERMAN_CAKE_STORAGE.map((point) => (
              <li
                key={point.label}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-0.5">
                  <strong className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
                    {point.label}
                  </strong>
                  <span className="text-xs font-semibold text-[#EC278F] dark:text-[#F9A8D4]">
                    {point.timing}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-snug">
                  {point.detail}
                </p>
              </li>
            ))}
          </ul>

          <p className="flex items-start gap-2 rounded-xl border border-[#EC278F]/25 bg-[#F9DDF2]/35 px-4 py-3 text-xs text-[#4D075B] dark:border-[#EC278F]/35 dark:bg-[#3A1544]/55 dark:text-[#F9DDF2] leading-relaxed">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#EC278F] mt-0.5" aria-hidden="true" />
            <span>{GERMAN_CAKE_STORAGE_NOTE}</span>
          </p>
        </section>

        {/* TRADITIONAL COCONUT-PECAN FROSTING & DECORATION */}
        <section
          id="frosting"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            {GERMAN_CAKE_FROSTING_GUIDE.mainTitle}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6 leading-relaxed">
            {GERMAN_CAKE_FROSTING_GUIDE.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E]">
              <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3">
                Cooking &amp; Consistency Guide
              </h3>
              <ul className="space-y-2 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-disc pl-5 leading-relaxed">
                {GERMAN_CAKE_FROSTING_GUIDE.consistencyGuide.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E]">
              <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3">
                Spreading &amp; Decorating Steps
              </h3>
              <ol className="space-y-2 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-decimal pl-5 leading-relaxed">
                {GERMAN_CAKE_FROSTING_GUIDE.decorationSteps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-[#76127F]/25 bg-[#FDF6FE]/50 p-4 dark:border-[#5E286D] dark:bg-[#260E2E]/50">
            <h3 className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-1">
              {GERMAN_CAKE_FROSTING_GUIDE.optionalAlternative.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
              {GERMAN_CAKE_FROSTING_GUIDE.optionalAlternative.description}
            </p>
          </div>
        </section>

        {/* NUTRITION & CALORIE CALCULATOR (1–20 people, per serving + batch total) */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <GermanCakeNutritionCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* EXACTLY 5 FAQs */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {GERMAN_CAKE_FAQS.map((faq, idx) => {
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
        </section>

        {/* Non-intrusive lower Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="320x50" placementKey={GERMAN_CAKE_META.subcategorySlug} />
        </div>

        {/* RELATED RECIPES */}
        <section id="related-recipes" className="scroll-mt-24 no-print">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Related Recipes
            </h2>
            <Link
              to="/recipes"
              className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
            >
              Browse All Recipes &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GERMAN_RELATED_RECIPES.map((featured) => (
              <article
                key={featured.to}
                className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/35"
              >
                <Link to={featured.to} className="block overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col min-w-0">
                  <p className="text-xs font-medium text-[#76127F] dark:text-[#F9A8D4] mb-1.5">
                    {featured.badge}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug mb-2">
                    <Link
                      to={featured.to}
                      className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors"
                    >
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2 mb-4 flex-1 leading-relaxed">
                    {featured.summary}
                  </p>
                  <div className="pt-3 border-t border-[#76127F]/10 dark:border-[#5E286D] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF]">
                      <Clock className="w-3.5 h-3.5 text-[#EC278F]" aria-hidden="true" />
                      {featured.prepMinutes + featured.cookMinutes}m
                    </span>
                    <Link
                      to={featured.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F] dark:text-[#F9A8D4] hover:text-[#76127F] whitespace-nowrap"
                    >
                      View Recipe
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {relatedCatalogRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>

        {/* PRINT & SHARE */}
        <section
          id="print-share"
          className="scroll-mt-24 no-print rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Print &amp; Share
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Print a clean kitchen copy or share this homemade German Chocolate Cake recipe with
            friends and family.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print Recipe
            </button>

            <a
              href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              WhatsApp Share
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA] cursor-pointer"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>

            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-2 rounded-full bg-cc-purple-btn px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share Recipe
            </button>

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              Facebook
            </a>
          </div>

          {shareNote && (
            <p className="mt-3 text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4]" role="status">
              {shareNote}
            </p>
          )}
        </section>

        {/* ABOUT THE AUTHOR */}
        <section
          id="author"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-4">
            About the Author
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="shrink-0">
              <BrandLogo variant="social" />
            </div>

            <div className="space-y-2.5 min-w-0">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                  {GERMAN_CAKE_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {GERMAN_CAKE_META.authorRole}
                </p>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                  {GERMAN_CAKE_META.authorEducation}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK to share approachable home recipes,
                clear cooking guidance, and practical kitchen tools designed for students,
                beginners, and home cooks worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={`mailto:${GERMAN_CAKE_META.authorEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {GERMAN_CAKE_META.authorEmail}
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
