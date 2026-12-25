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
  MoistCarrotCakeGramsToCupsConverter,
  MoistCarrotCakeNutritionCalculator,
  MoistCarrotCakeServingCalculator,
} from '../components/MoistCarrotCakeCalculators';
import {RecipeCard} from '../components/RecipeCard';
import {SeoHead} from '../components/SeoHead';
import {
  calculateMoistCarrotCakeNutrition,
  type EquipmentItem,
  formatMoistCarrotCakeScaledQuantity,
  MOIST_CARROT_CAKE_EQUIPMENT,
  MOIST_CARROT_CAKE_FAQS,
  MOIST_CARROT_CAKE_FROSTING_GUIDE,
  MOIST_CARROT_CAKE_IMAGES,
  MOIST_CARROT_CAKE_INGREDIENTS,
  MOIST_CARROT_CAKE_META,
  MOIST_CARROT_CAKE_PATH,
  MOIST_CARROT_CAKE_QUICK_JUMP,
  MOIST_CARROT_CAKE_RELATED_FEATURED,
  MOIST_CARROT_CAKE_RELATED_SLUGS,
  MOIST_CARROT_CAKE_STEPS,
  MOIST_CARROT_CAKE_STORAGE,
  MOIST_CARROT_CAKE_STORAGE_NOTE,
  MOIST_CARROT_CAKE_TIPS,
  type MoistCarrotCakeIngredientGroup,
  type QuickJumpItem,
} from '../data/moistCarrotCakeArticle';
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
    case 'circle':
      return <Circle className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'bowl':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function MoistCarrotCakePage() {
  const [servings, setServings] = useState<number>(MOIST_CARROT_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const scaleFactor = servings / MOIST_CARROT_CAKE_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateMoistCarrotCakeNutrition(MOIST_CARROT_CAKE_META.baseServings).perServing,
    [],
  );

  const relatedCatalogRecipes = useMemo(() => {
    const bySlug = new Map(RECIPES.map((r) => [r.slug, r]));
    return MOIST_CARROT_CAKE_RELATED_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r),
    );
  }, []);

  const canonicalUrl = toCanonicalUrl(MOIST_CARROT_CAKE_PATH);
  const heroAbsUrl = toAbsoluteImageUrl(MOIST_CARROT_CAKE_IMAGES.hero);
  const ingredientsAbsUrl = toAbsoluteImageUrl(MOIST_CARROT_CAKE_IMAGES.ingredients);
  const pineappleAbsUrl = toAbsoluteImageUrl(MOIST_CARROT_CAKE_IMAGES.prepPineapple);
  const coconutAbsUrl = toAbsoluteImageUrl(MOIST_CARROT_CAKE_IMAGES.foldCoconut);
  const sliceAbsUrl = toAbsoluteImageUrl(MOIST_CARROT_CAKE_IMAGES.sliceServe);

  const recipeJsonLd = useMemo(() => {
    const images = [
      heroAbsUrl,
      ingredientsAbsUrl,
      pineappleAbsUrl,
      coconutAbsUrl,
      sliceAbsUrl,
    ].filter((url): url is string => Boolean(url));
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
            name: 'Recipes',
            item: toCanonicalUrl('/recipes'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: MOIST_CARROT_CAKE_META.categoryMainName,
            item: toCanonicalUrl('/recipes/category/cakes-baking'),
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: MOIST_CARROT_CAKE_META.subcategoryName,
            item: toCanonicalUrl('/recipes/category/cakes-baking/carrot-cakes'),
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: MOIST_CARROT_CAKE_META.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: MOIST_CARROT_CAKE_META.title,
        headline: MOIST_CARROT_CAKE_META.seoTitle,
        description: MOIST_CARROT_CAKE_META.metaDescription,
        image: images,
        author: {
          '@type': 'Person',
          name: MOIST_CARROT_CAKE_META.authorName,
        },
        datePublished: MOIST_CARROT_CAKE_META.publishedAt,
        dateModified: MOIST_CARROT_CAKE_META.lastUpdated,
        prepTime: `PT${MOIST_CARROT_CAKE_META.prepMinutes}M`,
        cookTime: `PT${MOIST_CARROT_CAKE_META.cookMinutes}M`,
        totalTime: `PT${MOIST_CARROT_CAKE_META.totalMinutes}M`,
        recipeYield: `${MOIST_CARROT_CAKE_META.baseServings} cake slices`,
        recipeCategory: 'Dessert',
        recipeCuisine: MOIST_CARROT_CAKE_META.cuisine,
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        keywords: MOIST_CARROT_CAKE_META.keywords,
        recipeIngredient: MOIST_CARROT_CAKE_INGREDIENTS.map(
          (i) => `${i.amount} ${i.unit} ${i.name} (${i.altMeasure})`,
        ),
        recipeInstructions: MOIST_CARROT_CAKE_STEPS.map((step) => ({
          '@type': 'HowToStep',
          name: step.title,
          text: step.instruction,
          url: `${canonicalUrl}#step-${step.stepNumber}`,
          ...(step.image ? {image: toAbsoluteImageUrl(step.image)} : {}),
        })),
        nutrition: {
          '@type': 'NutritionInformation',
          servingSize: '1 slice (1/12 of 2-layer 8-inch moist carrot cake with cream cheese frosting)',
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
  }, [baseNutrition, canonicalUrl, coconutAbsUrl, heroAbsUrl, ingredientsAbsUrl, pineappleAbsUrl, sliceAbsUrl]);

  const toggleIngredientCheck = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const ingredientGroupKeys: MoistCarrotCakeIngredientGroup[] = [
    'Carrot Cake Ingredients',
    'Cream Cheese Frosting Ingredients',
    'Optional Decoration Ingredients',
  ];

  const handleCopyIngredients = async () => {
    const lines = [
      `${MOIST_CARROT_CAKE_META.title} — Ingredients for ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const g of ingredientGroupKeys) {
      lines.push(g.toUpperCase());
      for (const item of MOIST_CARROT_CAKE_INGREDIENTS.filter((i) => i.group === g)) {
        const amt = formatMoistCarrotCakeScaledQuantity(item.amount * scaleFactor);
        lines.push(`- ${amt} ${item.unit} ${item.name}`);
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
    const shareUrl = canonicalUrl;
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
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: MOIST_CARROT_CAKE_META.seoTitle,
          text: MOIST_CARROT_CAKE_META.shortSummary,
          url: canonicalUrl,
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
    `${MOIST_CARROT_CAKE_META.title} — moist homemade Pineapple Carrot Cake with coconut, walnuts, and cream cheese frosting on CRAVE & COOK:`,
  );
  const encodedImage = encodeURIComponent(heroAbsUrl || '');

  return (
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-w-0">
      <SeoHead
        title={MOIST_CARROT_CAKE_META.seoTitle}
        description={MOIST_CARROT_CAKE_META.metaDescription}
        canonicalPath={MOIST_CARROT_CAKE_PATH}
        ogType="article"
        schema={recipeJsonLd}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Recipes', to: '/recipes'},
            {label: MOIST_CARROT_CAKE_META.categoryMainName, to: '/recipes/category/cakes-baking'},
            {
              label: MOIST_CARROT_CAKE_META.subcategoryName,
              to: '/recipes/category/cakes-baking/carrot-cakes',
            },
            {label: MOIST_CARROT_CAKE_META.title},
          ]}
        />
      </div>

      {/* HERO BANNER */}
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {MOIST_CARROT_CAKE_META.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white mb-3">
              {MOIST_CARROT_CAKE_META.title}
            </h1>

            <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-5 max-w-2xl">
              {MOIST_CARROT_CAKE_META.shortSummary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" /> Active Prep
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {MOIST_CARROT_CAKE_META.totalActiveMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Flame className="h-3 w-3" aria-hidden="true" /> Bake
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {MOIST_CARROT_CAKE_META.cookMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Timer className="h-3 w-3" aria-hidden="true" /> Cool
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {MOIST_CARROT_CAKE_META.coolMinutes} min
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                  <Users className="h-3 w-3" aria-hidden="true" /> Serves
                </p>
                <p className="font-mono-tabular text-base font-extrabold text-white">
                  {servings} ({MOIST_CARROT_CAKE_META.minServings}–
                  {MOIST_CARROT_CAKE_META.maxServings})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F9DDF2]/95">
              <span>
                By <strong className="text-white">{MOIST_CARROT_CAKE_META.authorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Updated {MOIST_CARROT_CAKE_META.lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1">
                <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
                {MOIST_CARROT_CAKE_META.ovenTempCelsius}°C /{' '}
                {MOIST_CARROT_CAKE_META.ovenTempFahrenheit}°F
              </span>
              <span>Difficulty: {MOIST_CARROT_CAKE_META.difficulty}</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[390px]">
            <img
              src={MOIST_CARROT_CAKE_IMAGES.hero}
              alt="Pineapple Carrot Cake two-layer 8-inch homemade cake coated in smooth cream cheese frosting with shredded coconut, toasted walnuts, and subtle dried pineapple accents beside a cut slice revealing the moist golden interior"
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
        <div className="flex items-center sm:justify-center gap-2 overflow-x-auto pb-0.5 sm:pb-0 whitespace-nowrap">
          {MOIST_CARROT_CAKE_QUICK_JUMP.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] transition-all hover:border-[#EC278F] hover:bg-cc-cta hover:text-white dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA] dark:hover:bg-[#EC278F]"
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
            <strong>About This Recipe:</strong> Soft, tender, and naturally fragrant, this
            homemade Pineapple Carrot Cake unites 230 g of freshly grated carrots with
            well-drained crushed pineapple (180 g), unsweetened shredded coconut, toasted walnuts,
            and warm cinnamon and nutmeg—finished with smooth, tangy cream cheese frosting. Baked
            in <strong>{MOIST_CARROT_CAKE_META.panSize}</strong> in{' '}
            {MOIST_CARROT_CAKE_META.totalActiveMinutes} minutes active (
            {MOIST_CARROT_CAKE_META.totalMinutes} minutes including cooling), it stays moist for
            days and suits birthdays, family dinners, and weekend celebrations.
          </span>
        </p>
      </section>

      <div className="space-y-8">
        {/* SERVING CALCULATOR */}
        <section id="serving-calculator" className="scroll-mt-24">
          <MoistCarrotCakeServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <MoistCarrotCakeGramsToCupsConverter />
        </section>

        {/* INGREDIENTS */}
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
                Scaled amounts for{' '}
                <strong>
                  {servings} {servings === 1 ? 'slice' : 'slices'}
                </strong>{' '}
                ({MOIST_CARROT_CAKE_META.panSize} for default {MOIST_CARROT_CAKE_META.baseServings}{' '}
                slices).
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

          <figure className="mb-6 overflow-hidden rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] dark:border-[#5E286D] dark:bg-[#260E2E]">
            <img
              src={MOIST_CARROT_CAKE_IMAGES.ingredients}
              alt="All homemade Pineapple Carrot Cake ingredients including grated carrots, drained crushed pineapple, shredded coconut, chopped walnuts, and cream cheese frosting ingredients arranged around two parchment-lined 8-inch round cake pans on white marble"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full max-h-[380px] object-cover object-center"
            />
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ingredientGroupKeys.map((groupKey) => {
              const items = MOIST_CARROT_CAKE_INGREDIENTS.filter((i) => i.group === groupKey);
              return (
                <div key={groupKey}>
                  <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3 pb-1.5 border-b border-[#76127F]/12 dark:border-[#5E286D]">
                    {groupKey}
                  </h3>
                  <ul className="space-y-2">
                    {items.map((item) => {
                      const checked = Boolean(checkedIds[item.id]);
                      const scaledAmt = formatMoistCarrotCakeScaledQuantity(
                        item.amount * scaleFactor,
                      );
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
                                {scaledAmt} {item.unit}
                              </strong>{' '}
                              {item.name}
                              {servings === MOIST_CARROT_CAKE_META.baseServings && (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MOIST_CARROT_CAKE_EQUIPMENT.map((eq) => (
              <div
                key={eq.name}
                className="flex items-start gap-3 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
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

        {/* STEP-BY-STEP INSTRUCTIONS */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Pineapple Carrot Cake Recipe
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature:{' '}
              <strong>
                {MOIST_CARROT_CAKE_META.ovenTempCelsius}°C (
                {MOIST_CARROT_CAKE_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              · Bake time: <strong>34–38 minutes</strong> in {MOIST_CARROT_CAKE_META.panSize}.
            </p>
          </div>

          <ol className="space-y-6">
            {MOIST_CARROT_CAKE_STEPS.map((step) => (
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

        {/* Mid-article Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="300x250" placementKey={MOIST_CARROT_CAKE_META.subcategorySlug} />
        </div>

        {/* CREAM CHEESE FROSTING & DECORATION */}
        <section
          id="frosting-guide"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            {MOIST_CARROT_CAKE_FROSTING_GUIDE.title}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6 leading-relaxed">
            {MOIST_CARROT_CAKE_FROSTING_GUIDE.summary}
          </p>

          <figure className="mb-6 overflow-hidden rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] dark:border-[#5E286D] dark:bg-[#260E2E]">
            <img
              src={MOIST_CARROT_CAKE_IMAGES.frostingPrep}
              alt="Cream cheese frosting ingredients prepared in individual ivory ceramic and glass dishes on a sunlit white marble countertop"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full max-h-[340px] object-cover object-center"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
              Measured brick cream cheese, softened unsalted butter, sifted powdered sugar, pure
              vanilla extract, and fine sea salt.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MOIST_CARROT_CAKE_FROSTING_GUIDE.columns.map((col) => (
              <div
                key={col.heading}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3">
                  {col.heading}
                </h3>
                <ul className="space-y-2 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-disc pl-5 leading-relaxed">
                  {col.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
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
            {MOIST_CARROT_CAKE_TIPS.map((tip) => (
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

        {/* STORAGE */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Snowflake className="h-6 w-6 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              How to Store Pineapple Carrot Cake Safely
            </h2>
          </div>

          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#EC278F]/25 bg-[#F9DDF2]/35 px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
            <p>{MOIST_CARROT_CAKE_STORAGE_NOTE}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOIST_CARROT_CAKE_STORAGE.map((item) => (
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

        {/* NUTRITION & CALORIE CALCULATOR */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <MoistCarrotCakeNutritionCalculator servings={servings} onServingsChange={setServings} />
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
            {MOIST_CARROT_CAKE_FAQS.map((faq, idx) => {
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

        {/* Lower Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="320x50" placementKey={MOIST_CARROT_CAKE_META.subcategorySlug} />
        </div>

        {/* RELATED RECIPES */}
        <section id="related-recipes" className="scroll-mt-24 no-print">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Related Recipes
            </h2>
            <Link
              to="/recipes/category/cakes-baking/carrot-cakes"
              className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
            >
              Browse Carrot Cakes &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOIST_CARROT_CAKE_RELATED_FEATURED.map((featured) => (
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
            Print a clean kitchen copy or share this homemade Pineapple Carrot Cake recipe with
            coconut and walnuts.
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

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              Facebook
            </a>

            <a
              href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedImage}&description=${encodedText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              Pinterest
            </a>

            <a
              href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              X Share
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
                  {MOIST_CARROT_CAKE_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {MOIST_CARROT_CAKE_META.authorRole}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK to share approachable homemade recipes,
                step-by-step baking guidance, and practical kitchen calculators for home cooks
                worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={`mailto:${MOIST_CARROT_CAKE_META.authorEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {MOIST_CARROT_CAKE_META.authorEmail}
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
