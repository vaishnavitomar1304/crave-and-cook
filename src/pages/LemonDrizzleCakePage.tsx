import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  ChefHat,
  ChevronDown,
  Clock,
  Copy,
  Flame,
  HeartPulse,
  Lightbulb,
  ListChecks,
  Mail,
  Printer,
  RectangleHorizontal,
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
  LemonDrizzleGramsToCupsConverter,
  LemonDrizzleNutritionCalculator,
  LemonDrizzleServingCalculator,
} from '../components/LemonDrizzleCakeCalculators';
import {RecipeCard} from '../components/RecipeCard';
import {SeoHead} from '../components/SeoHead';
import {
  calculateLemonDrizzleNutrition,
  formatLemonScaledQuantity,
  LEMON_DRIZZLE_EQUIPMENT,
  LEMON_DRIZZLE_FAQS,
  LEMON_DRIZZLE_FINISHING_OPTIONS,
  LEMON_DRIZZLE_IMAGES,
  LEMON_DRIZZLE_INGREDIENTS,
  LEMON_DRIZZLE_META,
  LEMON_DRIZZLE_PATH,
  LEMON_DRIZZLE_QUICK_JUMP,
  LEMON_DRIZZLE_RELATED_FEATURED,
  LEMON_DRIZZLE_RELATED_SLUGS,
  LEMON_DRIZZLE_STEPS,
  LEMON_DRIZZLE_STORAGE,
  LEMON_DRIZZLE_STORAGE_NOTE,
  LEMON_DRIZZLE_TIPS,
  type LemonEquipmentItem,
  type LemonIngredientGroup,
  type LemonQuickJumpItem,
} from '../data/lemonDrizzleCakeArticle';
import {RECIPES} from '../data/recipes';
import {toCanonicalUrl} from '../utils/siteConfig';

function QuickJumpIcon({iconKey}: {iconKey: LemonQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: LemonEquipmentItem['iconKey']}) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'tin':
      return <RectangleHorizontal className={cls} aria-hidden="true" />;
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

export function LemonDrizzleCakePage() {
  const [servings, setServings] = useState<number>(LEMON_DRIZZLE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({0: true});
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  const scaleFactor = servings / LEMON_DRIZZLE_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateLemonDrizzleNutrition(LEMON_DRIZZLE_META.baseServings).perServing,
    [],
  );

  const relatedCatalogRecipes = useMemo(() => {
    const bySlug = new Map(RECIPES.map((r) => [r.slug, r]));
    return LEMON_DRIZZLE_RELATED_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r),
    );
  }, []);

  const canonicalUrl = toCanonicalUrl(LEMON_DRIZZLE_PATH);
  const heroCanonicalUrl = toCanonicalUrl(LEMON_DRIZZLE_IMAGES.hero);

  const recipeJsonLd = useMemo(
    () => [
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
            name: LEMON_DRIZZLE_META.categoryMainName,
            item: toCanonicalUrl('/recipes/category/cakes-baking'),
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: LEMON_DRIZZLE_META.subcategoryName,
            item: toCanonicalUrl('/recipes/category/cakes-baking/lemon-and-citrus-cakes'),
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: LEMON_DRIZZLE_META.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: LEMON_DRIZZLE_META.title,
        headline: LEMON_DRIZZLE_META.seoTitle,
        description: LEMON_DRIZZLE_META.metaDescription,
        image: [
          heroCanonicalUrl,
          toCanonicalUrl(LEMON_DRIZZLE_IMAGES.ingredients),
          toCanonicalUrl(LEMON_DRIZZLE_IMAGES.finalServing),
        ],
        author: {
          '@type': 'Person',
          name: LEMON_DRIZZLE_META.authorName,
        },
        datePublished: LEMON_DRIZZLE_META.publishedAt,
        dateModified: LEMON_DRIZZLE_META.lastUpdated,
        prepTime: `PT${LEMON_DRIZZLE_META.prepMinutes}M`,
        cookTime: `PT${LEMON_DRIZZLE_META.cookMinutes}M`,
        totalTime: `PT${LEMON_DRIZZLE_META.totalMinutes}M`,
        recipeYield: `${LEMON_DRIZZLE_META.baseServings} cake slices (yields ${LEMON_DRIZZLE_META.yieldRangeLabel})`,
        recipeCategory: 'Dessert',
        recipeCuisine: LEMON_DRIZZLE_META.cuisine,
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        keywords: LEMON_DRIZZLE_META.keywords,
        recipeIngredient: LEMON_DRIZZLE_INGREDIENTS.map(
          (i) => `${i.amount} ${i.unit} ${i.name} (${i.altMeasure})`,
        ),
        recipeInstructions: LEMON_DRIZZLE_STEPS.map((step) => ({
          '@type': 'HowToStep',
          name: step.title,
          text: step.instruction,
          image: toCanonicalUrl(step.image),
          url: `${canonicalUrl}#step-${step.stepNumber}`,
        })),
        nutrition: {
          '@type': 'NutritionInformation',
          servingSize: `1 slice (1/${LEMON_DRIZZLE_META.baseServings} of 2 lb lemon drizzle loaf cake with classic warm sugar drizzle)`,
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
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: LEMON_DRIZZLE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
    [baseNutrition, canonicalUrl, heroCanonicalUrl],
  );

  const toggleIngredientCheck = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const ingredientGroupKeys: LemonIngredientGroup[] = [
    'Lemon Cake Batter',
    'Classic Crunchy Lemon Drizzle (Warm Cake)',
    'Optional Smooth Lemon Glaze (Cooled Cake)',
  ];

  const handleCopyIngredients = async () => {
    const lines = [
      `${LEMON_DRIZZLE_META.title} — Ingredients for ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const g of ingredientGroupKeys) {
      lines.push(g.toUpperCase());
      for (const item of LEMON_DRIZZLE_INGREDIENTS.filter((i) => i.group === g)) {
        const amt = formatLemonScaledQuantity(item.amount * scaleFactor);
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
    try {
      await navigator.clipboard.writeText(canonicalUrl);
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
          title: LEMON_DRIZZLE_META.seoTitle,
          text: LEMON_DRIZZLE_META.shortSummary,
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
  const encodedMedia = encodeURIComponent(heroCanonicalUrl);
  const encodedText = encodeURIComponent(
    `${LEMON_DRIZZLE_META.title} — moist, fluffy homemade lemon loaf cake on CRAVE & COOK:`,
  );

  return (
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-w-0">
      <SeoHead
        title={LEMON_DRIZZLE_META.seoTitle}
        description={LEMON_DRIZZLE_META.metaDescription}
        canonicalPath={LEMON_DRIZZLE_PATH}
        ogType="article"
        schema={recipeJsonLd}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Recipes', to: '/recipes'},
            {label: LEMON_DRIZZLE_META.categoryMainName, to: '/recipes/category/cakes-baking'},
            {
              label: LEMON_DRIZZLE_META.subcategoryName,
              to: '/recipes/category/cakes-baking/lemon-and-citrus-cakes',
            },
            {label: LEMON_DRIZZLE_META.title},
          ]}
        />
      </div>

      {/* HERO BANNER */}
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-5">
        <div className="p-6 sm:p-9 pb-5 sm:pb-7">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {LEMON_DRIZZLE_META.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white mb-3">
            {LEMON_DRIZZLE_META.title}
          </h1>

          <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-5 max-w-3xl">
            {LEMON_DRIZZLE_META.shortSummary}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5 max-w-2xl">
            <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" /> Prep
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white">
                {LEMON_DRIZZLE_META.prepMinutes} min
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                <Flame className="h-3 w-3" aria-hidden="true" /> Bake
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white">
                {LEMON_DRIZZLE_META.cookMinutes} min
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                <Timer className="h-3 w-3" aria-hidden="true" /> Total
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white">
                {LEMON_DRIZZLE_META.totalMinutes} min
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/20 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-[#F9DDF2] font-bold flex items-center gap-1">
                <Users className="h-3 w-3" aria-hidden="true" /> Serves
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white">
                {servings} ({LEMON_DRIZZLE_META.minServings}–{LEMON_DRIZZLE_META.maxServings})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F9DDF2]/95">
            <span>
              By <strong className="text-white">{LEMON_DRIZZLE_META.authorName}</strong>
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Updated {LEMON_DRIZZLE_META.lastUpdated}
            </span>
            <span className="inline-flex items-center gap-1">
              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
              {LEMON_DRIZZLE_META.ovenTempCelsius}°C ({LEMON_DRIZZLE_META.ovenTempFanCelsius}°C fan)
              / {LEMON_DRIZZLE_META.ovenTempFahrenheit}°F
            </span>
            <span>
              {LEMON_DRIZZLE_META.difficulty} · {LEMON_DRIZZLE_META.cuisine} ·{' '}
              {LEMON_DRIZZLE_META.dietaryLabel}
            </span>
          </div>
        </div>

        {/* PROMINENT HERO PHOTOGRAPH BELOW TITLE & INTRODUCTION */}
        <figure className="px-3 sm:px-7 pb-5 sm:pb-8">
          <div className="overflow-hidden rounded-[22px] border border-white/25 bg-[#2D0438]/30 shadow-xl">
            <img
              src={LEMON_DRIZZLE_IMAGES.hero}
              alt={LEMON_DRIZZLE_IMAGES.heroAlt}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] sm:aspect-[2/1] object-cover object-[56%_center] block"
            />
          </div>
        </figure>
      </header>

      {/* COMPACT QUICK JUMP BAR (EXACTLY 5 OPTIONS) */}
      <nav
        aria-label="Quick Jump Navigation"
        className="no-print mb-6 rounded-2xl border border-[#76127F]/14 bg-white/95 p-2.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
      >
        <div className="flex items-center sm:justify-center gap-2 overflow-x-auto pb-0.5 sm:pb-0 whitespace-nowrap">
          {LEMON_DRIZZLE_QUICK_JUMP.map((item) => (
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
            <strong>About This Recipe:</strong> This classic{' '}
            <strong>easy lemon drizzle cake</strong> delivers bright, fresh citrus aroma in a soft,
            fluffy golden sponge crowned with a tangy sweet lemon drizzle and a delicate crunchy
            sugar crust. Built on reliable equal-weight proportions of butter, caster sugar, eggs,
            and self-raising flour in <strong>{LEMON_DRIZZLE_META.panSize}</strong>, it requires no
            fussy frosting skills—making it approachable for beginner bakers and a natural crowd
            favourite for afternoon tea, weekend gatherings, and everyday baking.
          </span>
        </p>
      </section>

      <div className="space-y-8">
        {/* SERVING CALCULATOR */}
        <section id="serving-calculator" className="scroll-mt-24">
          <LemonDrizzleServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <LemonDrizzleGramsToCupsConverter />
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
                ({LEMON_DRIZZLE_META.panSize} yields {LEMON_DRIZZLE_META.yieldRangeLabel} at the
                default 1× batch).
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

          {/* INGREDIENTS PHOTOGRAPH */}
          <figure className="mb-7 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#230B2C]">
            <img
              src={LEMON_DRIZZLE_IMAGES.ingredients}
              alt={LEMON_DRIZZLE_IMAGES.ingredientsAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] sm:aspect-[2/1] object-cover object-[58%_center] block"
            />
            <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] leading-snug">
              Measured Easy Lemon Drizzle Cake ingredients ready before mixing: self-raising flour,
              caster sugar, softened butter, fresh eggs, milk, baking powder, salt, fresh lemon
              zest, freshly squeezed lemon juice, and fresh whole lemons.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3 pb-1.5 border-b border-[#76127F]/12 dark:border-[#5E286D]">
                Lemon Cake Batter
              </h3>
              <ul className="space-y-2">
                {LEMON_DRIZZLE_INGREDIENTS.filter((i) => i.group === 'Lemon Cake Batter').map(
                  (item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    const scaledAmt = formatLemonScaledQuantity(item.amount * scaleFactor);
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
                            {servings === LEMON_DRIZZLE_META.baseServings && (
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
                  },
                )}
              </ul>
            </div>

            <div className="space-y-6">
              {(
                [
                  'Classic Crunchy Lemon Drizzle (Warm Cake)',
                  'Optional Smooth Lemon Glaze (Cooled Cake)',
                ] as LemonIngredientGroup[]
              ).map((groupKey) => {
                const items = LEMON_DRIZZLE_INGREDIENTS.filter((i) => i.group === groupKey);
                return (
                  <div key={groupKey}>
                    <h3 className="font-display text-base font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3 pb-1.5 border-b border-[#76127F]/12 dark:border-[#5E286D]">
                      {groupKey}
                    </h3>
                    <ul className="space-y-2">
                      {items.map((item) => {
                        const checked = Boolean(checkedIds[item.id]);
                        const scaledAmt = formatLemonScaledQuantity(item.amount * scaleFactor);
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
                                {servings === LEMON_DRIZZLE_META.baseServings && (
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

              <p className="rounded-xl border border-[#EC278F]/20 bg-[#FDF6FE] px-3.5 py-2.5 text-xs text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
                <strong>Topping note:</strong> Use the <em>Classic Crunchy Lemon Drizzle</em> on the
                warm loaf for a traditional crisp sugar crust, OR wait until completely cold to
                apply the <em>Optional Smooth Lemon Glaze</em>. Avoid piling full batches of both
                toppings heavily onto one loaf so the cake stays bright and balanced rather than
                overly sweet.
              </p>
            </div>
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
            {LEMON_DRIZZLE_EQUIPMENT.map((eq) => (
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

        {/* STEP-BY-STEP INSTRUCTIONS (18 CHRONOLOGICAL STAGES WITH UNIQUE PHOTOGRAPHS) */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Easy Lemon Drizzle Cake Recipe
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature:{' '}
              <strong>
                {LEMON_DRIZZLE_META.ovenTempCelsius}°C ({LEMON_DRIZZLE_META.ovenTempFanCelsius}°C
                fan / {LEMON_DRIZZLE_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              · Bake time: <strong>45–50 minutes</strong> (depends on oven) · Tin:{' '}
              {LEMON_DRIZZLE_META.panSize}.
            </p>
          </div>

          <ol className="space-y-6">
            {LEMON_DRIZZLE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="rounded-2xl border border-[#76127F]/15 bg-[#FDF6FE] p-4 sm:p-6 shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                {/* 1. Step number badge · 2. Step category & time · 3. Step heading */}
                <div className="flex items-start gap-3.5 mb-4">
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
                      {step.isOptional && (
                        <span className="inline-flex items-center rounded-full bg-[#F9DDF2] px-2.5 py-0.5 text-[11px] font-bold text-[#4D075B] dark:bg-[#5E286D] dark:text-[#FDF4FA]">
                          Optional
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                      {step.title}
                    </h3>
                  </div>
                </div>

                {/* 4. Large full-width 16:9 landscape photograph + 5. Caption inside the same rounded card */}
                <figure className="w-full mb-4 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full aspect-[16/9] object-cover block ${step.imagePosition || 'object-center'}`}
                  />
                  <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] leading-snug">
                    {step.imageCaption}
                  </figcaption>
                </figure>

                {/* 6. Detailed step instructions below the image card */}
                <p className="text-sm sm:text-[15px] text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                  {step.instruction}
                </p>

                {step.secondaryImage && (
                  <figure className="w-full mt-5 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                    <img
                      src={step.secondaryImage}
                      alt={step.secondaryImageAlt || step.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full aspect-[16/9] object-cover block ${step.secondaryImagePosition || 'object-center'}`}
                    />
                    {step.secondaryImageCaption && (
                      <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] leading-snug">
                        {step.secondaryImageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {step.tip && (
                  <p className="mt-3.5 rounded-xl bg-white/90 border border-[#76127F]/14 px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9DDF2] leading-relaxed">
                    <strong>Tip:</strong> {step.tip}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Mid-article Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="300x250" placementKey={LEMON_DRIZZLE_META.subcategorySlug} />
        </div>

        {/* LEMON DRIZZLE FINISHING OPTIONS (PART 13) */}
        <section
          id="finishing-options"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              Two Distinct Toppings · Never Mix Up Cake Heat Timing
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
              {LEMON_DRIZZLE_FINISHING_OPTIONS.title}
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
              {LEMON_DRIZZLE_FINISHING_OPTIONS.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LEMON_DRIZZLE_FINISHING_OPTIONS.options.map((opt) => (
              <div
                key={opt.name}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-5 dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#EC278F] border border-[#76127F]/15 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                    {opt.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg font-extrabold text-[#4D075B] dark:text-[#F9A8D4]">
                  {opt.name}
                </h3>

                <p className="text-xs font-bold text-[#76127F] dark:text-[#F9DDF2] rounded-xl bg-white/90 border border-[#76127F]/12 px-3 py-2 dark:bg-[#31123B] dark:border-[#5E286D]">
                  When to apply: {opt.applyWhen}
                </p>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1">
                    Ingredients
                  </p>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 list-disc pl-5 leading-relaxed">
                    {opt.ingredients.map((ing) => (
                      <li key={ing}>{ing}</li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                  <strong>Method:</strong> {opt.method}
                </p>

                <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                  <strong>Finished Result:</strong> {opt.textureResult}
                </p>

                <div className="no-print flex flex-wrap gap-2 pt-2 mt-auto border-t border-[#76127F]/10 dark:border-[#5E286D]">
                  {opt.stepLinks.map((lnk) => (
                    <a
                      key={lnk.href}
                      href={lnk.href}
                      className="inline-flex items-center gap-1 rounded-full border border-[#76127F]/20 bg-white px-3 py-1 text-xs font-bold text-[#76127F] hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#F9A8D4]"
                    >
                      {lnk.label}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* IMPORTANT BAKING TIPS */}
        <section
          id="tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Lightbulb className="h-6 w-6 text-[#EC278F] dark:text-[#F9A8D4]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Important Baking Tips for Moist, Fluffy Lemon Drizzle Cake
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEMON_DRIZZLE_TIPS.map((tip) => (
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
              How to Store Lemon Drizzle Cake Safely
            </h2>
          </div>

          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#EC278F]/25 bg-[#F9DDF2]/35 px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
            <p>{LEMON_DRIZZLE_STORAGE_NOTE}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEMON_DRIZZLE_STORAGE.map((item) => (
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
          <LemonDrizzleNutritionCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* EXACTLY TEN RECIPE-SPECIFIC FAQs */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {LEMON_DRIZZLE_FAQS.map((faq, idx) => {
              const isOpen = Boolean(openFaqs[idx]);
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] overflow-hidden dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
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
          <AdsterraBanner unit="320x50" placementKey={LEMON_DRIZZLE_META.subcategorySlug} />
        </div>

        {/* RELATED RECIPES */}
        <section id="related-recipes" className="scroll-mt-24 no-print">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Related Recipes
            </h2>
            <Link
              to="/recipes/category/cakes-baking/lemon-and-citrus-cakes"
              className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
            >
              Browse Lemon &amp; Citrus Cakes &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEMON_DRIZZLE_RELATED_FEATURED.map((featured) => (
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
            Print a clean kitchen copy—including ingredients, instructions, drizzle options, and
            nutrition—or share this Easy Lemon Drizzle Cake recipe with friends and family.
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
              href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedMedia}&description=${encodedText}`}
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
              onClick={handleNativeShare}
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-5 py-2.5 text-sm font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              {copiedLink ? (
                <Check className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copiedLink ? 'Link Copied' : 'Copy Link'}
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
                  {LEMON_DRIZZLE_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {LEMON_DRIZZLE_META.authorRole}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK — <em>Discover Flavours. Create Cravings.</em>{' '}
                — to share clear metric and cup baking guides, approachable technique breakdowns,
                and everyday homemade cakes with home cooks worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={`mailto:${LEMON_DRIZZLE_META.authorEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {LEMON_DRIZZLE_META.authorEmail}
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
