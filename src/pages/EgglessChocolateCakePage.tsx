import {
  AlertCircle,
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
  EGGLESS_CAKE_QUICK_JUMP,
  EGGLESS_CAKE_STEPS,
  EGGLESS_CAKE_STORAGE,
  EGGLESS_CAKE_STORAGE_NOTE,
  EGGLESS_CAKE_TIPS,
  type EquipmentItem,
  formatScaledQuantity,
  type QuickJumpItem,
  RELATED_RECIPE_SLUGS,
} from '../data/egglessChocolateCakeArticle';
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

export function EgglessChocolateCakePage() {
  const [servings, setServings] = useState<number>(EGGLESS_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const scaleFactor = servings / EGGLESS_CAKE_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateEgglessCakeNutrition(EGGLESS_CAKE_META.baseServings).perServing,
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
  const buttercreamAbsUrl = toAbsoluteImageUrl(EGGLESS_CAKE_IMAGES.frostingButtercream);
  const ganacheAbsUrl = toAbsoluteImageUrl(EGGLESS_CAKE_IMAGES.frostingGanache);

  const recipeJsonLd = useMemo(() => {
    const images = [heroAbsUrl, ingredientsAbsUrl, buttercreamAbsUrl, ganacheAbsUrl].filter(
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
          image: toAbsoluteImageUrl(step.image),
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
  }, [baseNutrition, buttercreamAbsUrl, canonicalUrl, ganacheAbsUrl, heroAbsUrl, ingredientsAbsUrl]);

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
        // User cancelled share sheet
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
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-w-0">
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
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {EGGLESS_CAKE_META.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white mb-3">
              {EGGLESS_CAKE_META.title}
            </h1>

            <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-5 max-w-2xl">
              {EGGLESS_CAKE_META.shortSummary}
            </p>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" /> Prep
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {EGGLESS_CAKE_META.prepMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Flame className="h-3 w-3" aria-hidden="true" /> Bake
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {EGGLESS_CAKE_META.cookMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Timer className="h-3 w-3" aria-hidden="true" /> Total
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {EGGLESS_CAKE_META.totalMinutes} min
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
                By <strong className="text-white">{EGGLESS_CAKE_META.authorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Updated: {EGGLESS_CAKE_META.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                {EGGLESS_CAKE_META.ovenTempCelsius}°C / {EGGLESS_CAKE_META.ovenTempFahrenheit}°F
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[320px]">
            <img
              src={EGGLESS_CAKE_IMAGES.hero}
              alt="Easy Homemade Eggless Chocolate Cake frosted richly and sliced on a cake stand"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* COMPACT QUICK JUMP NAVIGATION — EXACTLY 5 OPTIONS */}
      <nav
        aria-label="Quick jump navigation"
        className="no-print mb-8 flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
      >
        {EGGLESS_CAKE_QUICK_JUMP.map((item) => (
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

      <div className="space-y-10 sm:space-y-12">
        {/* SERVING CALCULATOR (1–20 people, selected qty only) */}
        <section id="serving-calculator" className="scroll-mt-24 no-print">
          <EgglessCakeServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24 no-print">
          <EgglessCakeGramsToCupsConverter />
        </section>

        {/* INGREDIENTS WITH IMAGE */}
        <section
          id="ingredients"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Ingredients
              </h2>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                For <strong>{servings}</strong> {servings === 1 ? 'person' : 'people'} (pan:{' '}
                {EGGLESS_CAKE_META.panSize}).
              </p>
            </div>
          </div>

          <figure className="mb-6 overflow-hidden rounded-2xl border border-[#76127F]/12 dark:border-[#5E286D]">
            <img
              src={EGGLESS_CAKE_IMAGES.ingredients}
              alt="All-purpose flour, Dutch cocoa powder, sugars, yogurt, oil, milk, vanilla, and leaveners arranged neatly for eggless chocolate cake"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] max-h-[420px] object-cover object-center"
            />
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {title: 'Dry Ingredients', items: dryIngredients},
              {title: 'Wet Ingredients', items: wetIngredients},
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
                    const scaledAmt = formatScaledQuantity(ing.amount * scaleFactor);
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
        </section>

        {/* KITCHEN EQUIPMENT — ESSENTIAL ITEMS ONLY */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-4">
            Essential Kitchen Equipment
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {EGGLESS_CAKE_EQUIPMENT.map((item) => (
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

        {/* COMPLETE STEP-BY-STEP RECIPE WITH UNIQUE IMAGES */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Chocolate Cake Recipe
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Bake at{' '}
              <strong>
                {EGGLESS_CAKE_META.ovenTempCelsius}°C ({EGGLESS_CAKE_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              for 32–38 minutes. Every step includes its own visual guide.
            </p>
          </div>

          <ol className="space-y-6">
            {EGGLESS_CAKE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="scroll-mt-24 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE]/65 overflow-hidden dark:border-[#5E286D] dark:bg-[#260E2E]/70"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                  <div className="md:col-span-5">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full aspect-[4/3] object-cover object-center"
                    />
                  </div>

                  <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cc-cta font-mono-tabular text-sm font-extrabold text-white shadow-sm">
                          {step.stepNumber}
                        </span>
                        <h3 className="font-display text-lg font-extrabold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                          {step.title}
                        </h3>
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
          <AdsterraBanner unit="300x250" placementKey={EGGLESS_CAKE_META.subcategorySlug} />
        </div>

        {/* IMPORTANT BAKING TIPS — SHORT & CONCISE */}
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
            {EGGLESS_CAKE_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        {/* HOW TO STORE CHOCOLATE CAKE — COMPACT & POINT-WISE */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F9DDF2] text-[#76127F] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
              <Snowflake className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              How to Store Chocolate Cake
            </h2>
          </div>

          <ul className="space-y-3 mb-4">
            {EGGLESS_CAKE_STORAGE.map((point) => (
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
            <span>{EGGLESS_CAKE_STORAGE_NOTE}</span>
          </p>
        </section>

        {/* CHOCOLATE CAKE FROSTING — IMMEDIATELY AFTER STORAGE */}
        <section
          id="frosting"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-1">
            Chocolate Cake Frosting
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
            Two classic finishes to spread or pour once the cake has cooled completely.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EGGLESS_CAKE_FROSTINGS.map((frost) => (
              <div
                key={frost.id}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE]/75 overflow-hidden flex flex-col dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <img
                  src={frost.image}
                  alt={frost.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover object-center"
                />

                <div className="p-5 flex-1 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
                      {frost.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-white border border-[#76127F]/15 px-2.5 py-1 text-[11px] font-mono-tabular font-bold text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                      {frost.prepTime}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1.5">
                      Ingredients
                    </h4>
                    <ul className="space-y-1 text-xs sm:text-sm text-[#241426] dark:text-[#FDF4FA]">
                      {frost.ingredients.map((ing) => (
                        <li key={`${frost.id}-${ing.item}`}>
                          <span className="font-mono-tabular font-bold text-[#76127F] dark:text-[#F9A8D4]">
                            {ing.qty}
                          </span>{' '}
                          {ing.item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1.5">
                      Instructions
                    </h4>
                    <ol className="space-y-1.5 text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-decimal pl-5 leading-snug">
                      {frost.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <p className="mt-auto rounded-xl bg-white border border-[#EC278F]/20 px-3 py-2 text-xs text-[#4D075B] dark:bg-[#31123B] dark:border-[#EC278F]/35 dark:text-[#F9DDF2]">
                    <strong>Decorating:</strong> {frost.decorateTip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NUTRITION & CALORIE CALCULATOR (1–20 people, per serving + batch total) */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <EgglessCakeNutritionCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* FREQUENTLY ASKED QUESTIONS — EXACTLY 5 */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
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
        </section>

        {/* Non-intrusive lower Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="320x50" placementKey={EGGLESS_CAKE_META.subcategorySlug} />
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
            {relatedRecipes.map((recipe) => (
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
            Save a clean printable copy with title, ingredients, and full instructions or share this
            recipe directly.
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
                Vaishnavi Tomar founded CRAVE &amp; COOK to share approachable home recipes,
                clear cooking guidance, and practical kitchen tools designed for students,
                beginners, and home cooks worldwide.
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
