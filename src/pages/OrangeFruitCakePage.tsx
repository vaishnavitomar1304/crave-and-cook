import React, {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Flame,
  Info,
  Lightbulb,
  ListChecks,
  Mail,
  Printer,
  Scale,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {BrandLogo} from '../components/BrandLogo';
import {AdsterraBanner} from '../components/AdsterraBanner';
import {
  OrangeFruitGramsToCupsConverter,
  OrangeFruitNutritionCalculator,
  OrangeFruitServingCalculator,
} from '../components/OrangeFruitCakeCalculators';
import {
  ORANGE_FRUIT_EQUIPMENT,
  ORANGE_FRUIT_FAQS,
  ORANGE_FRUIT_GLAZE_GUIDE,
  ORANGE_FRUIT_IMAGES,
  ORANGE_FRUIT_INGREDIENTS,
  ORANGE_FRUIT_META,
  ORANGE_FRUIT_PATH,
  ORANGE_FRUIT_QUICK_JUMP,
  ORANGE_FRUIT_RELATED,
  ORANGE_FRUIT_STEPS,
  ORANGE_FRUIT_STORAGE,
  ORANGE_FRUIT_TIPS,
  OrangeFruitIngredientGroup,
  OrangeFruitQuickJumpItem,
  calculateOrangeFruitNutrition,
  formatScaledOrangeQuantity,
} from '../data/orangeFruitCakeArticle';
import {SITE_URL} from '../utils/sitemap';

const INGREDIENT_GROUPS: OrangeFruitIngredientGroup[] = [
  'Cake Ingredients',
  'Optional Mixed Fruit Ingredients',
  'Orange Glaze & Decoration',
];

function QuickJumpIcon({iconKey}: {iconKey: OrangeFruitQuickJumpItem['iconKey']}) {
  switch (iconKey) {
    case 'calculator':
      return <Calculator className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'scale':
      return <Scale className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'list':
      return <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'recipe':
      return <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'nutrition':
      return <Flame className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

export const OrangeFruitCakePage: React.FC = () => {
  const [servings, setServings] = useState<number>(ORANGE_FRUIT_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(ORANGE_FRUIT_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const canonicalUrl = `${SITE_URL}${ORANGE_FRUIT_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${ORANGE_FRUIT_IMAGES.hero}`;

  const baseNutrition = useMemo(
    () => calculateOrangeFruitNutrition(ORANGE_FRUIT_META.baseServings).perServing,
    [],
  );

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/`},
            {'@type': 'ListItem', position: 2, name: 'Recipes', item: `${SITE_URL}/recipes`},
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Cake Recipes',
              item: `${SITE_URL}/recipes/category/cakes-baking`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: ORANGE_FRUIT_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/cakes-baking/${ORANGE_FRUIT_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: ORANGE_FRUIT_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: ORANGE_FRUIT_META.title,
          description: ORANGE_FRUIT_META.metaDescription,
          url: canonicalUrl,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: ORANGE_FRUIT_META.authorName,
            url: `${SITE_URL}/about`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: ORANGE_FRUIT_META.publishedDate,
          dateModified: ORANGE_FRUIT_META.lastUpdated,
          prepTime: `PT${ORANGE_FRUIT_META.prepMinutes}M`,
          cookTime: `PT${ORANGE_FRUIT_META.cookMinutes}M`,
          totalTime: `PT${ORANGE_FRUIT_META.totalMinutes}M`,
          recipeYield: `${ORANGE_FRUIT_META.baseServings} slices (one 8-inch round cake)`,
          recipeCategory: 'Dessert, Fruit Cakes, Citrus Cake',
          recipeCuisine: ORANGE_FRUIT_META.cuisine,
          suitableForDiet: 'https://schema.org/VegetarianDiet',
          keywords: [
            ORANGE_FRUIT_META.primaryKeyword,
            ...ORANGE_FRUIT_META.secondaryKeywords,
          ].join(', '),
          recipeIngredient: ORANGE_FRUIT_INGREDIENTS.map((ing) => ing.schemaLine),
          recipeInstructions: ORANGE_FRUIT_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title,
            text: step.instruction,
            image: `${SITE_URL}${step.image}`,
            url: `${canonicalUrl}#step-${step.stepNumber}`,
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize: '1 slice (1/10 of single 8-inch glazed round orange fruit cake, estimate)',
            calories: `${baseNutrition.calories} calories`,
            proteinContent: `${baseNutrition.proteinG} g`,
            carbohydrateContent: `${baseNutrition.carbsG} g`,
            fatContent: `${baseNutrition.fatG} g`,
            saturatedFatContent: `${baseNutrition.saturatedFatG} g`,
            fiberContent: `${baseNutrition.fibreG} g`,
            sugarContent: `${baseNutrition.sugarG} g`,
            sodiumContent: `${baseNutrition.sodiumMg} mg`,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: ORANGE_FRUIT_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    }),
    [baseNutrition, canonicalUrl, heroCanonicalUrl],
  );

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleCopyIngredients = async () => {
    const lines: string[] = [
      `${ORANGE_FRUIT_META.title} — Ingredients for ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const group of INGREDIENT_GROUPS) {
      lines.push(`${group}:`);
      ORANGE_FRUIT_INGREDIENTS.filter((i) => i.group === group).forEach((ing) => {
        lines.push(`- ${formatScaledOrangeQuantity(ing, servings)} ${ing.name}`);
      });
      lines.push('');
    }
    lines.push(`Full recipe: ${canonicalUrl}`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedIngredients(true);
      window.setTimeout(() => setCopiedIngredients(false), 2400);
    } catch {
      setShareNote('Unable to access clipboard in this browser. Please select and copy manually.');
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
      setShareNote('Please copy the URL from your browser address bar.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: ORANGE_FRUIT_META.title,
          text: ORANGE_FRUIT_META.shortSummary,
          url: canonicalUrl,
        });
      } catch {
        // User dismissed share dialog
      }
    } else {
      await handleCopyLink();
    }
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(ORANGE_FRUIT_META.title);
  const encodedImage = encodeURIComponent(heroCanonicalUrl);

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <SeoHead
        title={ORANGE_FRUIT_META.seoTitle}
        description={ORANGE_FRUIT_META.metaDescription}
        canonicalPath={ORANGE_FRUIT_PATH}
        ogType="article"
        schema={structuredData}
      />

      {/* BREADCRUMB NAVIGATION */}
      <nav
        aria-label="Breadcrumb"
        className="no-print mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[#795D7B] dark:text-[#D9BEDF]"
      >
        <Link to="/" className="hover:text-[#EC278F] transition">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <Link to="/recipes" className="hover:text-[#EC278F] transition">
          Recipes
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <Link to="/recipes/category/cakes-baking" className="hover:text-[#EC278F] transition">
          Cake Recipes
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <Link
          to={`/recipes/category/cakes-baking/${ORANGE_FRUIT_META.subcategorySlug}`}
          className="hover:text-[#EC278F] transition font-semibold text-[#76127F] dark:text-[#F9A8D4]"
        >
          {ORANGE_FRUIT_META.subcategoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span className="text-[#241426] dark:text-[#FDF4FA] font-semibold">
          Orange Fruit Cake
        </span>
      </nav>

      {/* ARTICLE OPENING & DEDICATED SINGLE-ROUND HERO PHOTOGRAPH */}
      <header className="mb-8 rounded-[30px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Link
            to={`/recipes/category/cakes-baking/${ORANGE_FRUIT_META.subcategorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-cc-cta px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {ORANGE_FRUIT_META.subcategoryName}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3 py-1 text-xs font-bold text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
            Single 8-Inch Round Cake · Fresh Oranges &amp; Glaze
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#241426] dark:text-[#FDF4FA] leading-[1.15]">
          {ORANGE_FRUIT_META.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
          {ORANGE_FRUIT_META.shortSummary} Baked in one 8-inch round cake pan using freshly grated
          orange zest, measured fresh orange juice, and optional orange-soaked mixed fruits, every
          golden slice stays soft, fragrant, and effortlessly homemade without any artificial orange
          essence.
        </p>

        {/* Author & Date Row */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#76127F]/12 py-3 text-xs sm:text-sm text-[#795D7B] dark:border-[#5E286D] dark:text-[#D9BEDF]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#4D075B] dark:text-[#FDF4FA]">
            <ChefHat className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
            By{' '}
            <a
              href="#author"
              className="underline decoration-[#EC278F]/50 underline-offset-4 hover:text-[#EC278F]"
            >
              {ORANGE_FRUIT_META.authorName}
            </a>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            Updated: {ORANGE_FRUIT_META.lastUpdated}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {ORANGE_FRUIT_META.difficulty}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Utensils className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {ORANGE_FRUIT_META.diet}
          </span>
        </div>

        {/* Dedicated Separate Single-Round Hero Image — NEVER used as a step image */}
        <figure className="mt-6 overflow-hidden rounded-[24px] border border-[#76127F]/18 bg-[#FDF6FE] shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
          <img
            src={ORANGE_FRUIT_IMAGES.hero}
            alt={ORANGE_FRUIT_META.heroAlt}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-w-full block object-contain"
          />
          <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
            Single round homemade Orange Fruit Cake brushed with glossy fresh orange glaze and
            finished with fresh orange slices, zest curls, and toasted almonds.
          </figcaption>
        </figure>

        {/* Recipe Metadata Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {label: 'Prep Time', value: `${ORANGE_FRUIT_META.prepMinutes} mins`, icon: Clock},
            {label: 'Bake Time', value: '38–45 mins', icon: Flame},
            {label: 'Total Time', value: '1 hr 7 mins', icon: Clock},
            {label: 'Servings', value: `${servings} slices`, icon: Users},
            {label: 'Oven Temp', value: '180°C / 350°F', icon: Sparkles},
            {label: 'Pan Size', value: 'One 8" Round', icon: ShieldCheck},
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3 text-center dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <Icon className="h-4 w-4 mx-auto text-[#EC278F] mb-1" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
                  {stat.label}
                </p>
                <p className="font-mono-tabular text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recipe Highlights */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            'Freshly grated orange zest and freshly squeezed orange juice deliver pure citrus aroma without artificial extract',
            'Single 8-inch round cake pan keeps baking simple, level, and beginner-friendly with no stacking required',
            'Optional orange-soaked mixed dried fruits let you bake either a festive fruit cake or a pure orange sponge',
            'Complete 29-step clean visual guide walking through every action from citrus prep to glossy orange glaze',
          ].map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-2 rounded-xl bg-[#FFF6FA] px-3.5 py-2.5 text-xs sm:text-sm text-[#4D075B] border border-[#76127F]/10 dark:bg-[#260E2E] dark:border-[#5E286D] dark:text-[#F9DDF2]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </header>

      {/* EXACTLY FIVE QUICK JUMP OPTIONS */}
      <div className="no-print mb-8 rounded-2xl border border-[#76127F]/14 bg-white/95 p-3.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B] flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Quick jump navigation" className="flex flex-wrap items-center gap-2">
          {ORANGE_FRUIT_QUICK_JUMP.map((item) => (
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

      {/* ABOUT THIS ORANGE CAKE */}
      <section className="mb-8 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          About This Orange Fruit Cake
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
          <p>
            A truly memorable homemade orange cake gets its perfume from two complementary parts of
            the fresh fruit: <strong>finely grated orange zest</strong>, whose natural essential
            oils infuse the creamed butter during baking, and{' '}
            <strong>measured freshly squeezed orange juice</strong>, which brightens the crumb
            without weighing it down. Pairing <strong>140 g softened butter</strong>,{' '}
            <strong>3 room-temperature eggs</strong>, and alternating additions of sifted flour and
            whole milk yields a golden, tender single round cake that slices cleanly every time.
          </p>
          <p>
            Because everything bakes in <strong>one 8-inch (20 cm) round cake pan</strong> and
            finishes with a 5-minute <strong>glossy fresh orange glaze</strong> rather than heavy
            frosting, this recipe is approachable for beginners and versatile enough for afternoon
            tea, weekend coffee, or holiday gatherings. Fold in the optional orange-soaked mixed
            dried fruits for classic bakery fruit-cake richness, or leave them out for a pure,
            pillowy fresh orange sponge.
          </p>
        </div>
      </section>

      <div className="space-y-8">
        {/* SERVING CALCULATOR (1–20) */}
        <section id="serving-calculator" className="scroll-mt-24">
          <OrangeFruitServingCalculator
            servings={servings}
            onServingsChange={setServings}
            onCopyIngredients={handleCopyIngredients}
            copiedIngredients={copiedIngredients}
          />
        </section>

        {/* GRAMS TO CUPS CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <OrangeFruitGramsToCupsConverter />
        </section>

        {/* Top-mid Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="320x50" placementKey={ORANGE_FRUIT_META.subcategorySlug} />
        </div>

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
                Scaled for{' '}
                <strong className="text-[#76127F] dark:text-[#F9A8D4]">
                  {servings} {servings === 1 ? 'slice' : 'slices'}
                </strong>{' '}
                (one 8-inch round orange fruit cake). Check off items as you measure, or jump to{' '}
                <a href="#step-2" className="font-semibold text-[#EC278F] underline underline-offset-2">
                  Step 2
                </a>{' '}
                for the arranged ingredients photograph.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyIngredients}
              className="no-print bg-cc-cta inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              {copiedIngredients ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copiedIngredients ? 'Copied List' : 'Copy Ingredients'}
            </button>
          </div>

          <div className="space-y-6">
            {INGREDIENT_GROUPS.map((group) => {
              const items = ORANGE_FRUIT_INGREDIENTS.filter((i) => i.group === group);
              return (
                <div key={group}>
                  <h3 className="font-display text-lg font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EC278F]" aria-hidden="true" />
                    {group}
                  </h3>
                  <ul className="space-y-2.5">
                    {items.map((ing) => {
                      const isChecked = !!checkedIds[ing.id];
                      return (
                        <li
                          key={ing.id}
                          className={`rounded-2xl border p-3.5 transition ${
                            isChecked
                              ? 'border-[#EC278F]/30 bg-[#FFF3F9]/80 opacity-75 dark:border-[#EC278F]/40 dark:bg-[#260E2E]/70'
                              : 'border-[#76127F]/12 bg-[#FDF6FE] dark:border-[#5E286D] dark:bg-[#260E2E]'
                          }`}
                        >
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleChecked(ing.id)}
                              className="mt-1 h-4 w-4 rounded accent-[#EC278F] cursor-pointer"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span
                                  className={`font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4] ${
                                    isChecked ? 'line-through' : ''
                                  }`}
                                >
                                  {formatScaledOrangeQuantity(ing, servings)}
                                </span>
                                <span
                                  className={`text-sm sm:text-base font-bold text-[#241426] dark:text-[#FDF4FA] ${
                                    isChecked ? 'line-through' : ''
                                  }`}
                                >
                                  {ing.name}
                                </span>
                              </div>
                              <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5 leading-relaxed">
                                {ing.note}
                              </p>
                            </div>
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

        {/* SHORT ESSENTIAL KITCHEN EQUIPMENT (CONCISE 9-ITEM LIST) */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Essential Kitchen Equipment
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Nine everyday tools needed to bake and glaze one single 8-inch round orange fruit cake.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ORANGE_FRUIT_EQUIPMENT.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-sm sm:text-base font-bold text-[#4D075B] dark:text-[#FDF4FA]">
                  {tool.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 mt-1 leading-relaxed">
                  {tool.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* COMPLETE 29-STEP CHRONOLOGICAL RECIPE WITH CLEAN TEXT-FREE STEP PHOTOGRAPHS */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Orange Fruit Cake Recipe (Complete 29-Step Visual Guide)
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature:{' '}
              <strong>
                {ORANGE_FRUIT_META.ovenTempCelsius}°C ({ORANGE_FRUIT_META.ovenTempFanCelsius}°C fan
                / {ORANGE_FRUIT_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              · Bake time: <strong>38–45 minutes</strong> (toothpick test) · Pan:{' '}
              {ORANGE_FRUIT_META.panSize}.
            </p>
          </div>

          <ol className="space-y-6">
            {ORANGE_FRUIT_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                id={`step-${step.stepNumber}`}
                className="rounded-2xl border border-[#76127F]/15 bg-[#FDF6FE] p-4 sm:p-6 shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                {/* 1. Separate HTML Step Heading OUTSIDE and ABOVE the Photograph */}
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
                      {step.isPreview && (
                        <span className="inline-flex items-center rounded-full bg-[#F9DDF2] px-2.5 py-0.5 text-[11px] font-bold text-[#4D075B] dark:bg-[#5E286D] dark:text-[#FDF4FA]">
                          Recipe Preview
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                      Step {step.stepNumber} — {step.title}
                    </h3>
                  </div>
                </div>

                {/* 2. Clean Text-Free Uncropped Step Photograph Immediately Below Heading */}
                <figure className="w-full mb-4 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-w-full block object-contain bg-white dark:bg-[#31123B]"
                  />
                </figure>

                {/* 3. Full Written Instructions Below Photograph */}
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
          <AdsterraBanner unit="300x250" placementKey={ORANGE_FRUIT_META.subcategorySlug} />
        </div>

        {/* FRESH ORANGE GLAZE & FINISHING GUIDE */}
        <section
          id="orange-glaze"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Glossy Fresh Citrus Finish
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
            Fresh Orange Glaze &amp; Finishing Guide
          </h2>
          <p className="text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed mb-5">
            {ORANGE_FRUIT_GLAZE_GUIDE.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
              <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1">
                Glaze Formula &amp; Timing
              </h3>
              <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                {ORANGE_FRUIT_GLAZE_GUIDE.ingredientsSummary} Ready in{' '}
                <strong>{ORANGE_FRUIT_GLAZE_GUIDE.prepTime}</strong>. Follow{' '}
                <a href="#step-27" className="font-semibold text-[#EC278F] underline underline-offset-2">
                  Step 27
                </a>{' '}
                and{' '}
                <a href="#step-28" className="font-semibold text-[#EC278F] underline underline-offset-2">
                  Step 28
                </a>{' '}
                above for the visual simmering and brushing steps.
              </p>
            </div>

            <div className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
              <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1">
                Ideal Glossy Consistency
              </h3>
              <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                {ORANGE_FRUIT_GLAZE_GUIDE.consistency}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-[#76127F]/14 bg-[#FFF6FA] p-4 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Brushing &amp; Garnish Tip:</strong> {ORANGE_FRUIT_GLAZE_GUIDE.application}
            </p>
          </div>
        </section>

        {/* IMPORTANT RECIPE TIPS */}
        <section
          id="tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Pro Baking Notes
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Important Tips for the Best Homemade Orange Cake
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ORANGE_FRUIT_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA]">
                  {tip.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 mt-1.5 leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STORAGE & FOOD SAFETY */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Freshness &amp; Food Safety
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Storage, Refrigeration &amp; Freezing Guide
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {title: 'Cool Room Temperature Storage', body: ORANGE_FRUIT_STORAGE.roomTemp},
              {title: 'Refrigerator Storage (Best Quality vs. Food Safety)', body: ORANGE_FRUIT_STORAGE.refrigerator},
              {title: 'Freezing Whole Cake or Slices', body: ORANGE_FRUIT_STORAGE.freezer},
              {title: 'Safe Thawing & Keeping the Crumb Soft', body: ORANGE_FRUIT_STORAGE.thawingAndTexture},
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1.5">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}

            <div className="md:col-span-2 rounded-2xl border border-amber-500/35 bg-amber-50/80 p-4 dark:border-amber-400/35 dark:bg-amber-950/30">
              <h3 className="font-display text-base font-bold text-amber-900 dark:text-amber-200 mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Signs of Spoilage
              </h3>
              <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                {ORANGE_FRUIT_STORAGE.spoilageSigns}
              </p>
            </div>
          </div>
        </section>

        {/* NUTRITION & CALORIE CALCULATOR */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <OrangeFruitNutritionCalculator servings={servings} onServingsChange={setServings} />
        </section>

        {/* ALL 10 REQUIRED FAQs */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            Frequently Asked Questions
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Orange Fruit Cake FAQs (10 Essential Answers)
          </h2>

          <div className="space-y-3">
            {ORANGE_FRUIT_FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#76127F]/15 bg-[#FDF6FE] overflow-hidden dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#241426] dark:text-[#FDF4FA]">
                      <span className="font-mono-tabular text-[#EC278F] mr-2">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#76127F] dark:text-[#F9A8D4] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 pt-0 text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed border-t border-[#76127F]/10 dark:border-[#5E286D]">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* RELATED RECIPES */}
        <section id="related-recipes" className="scroll-mt-24 no-print">
          <div className="mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
              Keep Baking with CRAVE &amp; COOK
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Related Fruit &amp; Citrus Homemade Cakes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ORANGE_FRUIT_RELATED.map((recipe) => (
              <Link
                key={recipe.path}
                to={recipe.path}
                className="group rounded-[24px] border border-[#76127F]/14 bg-white/95 overflow-hidden shadow-cc-card hover:-translate-y-0.5 hover:border-[#EC278F]/40 transition flex flex-col dark:border-[#5E286D] dark:bg-[#31123B]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#FDF6FE] dark:bg-[#260E2E]">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-300"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                    {recipe.categoryLabel}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#241426] dark:text-[#FDF4FA] mt-1 group-hover:text-[#76127F] dark:group-hover:text-[#F9A8D4] line-clamp-2">
                    {recipe.title}
                  </h3>
                  <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-1.5 line-clamp-2 flex-1">
                    {recipe.summary}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-[#76127F]/10 dark:border-[#5E286D] flex items-center justify-between text-xs font-semibold text-[#4D075B] dark:text-[#F9DDF2]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
                      {recipe.timeLabel}
                    </span>
                    <span className="text-[#EC278F] group-hover:translate-x-0.5 transition">
                      View Recipe &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* PRINT & SHARE */}
        <section
          id="print-share"
          className="no-print scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                Print or Share This Recipe
              </h2>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                Print a clean recipe card or share this homemade Orange Fruit Cake with friends.
              </p>
            </div>
            <button
              type="button"
              onClick={handlePrint}
              className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print Full Recipe
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              Facebook
            </a>
            <a
              href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedImage}&description=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              Pinterest
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              X (Twitter)
            </a>
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Share
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
                  {ORANGE_FRUIT_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {ORANGE_FRUIT_META.authorRole}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK — <em>Discover Flavours. Create Cravings.</em>{' '}
                — to share clear metric and cup baking guides, practical technique breakdowns, and
                homemade fruit and citrus cakes with home bakers worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href="mailto:craveandcookofficial@gmail.com"
                  className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  craveandcookofficial@gmail.com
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
};
