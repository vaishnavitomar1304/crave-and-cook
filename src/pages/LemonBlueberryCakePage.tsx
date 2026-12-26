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
  LemonBlueberryGramsToCupsConverter,
  LemonBlueberryNutritionCalculator,
  LemonBlueberryServingCalculator,
} from '../components/LemonBlueberryCakeCalculators';
import {RecipeCard} from '../components/RecipeCard';
import {SeoHead} from '../components/SeoHead';
import {
  calculateLemonBlueberryNutrition,
  formatLemonBlueberryScaledQuantity,
  LEMON_BLUEBERRY_EQUIPMENT,
  LEMON_BLUEBERRY_FAQS,
  LEMON_BLUEBERRY_FROSTING_SECTION,
  LEMON_BLUEBERRY_IMAGES,
  LEMON_BLUEBERRY_INGREDIENTS,
  LEMON_BLUEBERRY_META,
  LEMON_BLUEBERRY_PATH,
  LEMON_BLUEBERRY_QUICK_JUMP,
  LEMON_BLUEBERRY_RELATED_FEATURED,
  LEMON_BLUEBERRY_RELATED_SLUGS,
  LEMON_BLUEBERRY_STEPS,
  LEMON_BLUEBERRY_STORAGE,
  LEMON_BLUEBERRY_STORAGE_NOTE,
  LEMON_BLUEBERRY_TIPS,
  type LemonBlueberryEquipmentItem,
  type LemonBlueberryIngredientGroup,
  type LemonBlueberryQuickJumpItem,
} from '../data/lemonBlueberryCakeArticle';
import {RECIPES} from '../data/recipes';
import {toCanonicalUrl} from '../utils/siteConfig';

function QuickJumpIcon({iconKey}: {iconKey: LemonBlueberryQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: LemonBlueberryEquipmentItem['iconKey']}) {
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

export function LemonBlueberryCakePage() {
  const [servings, setServings] = useState<number>(LEMON_BLUEBERRY_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({0: true});
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  const scaleFactor = servings / LEMON_BLUEBERRY_META.baseServings;
  const baseNutrition = useMemo(
    () => calculateLemonBlueberryNutrition(LEMON_BLUEBERRY_META.baseServings).perServing,
    [],
  );

  const relatedCatalogRecipes = useMemo(() => {
    const bySlug = new Map(RECIPES.map((r) => [r.slug, r]));
    return LEMON_BLUEBERRY_RELATED_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (r): r is NonNullable<typeof r> => Boolean(r),
    );
  }, []);

  const canonicalUrl = toCanonicalUrl(LEMON_BLUEBERRY_PATH);
  const heroCanonicalUrl = toCanonicalUrl(LEMON_BLUEBERRY_IMAGES.hero);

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
            name: LEMON_BLUEBERRY_META.categoryMainName,
            item: toCanonicalUrl('/recipes/category/cakes-baking'),
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: LEMON_BLUEBERRY_META.subcategoryName,
            item: toCanonicalUrl('/recipes/category/cakes-baking/lemon-and-citrus-cakes'),
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: LEMON_BLUEBERRY_META.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: LEMON_BLUEBERRY_META.title,
        headline: LEMON_BLUEBERRY_META.seoTitle,
        description: LEMON_BLUEBERRY_META.metaDescription,
        image: [
          heroCanonicalUrl,
          toCanonicalUrl(LEMON_BLUEBERRY_IMAGES.ingredients),
          toCanonicalUrl(LEMON_BLUEBERRY_IMAGES.step23),
        ],
        author: {
          '@type': 'Person',
          name: LEMON_BLUEBERRY_META.authorName,
        },
        datePublished: LEMON_BLUEBERRY_META.publishedAt,
        dateModified: LEMON_BLUEBERRY_META.lastUpdated,
        prepTime: `PT${LEMON_BLUEBERRY_META.prepMinutes}M`,
        cookTime: `PT${LEMON_BLUEBERRY_META.cookMinutes}M`,
        totalTime: `PT${LEMON_BLUEBERRY_META.totalMinutes}M`,
        recipeYield: `${LEMON_BLUEBERRY_META.baseServings} cake slices (${LEMON_BLUEBERRY_META.panSize})`,
        recipeCategory: 'Dessert',
        recipeCuisine: LEMON_BLUEBERRY_META.cuisine,
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        keywords: LEMON_BLUEBERRY_META.keywords,
        recipeIngredient: LEMON_BLUEBERRY_INGREDIENTS.map(
          (i) => `${i.amount} ${i.unit} ${i.name} (${i.altMeasure})`,
        ),
        recipeInstructions: LEMON_BLUEBERRY_STEPS.map((step) => ({
          '@type': 'HowToStep',
          name: step.title,
          text: step.instruction,
          image: toCanonicalUrl(step.image),
          url: `${canonicalUrl}#step-${step.stepNumber}`,
        })),
        nutrition: {
          '@type': 'NutritionInformation',
          servingSize: `1 slice (1/${LEMON_BLUEBERRY_META.baseServings} of two-layer 8-inch lemon blueberry cake with cream cheese frosting)`,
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
        mainEntity: LEMON_BLUEBERRY_FAQS.map((faq) => ({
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

  const ingredientGroupKeys: LemonBlueberryIngredientGroup[] = [
    'Lemon Blueberry Cake',
    'Cream Cheese Frosting',
    'Decoration and Garnishing',
  ];

  const handleCopyIngredients = async () => {
    const lines = [
      `${LEMON_BLUEBERRY_META.title} — Ingredients for ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const g of ingredientGroupKeys) {
      lines.push(g.toUpperCase());
      for (const item of LEMON_BLUEBERRY_INGREDIENTS.filter((i) => i.group === g)) {
        const amt = formatLemonBlueberryScaledQuantity(item.amount * scaleFactor);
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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopiedLink(true);
      setShareNote('Recipe link copied to clipboard.');
      window.setTimeout(() => {
        setCopiedLink(false);
        setShareNote(null);
      }, 2400);
    } catch {
      setShareNote('Copy the address from your browser bar to share this recipe.');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: LEMON_BLUEBERRY_META.seoTitle,
          text: LEMON_BLUEBERRY_META.shortSummary,
          url: canonicalUrl,
        });
        return;
      } catch {
        return;
      }
    }
    await handleCopyLink();
  };

  const handlePrint = () => {
    window.print();
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(
    `${LEMON_BLUEBERRY_META.title} — soft, fluffy two-layer lemon blueberry cake with cream cheese frosting on CRAVE & COOK:`,
  );
  const encodedMedia = encodeURIComponent(heroCanonicalUrl);

  return (
    <article className="print-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-w-0">
      <SeoHead
        title={LEMON_BLUEBERRY_META.seoTitle}
        description={LEMON_BLUEBERRY_META.metaDescription}
        canonicalPath={LEMON_BLUEBERRY_PATH}
        ogType="article"
        schema={recipeJsonLd}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Recipes', to: '/recipes'},
            {label: LEMON_BLUEBERRY_META.categoryMainName, to: '/recipes/category/cakes-baking'},
            {
              label: LEMON_BLUEBERRY_META.subcategoryName,
              to: '/recipes/category/cakes-baking/lemon-and-citrus-cakes',
            },
            {label: LEMON_BLUEBERRY_META.title},
          ]}
        />
      </div>

      {/* HERO BANNER WITH DEDICATED UNIQUE HERO PHOTOGRAPH */}
      <header className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden text-white mb-5">
        <div className="p-6 sm:p-9 pb-5 sm:pb-7">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {LEMON_BLUEBERRY_META.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-white/16 border border-white/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-tight text-white mb-3">
            {LEMON_BLUEBERRY_META.title}
          </h1>

          <p className="text-sm sm:text-base text-[#F9DDF2]/95 leading-relaxed mb-5 max-w-3xl">
            {LEMON_BLUEBERRY_META.shortSummary}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-5">
            <div className="rounded-2xl bg-white/12 border border-white/18 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F9DDF2]/85 font-bold">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Prep Time
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white mt-0.5">
                {LEMON_BLUEBERRY_META.prepMinutes} min
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/18 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F9DDF2]/85 font-bold">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                Bake Time
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white mt-0.5">
                30–35 min
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/18 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F9DDF2]/85 font-bold">
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                Cool &amp; Frost
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white mt-0.5">
                {LEMON_BLUEBERRY_META.coolAndDecorateMinutes} min
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/18 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F9DDF2]/85 font-bold">
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                Total Time
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white mt-0.5">
                ~2 hr 30 min
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-2xl bg-white/12 border border-white/18 px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#F9DDF2]/85 font-bold">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Servings
              </p>
              <p className="font-mono-tabular text-base font-extrabold text-white mt-0.5">
                {servings} ({LEMON_BLUEBERRY_META.minServings}–{LEMON_BLUEBERRY_META.maxServings})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F9DDF2]/90">
            <span className="inline-flex items-center gap-1.5">
              <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
              By <strong className="text-white">{LEMON_BLUEBERRY_META.authorName}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Updated {LEMON_BLUEBERRY_META.lastUpdated}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
              {LEMON_BLUEBERRY_META.ovenTempCelsius}°C ({LEMON_BLUEBERRY_META.ovenTempFanCelsius}°C
              fan) / {LEMON_BLUEBERRY_META.ovenTempFahrenheit}°F
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {LEMON_BLUEBERRY_META.difficulty} · {LEMON_BLUEBERRY_META.dietaryLabel} ·{' '}
              {LEMON_BLUEBERRY_META.cuisine}
            </span>
          </div>
        </div>

        {/* Dedicated unique Lemon Blueberry Cake hero photograph */}
        <figure className="px-4 sm:px-9 pb-6 sm:pb-9">
          <div className="overflow-hidden rounded-[22px] border border-white/20 bg-white/10 shadow-xl">
            <img
              src={LEMON_BLUEBERRY_IMAGES.hero}
              alt={LEMON_BLUEBERRY_IMAGES.heroAlt}
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>
          <figcaption className="mt-2.5 text-center text-xs text-[#F9DDF2]/90">
            Two-layer homemade Lemon Blueberry Cake frosted in smooth cream cheese frosting with
            piped swirls, plump blueberries, and fresh lemon slices.
          </figcaption>
        </figure>
      </header>

      {/* EXACTLY FIVE QUICK JUMP OPTIONS + ACTION BAR */}
      <div className="no-print mb-8 rounded-2xl border border-[#76127F]/14 bg-white/95 p-3.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B] flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Quick jump navigation" className="flex flex-wrap items-center gap-2">
          {LEMON_BLUEBERRY_QUICK_JUMP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              <QuickJumpIcon iconKey={item.iconKey} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="bg-cc-cta inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print Recipe
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            {copiedLink ? (
              <Check className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copiedLink ? 'Copied' : 'Copy Link'}
          </button>
        </div>
      </div>

      {/* PART 6 — ABOUT THIS LEMON BLUEBERRY CAKE */}
      <section className="mb-8 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          About This Lemon Blueberry Cake
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
          <p>
            This <strong>Lemon Blueberry Layer Cake</strong> brings together bright, freshly grated
            lemon zest, juicy pockets of blueberries, and cool, tangy cream cheese frosting in two
            soft, fluffy 8-inch cake layers. Creaming real unsalted butter with granulated sugar
            and pairing it with buttermilk gives the crumb an airy, melt-in-your-mouth tenderness
            that supports generous berries without turning dense or gummy.
          </p>
          <p>
            Fresh citrus and sweet blueberries are a classic bakery match because crisp lemon
            acidity lifts the floral sweetness of baked berries while cream cheese frosting ties
            everything together with rich, lightly tangy balance. Whether you are baking for a
            spring birthday, bridal shower, Easter brunch, or weekend family gathering, this cake is
            approachable for beginners as long as you weigh your flour accurately, pat your
            blueberries dry, and let the layers cool completely before frosting.
          </p>
        </div>
      </section>

      <div className="space-y-8">
        {/* PART 7 — SERVING CALCULATOR (1–20) */}
        <section id="serving-calculator" className="scroll-mt-24">
          <LemonBlueberryServingCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* PART 8 — GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <LemonBlueberryGramsToCupsConverter />
        </section>

        {/* PART 9 — INGREDIENTS WITH SUPPLIED INGREDIENTS PHOTOGRAPH */}
        <section
          id="ingredients"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Ingredients
              </h2>
              <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                Currently scaled for{' '}
                <strong className="text-[#76127F] dark:text-[#F9A8D4]">
                  {servings} {servings === 1 ? 'slice' : 'slices'}
                </strong>{' '}
                ({LEMON_BLUEBERRY_META.panSize} for default {LEMON_BLUEBERRY_META.baseServings}{' '}
                slices).
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyIngredients}
              className="no-print inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
            >
              {copiedIngredients ? (
                <Check className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copiedIngredients ? 'Copied List' : 'Copy Ingredients'}
            </button>
          </div>

          <figure className="w-full mb-6 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
            <img
              src={LEMON_BLUEBERRY_IMAGES.ingredients}
              alt={LEMON_BLUEBERRY_IMAGES.ingredientsAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D]">
              All measured ingredients for the Lemon Blueberry Cake layers, Cream Cheese Frosting,
              and fresh citrus-berry garnish.
            </figcaption>
          </figure>

          <div className="space-y-6">
            {ingredientGroupKeys.map((groupKey) => {
              const items = LEMON_BLUEBERRY_INGREDIENTS.filter((i) => i.group === groupKey);
              return (
                <div key={groupKey}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-2.5">
                    {groupKey}
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {items.map((item) => {
                      const checked = Boolean(checkedIds[item.id]);
                      const scaledAmt = formatLemonBlueberryScaledQuantity(
                        item.amount * scaleFactor,
                      );
                      return (
                        <li key={item.id}>
                          <label
                            className={`flex items-start gap-3 rounded-xl px-3.5 py-2.5 cursor-pointer transition-colors border border-[#76127F]/10 dark:border-[#5E286D] ${
                              checked
                                ? 'bg-[#F9DDF2]/35 line-through text-[#795D7B] dark:bg-[#260E2E]/60 dark:text-[#D9BEDF]/70'
                                : 'bg-[#FDF6FE]/60 hover:bg-[#FDF6FE] dark:bg-[#260E2E]/40 dark:hover:bg-[#260E2E]/70 text-[#241426] dark:text-[#FDF4FA]'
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
                              {servings === LEMON_BLUEBERRY_META.baseServings && (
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

        {/* PART 10 — ESSENTIAL KITCHEN EQUIPMENT WITH SUPPLIED TOOLS PHOTOGRAPH */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Essential Kitchen Equipment
          </h2>

          <figure className="w-full mb-5 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
            <img
              src={LEMON_BLUEBERRY_IMAGES.equipment}
              alt={LEMON_BLUEBERRY_IMAGES.equipmentAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D]">
              Essential tools: two 8-inch cake pans, mixing bowls, sieve, electric mixer, silicone
              spatula, zester, measuring cups and spoons, cooling rack, and turntable.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEMON_BLUEBERRY_EQUIPMENT.map((eq) => (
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

        {/* PART 11 & 12 — COMPLETE 23-STEP RECIPE IN EXACT SUPPLIED PHOTOGRAPH SEQUENCE */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Lemon Blueberry Cake Recipe
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature:{' '}
              <strong>
                {LEMON_BLUEBERRY_META.ovenTempCelsius}°C ({LEMON_BLUEBERRY_META.ovenTempFanCelsius}
                °C fan / {LEMON_BLUEBERRY_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              · Bake time: <strong>30–35 minutes</strong> (check with toothpick) · Pans:{' '}
              {LEMON_BLUEBERRY_META.panSize}.
            </p>
          </div>

          <ol className="space-y-6">
            {LEMON_BLUEBERRY_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="rounded-2xl border border-[#76127F]/15 bg-[#FDF6FE] p-4 sm:p-6 shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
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

                <figure className="w-full mb-4 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={
                      step.stepNumber === 22 || step.stepNumber === 23
                        ? 'w-full h-auto max-w-full block object-contain bg-white dark:bg-[#31123B]'
                        : 'w-full h-auto block'
                    }
                  />
                  <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] leading-snug">
                    {step.imageCaption}
                  </figcaption>
                </figure>

                <p className="text-sm sm:text-[15px] text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                  {step.instruction}
                </p>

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
          <AdsterraBanner unit="300x250" placementKey={LEMON_BLUEBERRY_META.subcategorySlug} />
        </div>

        {/* PART 14 — CREAM CHEESE FROSTING & DECORATION GUIDE */}
        <section
          id="cream-cheese-frosting"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              Silky, Tangy &amp; Pipeable · Never Runny
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
              {LEMON_BLUEBERRY_FROSTING_SECTION.heading}
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed max-w-3xl">
              {LEMON_BLUEBERRY_FROSTING_SECTION.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            {LEMON_BLUEBERRY_FROSTING_SECTION.quantities.map((q) => (
              <div
                key={q.label}
                className="rounded-2xl border border-[#EC278F]/25 bg-[#F9DDF2]/35 px-4 py-3 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                  {q.label}
                </p>
                <p className="font-display text-sm font-extrabold text-[#241426] dark:text-[#FDF4FA] mt-0.5">
                  {q.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
            {LEMON_BLUEBERRY_FROSTING_SECTION.points.map((pt) => (
              <div
                key={pt.title}
                className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-1">
                  {pt.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <a
              href="#step-17"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#76127F] hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
            >
              Step 17: Make Frosting
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#step-20"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#76127F] hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
            >
              Step 20: Crumb Coat
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#step-21"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#76127F] hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
            >
              Step 21: Final Frosting
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#step-22"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#76127F] hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
            >
              Step 22: Decorate
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* PART 15 — IMPORTANT TIPS */}
        <section
          id="tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Lightbulb className="h-6 w-6 text-[#EC278F] dark:text-[#F9A8D4]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Important Tips for Moist, Fluffy Lemon Blueberry Cake
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEMON_BLUEBERRY_TIPS.map((tip) => (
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

        {/* PART 16 — STORAGE & FOOD SAFETY (CREAM CHEESE FROSTING) */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Snowflake className="h-6 w-6 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              How to Store Lemon Blueberry Cake Safely
            </h2>
          </div>

          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#EC278F]/25 bg-[#F9DDF2]/35 px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
            <p>{LEMON_BLUEBERRY_STORAGE_NOTE}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEMON_BLUEBERRY_STORAGE.map((item) => (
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
                  {item.guidance}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PART 17 — NUTRITION & CALORIE CALCULATOR (1–20) */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <LemonBlueberryNutritionCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* PART 18 — EXACTLY SEVEN REQUIRED FAQs IN INTERACTIVE ACCORDION */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {LEMON_BLUEBERRY_FAQS.map((faq, idx) => {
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
          <AdsterraBanner unit="320x50" placementKey={LEMON_BLUEBERRY_META.subcategorySlug} />
        </div>

        {/* PART 19 — RELATED RECIPES */}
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
            {LEMON_BLUEBERRY_RELATED_FEATURED.map((featured) => (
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

        {/* PART 20 — PRINT & SHARE */}
        <section
          id="print-share"
          className="scroll-mt-24 no-print rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Print &amp; Share
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Print a clean kitchen copy—including ingredients, 23-step instructions, cream cheese
            frosting guide, storage, and nutrition—or share this Lemon Blueberry Cake recipe.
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

        {/* PART 21 — ABOUT THE AUTHOR */}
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
                  {LEMON_BLUEBERRY_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {LEMON_BLUEBERRY_META.authorRole}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK — <em>Discover Flavours. Create Cravings.</em>{' '}
                — to share clear metric and cup baking guides, practical technique breakdowns, and
                homemade layer cakes with home cooks worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={`mailto:${LEMON_BLUEBERRY_META.authorEmail}`}
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {LEMON_BLUEBERRY_META.authorEmail}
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
