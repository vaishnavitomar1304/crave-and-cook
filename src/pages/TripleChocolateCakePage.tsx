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
import {RecipeCard} from '../components/RecipeCard';
import {SeoHead} from '../components/SeoHead';
import {
  TripleCakeGramsToCupsConverter,
  TripleCakeNutritionCalculator,
  TripleCakeServingCalculator,
} from '../components/TripleChocolateCakeCalculators';
import {RECIPES} from '../data/recipes';
import {
  calculateTripleCakeNutrition,
  type EquipmentItem,
  formatTripleScaledQuantity,
  type QuickJumpItem,
  TRIPLE_CAKE_EQUIPMENT,
  TRIPLE_CAKE_FAQS,
  TRIPLE_CAKE_FROSTING_GUIDE,
  TRIPLE_CAKE_IMAGES,
  TRIPLE_CAKE_INGREDIENTS,
  TRIPLE_CAKE_META,
  TRIPLE_CAKE_PATH,
  TRIPLE_CAKE_QUICK_JUMP,
  TRIPLE_CAKE_STEPS,
  TRIPLE_CAKE_STORAGE,
  TRIPLE_CAKE_STORAGE_NOTE,
  TRIPLE_CAKE_TIPS,
  TRIPLE_RELATED_RECIPE_SLUGS,
  TRIPLE_RELATED_RECIPES,
  type TripleIngredientGroup,
} from '../data/tripleChocolateCakeArticle';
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

export function TripleChocolateCakePage() {
  const [servings, setServings] = useState<number>(TRIPLE_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const scaleFactor = servings / TRIPLE_CAKE_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateTripleCakeNutrition(TRIPLE_CAKE_META.baseServings).perServing,
    [],
  );

  const relatedCatalogRecipes = useMemo(() => {
    const bySlug = new Map(RECIPES.map((r) => [r.slug, r]));
    return TRIPLE_RELATED_RECIPE_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r),
    );
  }, []);

  const canonicalUrl = toCanonicalUrl(TRIPLE_CAKE_PATH);
  const heroAbsUrl = toAbsoluteImageUrl(TRIPLE_CAKE_IMAGES.hero);
  const ingredientsAbsUrl = toAbsoluteImageUrl(TRIPLE_CAKE_IMAGES.ingredients);
  const frostingAbsUrl = toAbsoluteImageUrl(TRIPLE_CAKE_IMAGES.milkFrosting);
  const ganacheAbsUrl = toAbsoluteImageUrl(TRIPLE_CAKE_IMAGES.whiteGanachePour);

  const recipeJsonLd = useMemo(() => {
    const images = [heroAbsUrl, ingredientsAbsUrl, frostingAbsUrl, ganacheAbsUrl].filter(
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
            name: TRIPLE_CAKE_META.categoryMainName,
            item: toCanonicalUrl('/recipes/category/cakes-baking'),
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: TRIPLE_CAKE_META.subcategoryName,
            item: toCanonicalUrl('/recipes/category/cakes-baking/chocolate-cakes'),
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: TRIPLE_CAKE_META.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: TRIPLE_CAKE_META.title,
        headline: TRIPLE_CAKE_META.seoTitle,
        description: TRIPLE_CAKE_META.metaDescription,
        image: images,
        author: {
          '@type': 'Person',
          name: TRIPLE_CAKE_META.authorName,
        },
        datePublished: TRIPLE_CAKE_META.publishedAt,
        dateModified: TRIPLE_CAKE_META.lastUpdated,
        prepTime: `PT${TRIPLE_CAKE_META.prepMinutes}M`,
        cookTime: `PT${TRIPLE_CAKE_META.cookMinutes}M`,
        totalTime: `PT${TRIPLE_CAKE_META.totalMinutes}M`,
        recipeYield: `${TRIPLE_CAKE_META.baseServings} servings`,
        recipeCategory: 'Dessert',
        recipeCuisine: 'International',
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        keywords: TRIPLE_CAKE_META.keywords,
        recipeIngredient: TRIPLE_CAKE_INGREDIENTS.map(
          (i) => `${i.amount} ${i.unit} ${i.name} (${i.altMeasure})`,
        ),
        recipeInstructions: TRIPLE_CAKE_STEPS.map((step) => ({
          '@type': 'HowToStep',
          name: step.title,
          text: step.instruction,
          url: `${canonicalUrl}#step-${step.stepNumber}`,
          ...(step.image ? {image: toAbsoluteImageUrl(step.image)} : {}),
        })),
        nutrition: {
          '@type': 'NutritionInformation',
          servingSize: `1 slice (1/${TRIPLE_CAKE_META.baseServings} of frosted & ganached 3-layer cake)`,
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
  }, [baseNutrition, canonicalUrl, frostingAbsUrl, ganacheAbsUrl, heroAbsUrl, ingredientsAbsUrl]);

  const toggleIngredientCheck = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const ingredientGroupKeys: TripleIngredientGroup[] = [
    'Dark Chocolate Cake Layers',
    'Creamy Milk Chocolate Frosting',
    'Glossy White Chocolate Ganache',
    'Optional Triple Chocolate Garnish',
  ];

  const handleCopyIngredients = async () => {
    const lines = [
      `${TRIPLE_CAKE_META.title} — Ingredients for ${servings} ${servings === 1 ? 'serving' : 'servings'}`,
      '',
    ];
    for (const g of ingredientGroupKeys) {
      lines.push(g.toUpperCase());
      for (const item of TRIPLE_CAKE_INGREDIENTS.filter((i) => i.group === g)) {
        const amt = formatTripleScaledQuantity(item.amount * scaleFactor);
        const unit =
          item.unit === 'eggs' ? (Number(amt) === 1 ? 'egg' : 'eggs') : item.unit;
        lines.push(`- ${amt} ${unit} ${item.name}`);
      }
      lines.push('');
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      setCopiedIngredients(true);
      window.setTimeout(() => setCopiedIngredients(false), 2400);
    } catch {
      setShareNote('Unable to copy automatically. Select and copy the ingredient lines.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : canonicalUrl;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setShareNote('Recipe link copied to your clipboard.');
      window.setTimeout(() => {
        setCopiedLink(false);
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
          title: TRIPLE_CAKE_META.seoTitle,
          text: TRIPLE_CAKE_META.shortSummary,
          url: shareUrl,
        });
      } catch {
        // User dismissed share sheet
      }
    } else {
      await handleCopyLink();
    }
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(
    `${TRIPLE_CAKE_META.title} — dark chocolate cake, creamy milk chocolate frosting, and glossy white chocolate ganache on CRAVE & COOK:`,
  );

  return (
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-w-0">
      <SeoHead
        title={TRIPLE_CAKE_META.seoTitle}
        description={TRIPLE_CAKE_META.metaDescription}
        canonicalPath={TRIPLE_CAKE_PATH}
        ogType="article"
        schema={recipeJsonLd}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Categories', to: '/categories'},
            {label: TRIPLE_CAKE_META.categoryMainName, to: '/recipes/category/cakes-baking'},
            {
              label: TRIPLE_CAKE_META.subcategoryName,
              to: '/recipes/category/cakes-baking/chocolate-cakes',
            },
            {label: TRIPLE_CAKE_META.title},
          ]}
        />
      </div>

      {/* HERO BANNER */}
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {TRIPLE_CAKE_META.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white mb-3">
              {TRIPLE_CAKE_META.title}
            </h1>

            <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-5 max-w-2xl">
              {TRIPLE_CAKE_META.shortSummary}
            </p>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" /> Prep
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {TRIPLE_CAKE_META.prepMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Flame className="h-3 w-3" aria-hidden="true" /> Bake
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {TRIPLE_CAKE_META.cookMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Timer className="h-3 w-3" aria-hidden="true" /> Total
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {TRIPLE_CAKE_META.totalMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Users className="h-3 w-3" aria-hidden="true" /> Serves
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {servings} ({TRIPLE_CAKE_META.minServings}–{TRIPLE_CAKE_META.maxServings})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F9DDF2]/95">
              <span>
                By <strong className="text-white">{TRIPLE_CAKE_META.authorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Updated {TRIPLE_CAKE_META.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1">
                <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                {TRIPLE_CAKE_META.ovenTempCelsius}°C / {TRIPLE_CAKE_META.ovenTempFahrenheit}°F
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[390px]">
            <img
              src={TRIPLE_CAKE_IMAGES.hero}
              alt="Three-layer Triple Chocolate Cake showing moist dark chocolate sponge, creamy milk chocolate frosting, glossy white chocolate ganache drip, and triple chocolate curls"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* COMPACT QUICK JUMP BAR (EXACTLY 5 OPTIONS) */}
      <nav
        aria-label="Quick Jump Navigation"
        className="no-print mb-6 rounded-2xl border border-[#76127F]/14 bg-white/95 p-2.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          {TRIPLE_CAKE_QUICK_JUMP.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] transition-all hover:border-[#EC278F] hover:bg-cc-cta hover:text-white dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA] dark:hover:bg-[#EC278F]"
            >
              <QuickJumpIcon iconKey={item.iconKey} />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* ABOUT THIS RECIPE */}
      <section className="mb-6 rounded-[24px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-6 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <p className="text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed flex items-start gap-2.5">
          <BookOpen
            className="h-5 w-5 shrink-0 text-[#EC278F] dark:text-[#F9A8D4] mt-0.5"
            aria-hidden="true"
          />
          <span>
            <strong>About This Recipe:</strong> Rather than relying on chocolate decorations alone,
            this three-layer cake ({TRIPLE_CAKE_META.panSize}) builds flavour with{' '}
            <strong>real dark chocolate</strong> melted into the sponge batter,{' '}
            <strong>creamy milk chocolate</strong> whipped into the filling and outer coat, and{' '}
            <strong>real cocoa-butter white chocolate</strong> poured as a glossy ivory drip crown.
          </span>
        </p>
      </section>

      <div className="space-y-8">
        {/* SERVING CALCULATOR (1–20 people) */}
        <section id="serving-calculator" className="scroll-mt-24">
          <TripleCakeServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <TripleCakeGramsToCupsConverter />
        </section>

        {/* INGREDIENTS (Checkable + Copy Ingredients) */}
        <section
          id="ingredients"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Ingredients
              </h2>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                Showing exact amounts for{' '}
                <strong>
                  {servings} {servings === 1 ? 'person' : 'people'}
                </strong>{' '}
                ({TRIPLE_CAKE_META.panSize} for the default {TRIPLE_CAKE_META.baseServings}-slice
                cake). Tap items to check them off as you bake.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyIngredients}
              className="no-print inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] transition hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4] cursor-pointer"
            >
              {copiedIngredients ? (
                <Check className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copiedIngredients ? 'Ingredients Copied' : 'Copy Ingredients'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ingredientGroupKeys.map((groupKey) => {
              const items = TRIPLE_CAKE_INGREDIENTS.filter((i) => i.group === groupKey);
              return (
                <div key={groupKey}>
                  <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3 pb-1.5 border-b border-[#76127F]/12 dark:border-[#5E286D]">
                    {groupKey}
                  </h3>
                  <ul className="space-y-2">
                    {items.map((item) => {
                      const checked = Boolean(checkedIds[item.id]);
                      const scaledAmt = formatTripleScaledQuantity(item.amount * scaleFactor);
                      const unit =
                        item.unit === 'eggs'
                          ? Number(scaledAmt) === 1
                            ? 'egg'
                            : 'eggs'
                          : item.unit;
                      return (
                        <li key={item.id}>
                          <label
                            className={`flex items-start gap-3 rounded-xl px-3 py-2 cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#F9DDF2]/35 line-through text-[#795D7B] dark:bg-[#260E2E]/60 dark:text-[#D9BEDF]/70'
                                : 'hover:bg-[#FDF6FE] dark:hover:bg-[#260E2E]/60 text-[#241426] dark:text-[#FDF4FA]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleIngredientCheck(item.id)}
                              className="mt-1 h-4 w-4 rounded accent-[#EC278F] shrink-0"
                            />
                            <span className="text-sm leading-snug">
                              <strong className="font-mono-tabular text-[#76127F] dark:text-[#F9A8D4]">
                                {scaledAmt} {unit}
                              </strong>{' '}
                              {item.name}
                              {servings === TRIPLE_CAKE_META.baseServings && (
                                <span className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                                  {' '}
                                  ({item.altMeasure})
                                </span>
                              )}
                              {item.notes && (
                                <span className="block text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                                  {item.notes}
                                </span>
                              )}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* ESSENTIAL KITCHEN EQUIPMENT */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Essential Kitchen Equipment
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TRIPLE_CAKE_EQUIPMENT.map((eq) => (
              <div
                key={eq.name}
                className="flex items-start gap-3.5 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#EC278F] shadow-sm border border-[#76127F]/12 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                  <EquipmentIcon iconKey={eq.iconKey} />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#241426] dark:text-[#FDF4FA]">
                    {eq.name}
                  </h3>
                  <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-1 leading-relaxed">
                    {eq.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STEP-BY-STEP INSTRUCTIONS (Side-by-side desktop; heading-photo-instructions mobile) */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Triple Chocolate Cake Recipe
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature: <strong>{TRIPLE_CAKE_META.ovenTempCelsius}°C ({TRIPLE_CAKE_META.ovenTempFahrenheit}°F)</strong> · Bake time:{' '}
              <strong>26–30 minutes</strong> across {TRIPLE_CAKE_META.panSize}.
            </p>
          </div>

          <ol className="space-y-6">
            {TRIPLE_CAKE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <div
                  className={
                    step.image ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' : 'block'
                  }
                >
                  <div className={step.image ? 'lg:col-span-7 flex flex-col min-w-0' : 'min-w-0'}>
                    <div className="flex items-start gap-3.5 mb-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cc-cta font-mono-tabular text-base font-extrabold text-white shadow-sm">
                        {step.stepNumber}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                            {step.stageLabel}
                          </span>
                          {step.durationHint && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-mono-tabular font-semibold text-[#76127F] border border-[#76127F]/15 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {step.durationHint}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {step.image && (
                      <figure className="lg:hidden mb-3.5 overflow-hidden rounded-2xl border border-[#76127F]/12 bg-white dark:border-[#5E286D] dark:bg-[#31123B]">
                        <img
                          src={step.image}
                          alt={step.imageAlt || step.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full aspect-[4/3] object-cover object-center"
                        />
                        {step.imageCaption && (
                          <figcaption className="px-3.5 py-2 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                            {step.imageCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    <p className="lg:pl-[54px] text-sm sm:text-[15px] text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                      {step.instruction}
                    </p>

                    {step.tip && (
                      <p className="lg:ml-[54px] mt-3 rounded-xl bg-white/90 border border-[#76127F]/12 px-3.5 py-2.5 text-xs sm:text-sm text-[#4D075B] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9DDF2] leading-relaxed">
                        <strong>Tip:</strong> {step.tip}
                      </p>
                    )}
                  </div>

                  {step.image && (
                    <figure className="hidden lg:block lg:col-span-5 overflow-hidden rounded-2xl border border-[#76127F]/12 bg-white shadow-sm dark:border-[#5E286D] dark:bg-[#31123B]">
                      <img
                        src={step.image}
                        alt={step.imageAlt || step.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[4/3] object-cover object-center"
                      />
                      {step.imageCaption && (
                        <figcaption className="px-3.5 py-2 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-snug">
                          {step.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Non-intrusive mid-article Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="300x250" placementKey={TRIPLE_CAKE_META.subcategorySlug} />
        </div>

        {/* FROSTING & DECORATION FOR TRIPLE CHOCOLATE CAKE */}
        <section
          id="frosting-decoration"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            {TRIPLE_CAKE_FROSTING_GUIDE.mainTitle}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6 leading-relaxed">
            {TRIPLE_CAKE_FROSTING_GUIDE.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {TRIPLE_CAKE_FROSTING_GUIDE.elements.map((el) => (
              <div
                key={el.title}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3">
                  {el.title}
                </h3>
                <ul className="space-y-2 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-disc pl-5 leading-relaxed">
                  {el.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-dashed border-[#76127F]/25 bg-[#FDF6FE]/50 p-4 dark:border-[#5E286D] dark:bg-[#260E2E]/50">
            <h3 className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-2">
              Finishing &amp; Decoration Ideas
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] list-disc pl-5 leading-relaxed">
              {TRIPLE_CAKE_FROSTING_GUIDE.decorationIdeas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* IMPORTANT TIPS */}
        <section
          id="tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Lightbulb className="h-6 w-6 text-[#EC278F] dark:text-[#F9A8D4]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Important Tips
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRIPLE_CAKE_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-1">
                  {tip.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW TO STORE THIS RECIPE */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Snowflake className="h-6 w-6 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              How to Store This Recipe
            </h2>
          </div>

          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#EC278F]/25 bg-[#F9DDF2]/35 px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
            <p>{TRIPLE_CAKE_STORAGE_NOTE}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRIPLE_CAKE_STORAGE.map((item) => (
              <div
                key={item.method}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                  {item.method}
                </p>
                <p className="font-display text-base font-extrabold text-[#241426] dark:text-[#FDF4FA] mt-1">
                  {item.duration}
                </p>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* NUTRITION & CALORIE CALCULATOR (1–20 people) */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <TripleCakeNutritionCalculator servings={servings} onServingsChange={setServings} />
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
            {TRIPLE_CAKE_FAQS.map((faq, idx) => {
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
          <AdsterraBanner unit="320x50" placementKey={TRIPLE_CAKE_META.subcategorySlug} />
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
            {TRIPLE_RELATED_RECIPES.map((featured) => (
              <article
                key={featured.to}
                className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/35"
              >
                <Link to={featured.to} className="block overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    loading="lazy"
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
            Print a clean kitchen copy or share this Triple Chocolate Cake recipe with friends and
            family.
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
              {copiedLink ? (
                <Check className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copiedLink ? 'Link Copied' : 'Copy Link'}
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
                  {TRIPLE_CAKE_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {TRIPLE_CAKE_META.authorRole}
                </p>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                  {TRIPLE_CAKE_META.authorEducation}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK to share approachable home recipes,
                clear cooking guidance, and practical kitchen tools designed for students,
                beginners, and home cooks worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={`mailto:${TRIPLE_CAKE_META.authorEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {TRIPLE_CAKE_META.authorEmail}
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
