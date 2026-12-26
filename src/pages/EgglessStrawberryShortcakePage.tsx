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
  Circle,
  Clock,
  Copy,
  Droplets,
  FileText,
  Filter,
  Flame,
  Grid,
  Layers,
  Lightbulb,
  ListChecks,
  Mail,
  Printer,
  Scale,
  Share2,
  ShieldCheck,
  Sparkles,
  Square,
  Users,
  Utensils,
  UtensilsCrossed,
  Zap,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {BrandLogo} from '../components/BrandLogo';
import {AdsterraBanner} from '../components/AdsterraBanner';
import {
  EgglessStrawberryShortcakeGramsToCupsConverter,
  EgglessStrawberryShortcakeNutritionCalculator,
  EgglessStrawberryShortcakeServingCalculator,
} from '../components/EgglessStrawberryShortcakeCalculators';
import {
  EGGLESS_STRAWBERRY_SHORTCAKE_ASSEMBLY_GUIDE,
  EGGLESS_STRAWBERRY_SHORTCAKE_EQUIPMENT,
  EGGLESS_STRAWBERRY_SHORTCAKE_FAQS,
  EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES,
  EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS,
  EGGLESS_STRAWBERRY_SHORTCAKE_META,
  EGGLESS_STRAWBERRY_SHORTCAKE_PATH,
  EGGLESS_STRAWBERRY_SHORTCAKE_QUICK_JUMP,
  EGGLESS_STRAWBERRY_SHORTCAKE_RELATED,
  EGGLESS_STRAWBERRY_SHORTCAKE_STEPS,
  EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE,
  EGGLESS_STRAWBERRY_SHORTCAKE_STRAWBERRY_GUIDE,
  EGGLESS_STRAWBERRY_SHORTCAKE_TIPS,
  EGGLESS_STRAWBERRY_SHORTCAKE_WHIPPED_CREAM_GUIDE,
  EgglessShortcakeEquipmentItem,
  EgglessShortcakeIngredientGroup,
  EgglessShortcakeQuickJumpItem,
  calculateEgglessStrawberryShortcakeNutrition,
  formatScaledEgglessShortcakeQuantity,
} from '../data/egglessStrawberryShortcakeArticle';
import {SITE_URL} from '../utils/sitemap';

const INGREDIENT_GROUPS: EgglessShortcakeIngredientGroup[] = [
  'Eggless Shortcake Biscuits',
  'Fresh Strawberry Filling',
  'Homemade Whipped Cream',
];

function QuickJumpIcon({iconKey}: {iconKey: EgglessShortcakeQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: EgglessShortcakeEquipmentItem['iconKey']}) {
  const cls = 'h-4 w-4 text-[#EC278F] shrink-0';
  switch (iconKey) {
    case 'bowls':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'spoons':
      return <UtensilsCrossed className={cls} aria-hidden="true" />;
    case 'sieve':
      return <Filter className={cls} aria-hidden="true" />;
    case 'pastry':
      return <Layers className={cls} aria-hidden="true" />;
    case 'whisk':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'spatula':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'tray':
      return <Square className={cls} aria-hidden="true" />;
    case 'paper':
      return <FileText className={cls} aria-hidden="true" />;
    case 'cutter':
      return <Circle className={cls} aria-hidden="true" />;
    case 'rack':
      return <Grid className={cls} aria-hidden="true" />;
    case 'mixer':
      return <Zap className={cls} aria-hidden="true" />;
    case 'knife':
      return <UtensilsCrossed className={cls} aria-hidden="true" />;
  }
}

export const EgglessStrawberryShortcakePage: React.FC = () => {
  const [servings, setServings] = useState<number>(EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(EGGLESS_STRAWBERRY_SHORTCAKE_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const canonicalUrl = `${SITE_URL}${EGGLESS_STRAWBERRY_SHORTCAKE_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.hero}`;

  const baseNutrition = useMemo(
    () =>
      calculateEgglessStrawberryShortcakeNutrition(EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings)
        .perServing,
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
              name: EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/cakes-baking/${EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: EGGLESS_STRAWBERRY_SHORTCAKE_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: EGGLESS_STRAWBERRY_SHORTCAKE_META.title,
          description: EGGLESS_STRAWBERRY_SHORTCAKE_META.metaDescription,
          url: canonicalUrl,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: EGGLESS_STRAWBERRY_SHORTCAKE_META.authorName,
            url: `${SITE_URL}/about`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: EGGLESS_STRAWBERRY_SHORTCAKE_META.publishedDate,
          dateModified: EGGLESS_STRAWBERRY_SHORTCAKE_META.lastUpdated,
          prepTime: `PT${EGGLESS_STRAWBERRY_SHORTCAKE_META.prepMinutes}M`,
          cookTime: `PT${EGGLESS_STRAWBERRY_SHORTCAKE_META.cookMinutes}M`,
          totalTime: `PT${EGGLESS_STRAWBERRY_SHORTCAKE_META.totalMinutes}M`,
          recipeYield: `${EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings} eggless strawberry shortcakes`,
          recipeCategory: 'Dessert, Fruit Cakes, Eggless Strawberry Shortcake',
          recipeCuisine: EGGLESS_STRAWBERRY_SHORTCAKE_META.cuisine,
          suitableForDiet: 'https://schema.org/VegetarianDiet',
          keywords: [
            EGGLESS_STRAWBERRY_SHORTCAKE_META.primaryKeyword,
            ...EGGLESS_STRAWBERRY_SHORTCAKE_META.secondaryKeywords,
          ].join(', '),
          recipeIngredient: EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS.map((ing) => ing.schemaLine),
          recipeInstructions: EGGLESS_STRAWBERRY_SHORTCAKE_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title,
            text: step.instruction,
            image: `${SITE_URL}${step.image}`,
            url: `${canonicalUrl}#step-${step.stepNumber}`,
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize:
              '1 assembled Easy Eggless Strawberry Shortcake (biscuit, fresh strawberries & whipped cream, estimate)',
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
          mainEntity: EGGLESS_STRAWBERRY_SHORTCAKE_FAQS.map((faq) => ({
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
      `${EGGLESS_STRAWBERRY_SHORTCAKE_META.title} — Ingredients for ${servings} ${
        servings === 1 ? 'shortcake' : 'shortcakes'
      }`,
      '',
    ];
    for (const group of INGREDIENT_GROUPS) {
      lines.push(`${group}:`);
      EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS.filter((i) => i.group === group).forEach((ing) => {
        lines.push(`- ${formatScaledEgglessShortcakeQuantity(ing, servings)} ${ing.name}`);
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
          title: EGGLESS_STRAWBERRY_SHORTCAKE_META.title,
          text: EGGLESS_STRAWBERRY_SHORTCAKE_META.shortSummary,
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
  const encodedTitle = encodeURIComponent(EGGLESS_STRAWBERRY_SHORTCAKE_META.title);
  const encodedImage = encodeURIComponent(heroCanonicalUrl);

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <SeoHead
        title={EGGLESS_STRAWBERRY_SHORTCAKE_META.seoTitle}
        description={EGGLESS_STRAWBERRY_SHORTCAKE_META.metaDescription}
        canonicalPath={EGGLESS_STRAWBERRY_SHORTCAKE_PATH}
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
          to={`/recipes/category/cakes-baking/${EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategorySlug}`}
          className="hover:text-[#EC278F] transition font-semibold text-[#76127F] dark:text-[#F9A8D4]"
        >
          {EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span className="text-[#241426] dark:text-[#FDF4FA] font-semibold">
          Easy Eggless Strawberry Shortcake
        </span>
      </nav>

      {/* ARTICLE OPENING & DEDICATED HERO PHOTOGRAPH */}
      <header className="mb-8 rounded-[30px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Link
            to={`/recipes/category/cakes-baking/${EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-cc-cta px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategoryName}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3 py-1 text-xs font-bold text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
            100% Eggless · Biscuit-Style Shortcake · Fresh Strawberries &amp; Whipped Cream
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#241426] dark:text-[#FDF4FA] leading-[1.15]">
          {EGGLESS_STRAWBERRY_SHORTCAKE_META.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
          {EGGLESS_STRAWBERRY_SHORTCAKE_META.shortSummary} Built on a balanced egg-free cold-butter
          biscuit dough rather than sponge cake, every tall golden biscuit splits cleanly for bright
          sugared berries and silky cream.
        </p>

        {/* Author, Cuisine, Difficulty, Diet & Updated Date */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#76127F]/12 py-3 text-xs sm:text-sm text-[#795D7B] dark:border-[#5E286D] dark:text-[#D9BEDF]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#4D075B] dark:text-[#FDF4FA]">
            <ChefHat className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
            By{' '}
            <a
              href="#author"
              className="underline decoration-[#EC278F]/50 underline-offset-4 hover:text-[#EC278F]"
            >
              {EGGLESS_STRAWBERRY_SHORTCAKE_META.authorName}
            </a>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            Updated: {EGGLESS_STRAWBERRY_SHORTCAKE_META.lastUpdated}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {EGGLESS_STRAWBERRY_SHORTCAKE_META.difficulty}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Utensils className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {EGGLESS_STRAWBERRY_SHORTCAKE_META.dietLabel} ·{' '}
            {EGGLESS_STRAWBERRY_SHORTCAKE_META.cuisine}
          </span>
        </div>

        {/* Dedicated Separate Hero Photograph */}
        <figure className="mt-6 overflow-hidden rounded-[24px] border border-[#76127F]/18 bg-[#FDF6FE] shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
          <img
            src={EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.hero}
            alt={EGGLESS_STRAWBERRY_SHORTCAKE_META.heroAlt}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-w-full block object-contain"
          />
          <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
            Classic biscuit-style Easy Eggless Strawberry Shortcake: tall golden flaky buttermilk
            biscuit split and filled with freshly whipped vanilla cream and glossy macerated fresh
            strawberries.
          </figcaption>
        </figure>

        {/* Recipe Metadata Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              label: 'Active Prep',
              value: `${EGGLESS_STRAWBERRY_SHORTCAKE_META.prepMinutes} mins`,
              icon: Clock,
            },
            {label: 'Berry Rest', value: '20–30 mins*', icon: Droplets},
            {label: 'Bake Time', value: '14–17 mins', icon: Flame},
            {label: 'Total Time', value: '45 mins', icon: Clock},
            {label: 'Oven Temp', value: '200°C / 400°F', icon: Sparkles},
            {label: 'Yield', value: `${servings} shortcakes`, icon: Users},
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
        <p className="mt-2.5 text-[11px] text-[#795D7B] dark:text-[#D9BEDF] text-center">
          *Strawberries macerate passively while you cut and bake the eggless biscuits. Cool baked
          biscuits completely (~15–20 mins) before layering with cold whipped cream.
        </p>

        {/* Recipe Highlights */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            'Authentic biscuit-style strawberry shortcake—tender, flaky golden buttermilk biscuits, never a sponge cake',
            '100% egg-free formula powered by very cold butter, cold buttermilk, and fresh double-acting baking powder',
            'Bright fresh macerated strawberries and airy soft-to-medium peak homemade vanilla whipped cream',
            'Complete 29-step visual guide, Strawberry & Whipped Cream guides, calculators, and all 10 FAQs',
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

      {/* EXACTLY FIVE COMPACT QUICK JUMP OPTIONS */}
      <div className="no-print mb-8 rounded-2xl border border-[#76127F]/14 bg-white/95 p-3.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <nav
          aria-label="Quick jump navigation"
          className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
        >
          {EGGLESS_STRAWBERRY_SHORTCAKE_QUICK_JUMP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            >
              <QuickJumpIcon iconKey={item.iconKey} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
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

      {/* PART 3 — ABOUT THIS RECIPE */}
      <section className="mb-8 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          About This Easy Eggless Strawberry Shortcake
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
          <p>
            An authentic <strong>Eggless Strawberry Shortcake</strong> is all about three classic
            elements working in fresh contrast: tall, tender, lightly sweetened golden biscuits,
            juicy macerated fresh strawberries, and clouds of cool homemade vanilla whipped cream.
            Unlike sponge-style strawberry cakes, traditional biscuit-style shortcakes naturally need
            zero eggs—relying instead on cold cubed butter, cold buttermilk, and fresh double-acting
            baking powder for flaky height and melt-in-the-mouth tenderness.
          </p>
          <p>
            Because each component comes together with simple pantry staples and basic kitchen tools,
            this recipe is approachable for beginners while delivering bakery-worthy results for
            weekend brunches, summer gatherings, Mother’s Day tables, and effortless family desserts.
            Follow the step-by-step cold-butter technique and assemble just before serving so every
            forkful balances crisp golden biscuit edges with cool cream and bright ruby berries.
          </p>
        </div>
      </section>

      <div className="space-y-8">
        {/* SERVING CALCULATOR (1–20 SHORTCAKES) */}
        <section id="serving-calculator" className="scroll-mt-24">
          <EgglessStrawberryShortcakeServingCalculator
            servings={servings}
            onServingsChange={setServings}
            onCopyIngredients={handleCopyIngredients}
            copiedIngredients={copiedIngredients}
          />
        </section>

        {/* GRAMS TO CUPS & OVEN CONVERTER */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <EgglessStrawberryShortcakeGramsToCupsConverter />
        </section>

        {/* Top-mid Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner
            unit="320x50"
            placementKey={EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategorySlug}
          />
        </div>

        {/* INGREDIENTS WITH DEDICATED OVERHEAD FLAT-LAY PHOTOGRAPH */}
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
                  {servings} {servings === 1 ? 'shortcake' : 'shortcakes'}
                </strong>{' '}
                (100% egg-free biscuit-style formula). Check off each item as you measure.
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

          {/* Dedicated Overhead Ingredients Flat-Lay Photograph */}
          <figure className="mb-6 overflow-hidden rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E]">
            <img
              src={EGGLESS_STRAWBERRY_SHORTCAKE_IMAGES.ingredients}
              alt={EGGLESS_STRAWBERRY_SHORTCAKE_META.ingredientsAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-w-full block object-contain"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
              All measured Easy Eggless Strawberry Shortcake ingredients arranged cleanly on marble:
              all-purpose flour, cold cubed butter, cold buttermilk, granulated sugar, sifted
              powdered sugar, baking powder, salt, heavy whipping cream, vanilla extract, and fresh
              ripe strawberries (100% eggless).
            </figcaption>
          </figure>

          <div className="space-y-6">
            {INGREDIENT_GROUPS.map((group) => {
              const items = EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS.filter(
                (i) => i.group === group,
              );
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
                                  {formatScaledEgglessShortcakeQuantity(ing, servings)}
                                </span>
                                <span
                                  className={`text-sm sm:text-base font-bold text-[#241426] dark:text-[#FDF4FA] ${
                                    isChecked ? 'line-through' : ''
                                  }`}
                                >
                                  {ing.name}
                                </span>
                                {ing.optional && (
                                  <span className="rounded-full bg-[#F9DDF2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4D075B] dark:bg-[#5E286D] dark:text-[#FDF4FA]">
                                    Optional
                                  </span>
                                )}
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

        {/* PART 6 — ESSENTIAL KITCHEN EQUIPMENT */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Essential Kitchen Equipment
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Only the genuinely necessary everyday baking tools needed to prepare the macerated
            strawberries, flaky eggless biscuits, and homemade whipped cream cleanly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EGGLESS_STRAWBERRY_SHORTCAKE_EQUIPMENT.map((tool) => (
              <div
                key={tool.name}
                className="flex items-start gap-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#76127F]/15 shadow-xs dark:bg-[#31123B] dark:border-[#5E286D]">
                  <EquipmentIcon iconKey={tool.iconKey} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#4D075B] dark:text-[#FDF4FA]">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-[#241426]/85 dark:text-[#FDF4FA]/85 mt-0.5 leading-relaxed">
                    {tool.purpose}
                  </p>
                  <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                    <strong>Alternative:</strong> {tool.alternative}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PART 7 — COMPLETE 29-STEP CHRONOLOGICAL VISUAL GUIDE */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Easy Eggless Strawberry Shortcake Recipe (29-Step Visual Guide)
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature:{' '}
              <strong>
                {EGGLESS_STRAWBERRY_SHORTCAKE_META.ovenTempCelsius}°C (
                {EGGLESS_STRAWBERRY_SHORTCAKE_META.ovenTempFanCelsius}°C fan /{' '}
                {EGGLESS_STRAWBERRY_SHORTCAKE_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              · Active prep: <strong>25 minutes</strong> · Strawberry rest:{' '}
              <strong>20–30 minutes</strong> · Bake time: <strong>14–17 minutes</strong> · Cutter:{' '}
              <strong>7 cm (2.75-inch) round</strong>.
            </p>
          </div>

          <ol className="space-y-6">
            {EGGLESS_STRAWBERRY_SHORTCAKE_STEPS.map((step) => (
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
                      Step {step.stepNumber} — {step.title}
                    </h3>
                  </div>
                </div>

                <figure className="w-full max-w-2xl mx-auto mb-4 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-w-full block object-contain bg-white dark:bg-[#31123B]"
                  />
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

        {/* PART 9 — FRESH STRAWBERRY FILLING GUIDE (DEDICATED SEPARATE PHOTOGRAPH) */}
        <section
          id="fresh-strawberry-filling-guide"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            Fresh Fruit Technique
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-4">
            Fresh Strawberry Filling Guide
          </h2>

          <figure className="w-full max-w-2xl mx-auto mb-6 overflow-hidden rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E]">
            <img
              src={EGGLESS_STRAWBERRY_SHORTCAKE_STRAWBERRY_GUIDE.photo.image}
              alt={EGGLESS_STRAWBERRY_SHORTCAKE_STRAWBERRY_GUIDE.photo.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-w-full block object-contain"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
              {EGGLESS_STRAWBERRY_SHORTCAKE_STRAWBERRY_GUIDE.photo.caption}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EGGLESS_STRAWBERRY_SHORTCAKE_STRAWBERRY_GUIDE.sections.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PART 10 — HOMEMADE WHIPPED CREAM GUIDE (3 DEDICATED SEPARATE PHOTOGRAPHS) */}
        <section
          id="homemade-whipped-cream-guide"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Silky Pillowy Topping Guide
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Homemade Whipped Cream Guide
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6 leading-relaxed">
            Lightly sweetened vanilla whipped cream ties the flaky eggless biscuit and ruby berries
            together. Follow these three visual checkpoints for smooth soft-to-medium peaks every
            time.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {EGGLESS_STRAWBERRY_SHORTCAKE_WHIPPED_CREAM_GUIDE.photos.map((photo) => (
              <figure
                key={photo.id}
                className="overflow-hidden rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col"
              >
                <div className="px-4 py-2.5 border-b border-[#76127F]/10 dark:border-[#5E286D] bg-white/80 dark:bg-[#31123B]">
                  <h3 className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#F9A8D4]">
                    {photo.title}
                  </h3>
                </div>
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-w-full block object-contain"
                />
                <figcaption className="px-4 py-3 text-xs text-[#241426]/85 dark:text-[#FDF4FA]/85 border-t border-[#76127F]/12 dark:border-[#5E286D] flex-1 leading-relaxed">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EGGLESS_STRAWBERRY_SHORTCAKE_WHIPPED_CREAM_GUIDE.points.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-[#76127F]/14 bg-[#FFF6FA] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#F9A8D4] mb-1.5">
                  {point.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                  {point.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PART 11 — ASSEMBLY & SERVING */}
        <section
          id="assembly-serving"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Layering Order for Best Texture
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-4">
            How to Assemble &amp; Serve Eggless Strawberry Shortcake
          </h2>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
            {EGGLESS_STRAWBERRY_SHORTCAKE_ASSEMBLY_GUIDE.orderedSteps.map((stepText, idx) => (
              <li
                key={stepText}
                className="flex items-start gap-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cc-cta font-mono-tabular text-xs font-extrabold text-white">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                  {stepText}
                </p>
              </li>
            ))}
          </ol>

          <div className="rounded-2xl border border-[#EC278F]/25 bg-[#FFF6FA] p-4 text-xs sm:text-sm text-[#4D075B] dark:border-[#EC278F]/40 dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
            <strong>Best Serving Timing:</strong>{' '}
            {EGGLESS_STRAWBERRY_SHORTCAKE_ASSEMBLY_GUIDE.timingNote}
          </div>
        </section>

        {/* Mid-article Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner
            unit="300x250"
            placementKey={EGGLESS_STRAWBERRY_SHORTCAKE_META.subcategorySlug}
          />
        </div>

        {/* PART 12 — IMPORTANT TIPS */}
        <section
          id="tips"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Pro Baking Tips
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Important Eggless Strawberry Shortcake Tips
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {EGGLESS_STRAWBERRY_SHORTCAKE_TIPS.map((tip) => (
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

        {/* PART 13 — STORAGE & FOOD SAFETY */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Storage &amp; Food Safety
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            How to Store Eggless Strawberry Shortcake (All Components)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: '1. Unbaked Biscuit Dough / Cut Biscuits',
                body: EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE.unbakedDough,
              },
              {
                title: '2. Baked Plain Shortcake Biscuits',
                body: EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE.bakedBiscuits,
              },
              {
                title: '3. Macerated Fresh Strawberry Filling',
                body: EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE.strawberryFilling,
              },
              {
                title: '4. Homemade Whipped Cream',
                body: EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE.whippedCream,
              },
              {
                title: '5. Assembled Strawberry Shortcake (Food Safety vs. Texture)',
                body: EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE.assembledShortcake,
              },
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

            <div className="rounded-2xl border border-amber-500/35 bg-amber-50/80 p-4 dark:border-amber-400/35 dark:bg-amber-950/30">
              <h3 className="font-display text-base font-bold text-amber-900 dark:text-amber-200 mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Dairy &amp; Fresh Fruit Food Safety Check
              </h3>
              <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                {EGGLESS_STRAWBERRY_SHORTCAKE_STORAGE.spoilageCheck}
              </p>
            </div>
          </div>
        </section>

        {/* PART 14 — NUTRITION & CALORIE CALCULATOR */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <EgglessStrawberryShortcakeNutritionCalculator
            servings={servings}
            onServingsChange={setServings}
          />
        </section>

        {/* PART 15 — EXACTLY 10 VERBATIM SEO FAQs WITH COMPLETE ANSWERS */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            Questions &amp; Answers (10 Complete FAQs)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Easy Eggless Strawberry Shortcake FAQs
          </h2>

          <div className="space-y-3">
            {EGGLESS_STRAWBERRY_SHORTCAKE_FAQS.map((faq, idx) => {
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

        {/* PART 16 — RELATED RECIPES */}
        <section id="related-recipes" className="scroll-mt-24 no-print">
          <div className="mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
              Keep Baking with CRAVE &amp; COOK
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Related Fruit &amp; Eggless Cakes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EGGLESS_STRAWBERRY_SHORTCAKE_RELATED.map((recipe) => (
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                      {recipe.categoryLabel}
                    </span>
                    <span className="rounded-full bg-[#FDF6FE] border border-[#76127F]/15 px-2 py-0.5 text-[10px] font-bold text-[#4D075B] dark:bg-[#260E2E] dark:border-[#5E286D] dark:text-[#F9DDF2]">
                      {recipe.difficultyLabel}
                    </span>
                  </div>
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

        {/* PART 17 — PRINT & SHARE */}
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
                Print a tidy kitchen copy or share this Easy Eggless Strawberry Shortcake with
                family and friends.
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
            <p
              className="mt-3 text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4]"
              role="status"
            >
              {shareNote}
            </p>
          )}
        </section>

        {/* AUTHOR */}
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
                  {EGGLESS_STRAWBERRY_SHORTCAKE_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {EGGLESS_STRAWBERRY_SHORTCAKE_META.authorRole}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK —{' '}
                <em>Discover Flavours. Create Cravings.</em> — to share clear metric and cup baking
                guides, step-by-step home baking methods, and approachable fruit and eggless
                desserts with readers worldwide.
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
