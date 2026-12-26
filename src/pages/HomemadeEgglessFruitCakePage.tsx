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
  Coffee,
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
  Thermometer,
  Users,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {BrandLogo} from '../components/BrandLogo';
import {AdsterraBanner} from '../components/AdsterraBanner';
import {
  HomemadeEgglessFruitGramsToCupsConverter,
  HomemadeEgglessFruitNutritionCalculator,
  HomemadeEgglessFruitServingCalculator,
} from '../components/HomemadeEgglessFruitCakeCalculators';
import {
  HOMEMADE_EGGLESS_FRUIT_EQUIPMENT,
  HOMEMADE_EGGLESS_FRUIT_FAQS,
  HOMEMADE_EGGLESS_FRUIT_FINISHING_IDEAS,
  HOMEMADE_EGGLESS_FRUIT_IMAGES,
  HOMEMADE_EGGLESS_FRUIT_INGREDIENTS,
  HOMEMADE_EGGLESS_FRUIT_META,
  HOMEMADE_EGGLESS_FRUIT_PATH,
  HOMEMADE_EGGLESS_FRUIT_QUICK_JUMP,
  HOMEMADE_EGGLESS_FRUIT_RELATED,
  HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE,
  HOMEMADE_EGGLESS_FRUIT_STEPS,
  HOMEMADE_EGGLESS_FRUIT_STORAGE,
  HOMEMADE_EGGLESS_FRUIT_TIPS,
  HomemadeEgglessFruitEquipmentItem,
  HomemadeEgglessFruitIngredientGroup,
  HomemadeEgglessFruitQuickJumpItem,
  calculateHomemadeEgglessFruitNutrition,
  formatScaledHomemadeEgglessFruitQuantity,
} from '../data/homemadeEgglessFruitCakeArticle';
import {SITE_URL} from '../utils/sitemap';

const INGREDIENT_GROUPS: HomemadeEgglessFruitIngredientGroup[] = [
  'Cake Batter',
  'Mixed Dry Fruits',
  'Nuts',
  'Fruit-Soaking Liquid',
];

function QuickJumpIcon({iconKey}: {iconKey: HomemadeEgglessFruitQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: HomemadeEgglessFruitEquipmentItem['iconKey']}) {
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
    case 'whisk':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'spatula':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'pan':
      return <Circle className={cls} aria-hidden="true" />;
    case 'paper':
      return <FileText className={cls} aria-hidden="true" />;
    case 'rack':
      return <Grid className={cls} aria-hidden="true" />;
    case 'knife':
      return <Layers className={cls} aria-hidden="true" />;
    case 'oven':
      return <Thermometer className={cls} aria-hidden="true" />;
  }
}

export const HomemadeEgglessFruitCakePage: React.FC = () => {
  const [servings, setServings] = useState<number>(HOMEMADE_EGGLESS_FRUIT_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOMEMADE_EGGLESS_FRUIT_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const canonicalUrl = `${SITE_URL}${HOMEMADE_EGGLESS_FRUIT_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${HOMEMADE_EGGLESS_FRUIT_IMAGES.hero}`;

  const baseNutrition = useMemo(
    () => calculateHomemadeEgglessFruitNutrition(HOMEMADE_EGGLESS_FRUIT_META.baseServings).perServing,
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
              name: HOMEMADE_EGGLESS_FRUIT_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/cakes-baking/${HOMEMADE_EGGLESS_FRUIT_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: HOMEMADE_EGGLESS_FRUIT_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: HOMEMADE_EGGLESS_FRUIT_META.title,
          description: HOMEMADE_EGGLESS_FRUIT_META.metaDescription,
          url: canonicalUrl,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: HOMEMADE_EGGLESS_FRUIT_META.authorName,
            url: `${SITE_URL}/about`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: HOMEMADE_EGGLESS_FRUIT_META.publishedDate,
          dateModified: HOMEMADE_EGGLESS_FRUIT_META.lastUpdated,
          prepTime: `PT${HOMEMADE_EGGLESS_FRUIT_META.prepMinutes}M`,
          cookTime: `PT${HOMEMADE_EGGLESS_FRUIT_META.cookMinutes}M`,
          totalTime: `PT${HOMEMADE_EGGLESS_FRUIT_META.totalMinutes}M`,
          recipeYield: `${HOMEMADE_EGGLESS_FRUIT_META.baseServings} slices (one 8-inch deep round fruit cake)`,
          recipeCategory: 'Dessert, Fruit Cakes, Eggless Dry Fruit Cake',
          recipeCuisine: HOMEMADE_EGGLESS_FRUIT_META.cuisine,
          suitableForDiet: 'https://schema.org/VegetarianDiet',
          keywords: [
            HOMEMADE_EGGLESS_FRUIT_META.primaryKeyword,
            ...HOMEMADE_EGGLESS_FRUIT_META.secondaryKeywords,
          ].join(', '),
          recipeIngredient: HOMEMADE_EGGLESS_FRUIT_INGREDIENTS.map((ing) => ing.schemaLine),
          recipeInstructions: HOMEMADE_EGGLESS_FRUIT_STEPS.map((step) => ({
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
              '1 slice (1/12 of plain 8-inch Homemade Eggless Fruit Cake, estimate)',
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
          mainEntity: HOMEMADE_EGGLESS_FRUIT_FAQS.map((faq) => ({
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
      `${HOMEMADE_EGGLESS_FRUIT_META.title} — Ingredients for ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const group of INGREDIENT_GROUPS) {
      lines.push(`${group}:`);
      HOMEMADE_EGGLESS_FRUIT_INGREDIENTS.filter((i) => i.group === group).forEach((ing) => {
        lines.push(`- ${formatScaledHomemadeEgglessFruitQuantity(ing, servings)} ${ing.name}`);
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
          title: HOMEMADE_EGGLESS_FRUIT_META.title,
          text: HOMEMADE_EGGLESS_FRUIT_META.shortSummary,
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
  const encodedTitle = encodeURIComponent(HOMEMADE_EGGLESS_FRUIT_META.title);
  const encodedImage = encodeURIComponent(heroCanonicalUrl);

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <SeoHead
        title={HOMEMADE_EGGLESS_FRUIT_META.seoTitle}
        description={HOMEMADE_EGGLESS_FRUIT_META.metaDescription}
        canonicalPath={HOMEMADE_EGGLESS_FRUIT_PATH}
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
          to={`/recipes/category/cakes-baking/${HOMEMADE_EGGLESS_FRUIT_META.subcategorySlug}`}
          className="hover:text-[#EC278F] transition font-semibold text-[#76127F] dark:text-[#F9A8D4]"
        >
          {HOMEMADE_EGGLESS_FRUIT_META.subcategoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span className="text-[#241426] dark:text-[#FDF4FA] font-semibold">
          Homemade Eggless Fruit Cake
        </span>
      </nav>

      {/* ARTICLE OPENING & DEDICATED UNIQUE HERO PHOTOGRAPH (PART 10) */}
      <header className="mb-8 rounded-[30px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Link
            to={`/recipes/category/cakes-baking/${HOMEMADE_EGGLESS_FRUIT_META.subcategorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-cc-cta px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {HOMEMADE_EGGLESS_FRUIT_META.subcategoryName}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3 py-1 text-xs font-bold text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
            100% Eggless · Alcohol-Free Orange Juice Soak · No Condensed Milk
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#241426] dark:text-[#FDF4FA] leading-[1.15]">
          {HOMEMADE_EGGLESS_FRUIT_META.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
          {HOMEMADE_EGGLESS_FRUIT_META.shortSummary} Baked slowly to a warm golden-brown finish
          with zero rum and zero eggs, it slices cleanly for tea time, family gatherings, and
          festive holidays.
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
              {HOMEMADE_EGGLESS_FRUIT_META.authorName}
            </a>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            Updated: {HOMEMADE_EGGLESS_FRUIT_META.lastUpdated}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {HOMEMADE_EGGLESS_FRUIT_META.difficulty}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Utensils className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {HOMEMADE_EGGLESS_FRUIT_META.dietLabel} · {HOMEMADE_EGGLESS_FRUIT_META.cuisine}
          </span>
        </div>

        {/* Dedicated Separate Hero Photograph — NEVER reused in ingredients, steps, or finishing */}
        <figure className="mt-6 overflow-hidden rounded-[24px] border border-[#76127F]/18 bg-[#FDF6FE] shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
          <img
            src={HOMEMADE_EGGLESS_FRUIT_IMAGES.hero}
            alt={HOMEMADE_EGGLESS_FRUIT_META.heroAlt}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-auto max-w-full block object-contain"
          />
          <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
            Golden-brown 8-inch round Homemade Eggless Fruit Cake crowned with toasted almonds,
            walnuts, cranberries, and raisins beside a thick cut slice revealing evenly distributed
            dried fruits and crunchy nuts inside a soft spiced crumb.
          </figcaption>
        </figure>

        {/* Recipe Metadata Grid — Clear distinction between active prep, soaking, baking & cooling */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              label: 'Active Prep',
              value: `${HOMEMADE_EGGLESS_FRUIT_META.prepMinutes} mins`,
              icon: Clock,
            },
            {label: 'Fruit Soak', value: '30–45 mins*', icon: Droplets},
            {label: 'Bake Time', value: '50–58 mins', icon: Flame},
            {label: 'Active + Bake', value: '1 hr 20 mins', icon: Clock},
            {label: 'Oven Temp', value: '165°C / 325°F', icon: Sparkles},
            {label: 'Yield', value: `${servings} slices`, icon: Users},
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
          *Quick warm orange-juice soak takes 30–45 minutes (or refrigerate 8–12 hours for an
          optional overnight soak). Allow ~75 minutes total cooling before slicing.
        </p>

        {/* Recipe Highlights */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            '100% eggless and alcohol-free—uses fresh orange juice, yogurt, oil, and warm cinnamon-nutmeg spices',
            'Richly loaded with raisins, chopped dates, dried apricots, cranberries, almonds, walnuts, and cashews',
            'Balanced thick spiced batter keeps dried fruit evenly suspended from top to bottom without sinking',
            'Complete 25-step visual guide, dedicated Dry Fruit Soaking Guide, calculators, and all 15 FAQs',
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

      {/* PART 6 — EXACTLY FIVE COMPACT QUICK JUMP OPTIONS */}
      <div className="no-print mb-8 rounded-2xl border border-[#76127F]/14 bg-white/95 p-3.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <nav
          aria-label="Quick jump navigation"
          className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
        >
          {HOMEMADE_EGGLESS_FRUIT_QUICK_JUMP.map((item) => (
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

      {/* PART 5 — ABOUT THIS RECIPE */}
      <section className="mb-8 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          About This Homemade Eggless Fruit Cake
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
          <p>
            A <strong>Homemade Eggless Fruit Cake</strong> brings together the cozy richness of
            plump mixed dried fruits, crunchy toasted nuts, and warm aromatic spices inside a soft,
            moist, completely egg-free and alcohol-free cake crumb. Instead of relying on rum,
            brandy, or weeks of aging, this family-friendly cake plumps golden and dark raisins,
            chopped dates, dried apricots, and cranberries in bright fresh orange juice.
          </p>
          <p>
            Pairing thick plain yogurt, light brown sugar, and neutral vegetable oil produces a
            tender, moist slice that stays soft for days without ever turning dense, brick-hard, or
            soggy. Because the entire batter whisks and folds cleanly in one large bowl by hand,
            even first-time bakers can bake a fragrant, golden centerpiece perfect for afternoon tea
            time, holiday gifting, Christmas tables, and year-round celebrations.
          </p>
        </div>
      </section>

      {/* PART 4 — DEDICATED DRY FRUIT SOAKING GUIDE */}
      <section
        id="dry-fruit-soaking-guide"
        className="mb-8 scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
          <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
          Non-Alcoholic Fruit Preparation Guide
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-4">
          Dry Fruit Soaking Guide (Quick &amp; Refrigerated Methods)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
            <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1.5">
              1. Best Dried Fruits &amp; Uniform Chopping
            </h3>
            <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
              {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.bestFruits}{' '}
              {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.choppingRule}
            </p>
          </div>

          <div className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
            <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1.5">
              2. Exact Non-Alcoholic Liquid Ratio
            </h3>
            <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
              {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.liquidRatio}
            </p>
          </div>

          <div className="rounded-2xl border border-[#76127F]/14 bg-[#FFF6FA] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
            <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#F9A8D4] mb-1.5">
              3. Quick Warm-Soak Method (30–45 Minutes)
            </h3>
            <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
              {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.quickSoakMethod}
            </p>
          </div>

          <div className="rounded-2xl border border-[#76127F]/14 bg-[#FFF6FA] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
            <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#F9A8D4] mb-1.5">
              4. Optional Longer Soak (8–12 Hours — Refrigerated Only)
            </h3>
            <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
              {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.longSoakMethod}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
          <p>
            <strong>Draining Excess Liquid:</strong>{' '}
            {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.drainingRule}
          </p>
          <p>
            <strong>Is Soaking Compulsory?</strong>{' '}
            {HOMEMADE_EGGLESS_FRUIT_SOAKING_GUIDE.optionalNote}
          </p>
        </div>
      </section>

      <div className="space-y-8">
        {/* SERVING CALCULATOR (1–20) */}
        <section id="serving-calculator" className="scroll-mt-24">
          <HomemadeEgglessFruitServingCalculator
            servings={servings}
            onServingsChange={setServings}
            onCopyIngredients={handleCopyIngredients}
            copiedIngredients={copiedIngredients}
          />
        </section>

        {/* GRAMS TO CUPS & OVEN CONVERTER (12 INGREDIENTS) */}
        <section id="grams-to-cups" className="scroll-mt-24">
          <HomemadeEgglessFruitGramsToCupsConverter />
        </section>

        {/* Top-mid Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="320x50" placementKey={HOMEMADE_EGGLESS_FRUIT_META.subcategorySlug} />
        </div>

        {/* PART 7 — INGREDIENTS WITH DEDICATED OVERHEAD FLAT-LAY PHOTOGRAPH */}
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
                (100% eggless, alcohol-free formula for one deep 8-inch round cake pan). Check off
                each item as you measure.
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
              src={HOMEMADE_EGGLESS_FRUIT_IMAGES.ingredients}
              alt={HOMEMADE_EGGLESS_FRUIT_META.ingredientsAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-w-full block object-contain"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
              All measured eggless fruit cake ingredients arranged cleanly on marble: flour, light
              brown sugar, thick plain yogurt, vegetable oil, whole milk, fresh orange juice, mixed
              dried fruits, almonds, walnuts, cashews, warm spices, leaveners, vanilla, and fresh
              orange (zero eggs, zero alcohol).
            </figcaption>
          </figure>

          <div className="space-y-6">
            {INGREDIENT_GROUPS.map((group) => {
              const items = HOMEMADE_EGGLESS_FRUIT_INGREDIENTS.filter((i) => i.group === group);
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
                                  {formatScaledHomemadeEgglessFruitQuantity(ing, servings)}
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

        {/* PART 8 — ESSENTIAL EQUIPMENT */}
        <section
          id="equipment"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Essential Kitchen Equipment
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Only the genuinely necessary everyday baking tools required to soak the fruit, mix the
            egg-free batter cleanly by hand, and bake evenly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HOMEMADE_EGGLESS_FRUIT_EQUIPMENT.map((tool) => (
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

        {/* PART 9 — COMPLETE 25-STEP CHRONOLOGICAL RECIPE WITH 25 UNIQUE PHOTOGRAPHS */}
        <section
          id="instructions"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Step-by-Step Homemade Eggless Fruit Cake Recipe (25-Step Visual Guide)
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Oven temperature:{' '}
              <strong>
                {HOMEMADE_EGGLESS_FRUIT_META.ovenTempCelsius}°C (
                {HOMEMADE_EGGLESS_FRUIT_META.ovenTempFanCelsius}°C fan /{' '}
                {HOMEMADE_EGGLESS_FRUIT_META.ovenTempFahrenheit}°F)
              </strong>{' '}
              · Active prep: <strong>25 minutes</strong> · Quick soak: <strong>30–45 mins</strong> ·
              Bake time: <strong>50–58 minutes</strong> · Pan: {HOMEMADE_EGGLESS_FRUIT_META.panSize}
              .
            </p>
          </div>

          <ol className="space-y-6">
            {HOMEMADE_EGGLESS_FRUIT_STEPS.map((step) => (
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
                          Optional / If Needed
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                      Step {step.stepNumber} — {step.title}
                    </h3>
                  </div>
                </div>

                {/* Unique Matching Step Photograph */}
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

        {/* PART 11 — FRUIT CAKE FINISHING & SERVING IDEAS (PLAIN / ICING SUGAR / NUTS / ACCOMPANIMENTS — NO FROSTING) */}
        <section
          id="finishing-serving-ideas"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
            Classic Serving Without Heavy Frosting
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            Fruit Cake Finishing &amp; Serving Ideas
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6 leading-relaxed">
            This rich homemade dry fruit cake needs no buttercream or whipped cream frosting—its
            spiced caramelized exterior and plump fruit-studded interior are designed to be enjoyed
            plain or with one of these light, classic finishes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HOMEMADE_EGGLESS_FRUIT_FINISHING_IDEAS.map((idea) => (
              <figure
                key={idea.id}
                className="overflow-hidden rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col"
              >
                <div className="px-4 py-2.5 border-b border-[#76127F]/10 dark:border-[#5E286D] bg-white/80 dark:bg-[#31123B]">
                  <h3 className="font-display text-sm font-extrabold text-[#4D075B] dark:text-[#F9A8D4]">
                    {idea.title}
                  </h3>
                </div>
                <img
                  src={idea.image}
                  alt={idea.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-w-full block object-contain"
                />
                <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#241426]/85 dark:text-[#FDF4FA]/85 border-t border-[#76127F]/12 dark:border-[#5E286D] flex-1 leading-relaxed">
                  {idea.description}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Mid-article Adsterra placement */}
        <div className="no-print">
          <AdsterraBanner unit="300x250" placementKey={HOMEMADE_EGGLESS_FRUIT_META.subcategorySlug} />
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
            Important Homemade Eggless Fruit Cake Tips
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {HOMEMADE_EGGLESS_FRUIT_TIPS.map((tip) => (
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

        {/* PART 13 — STORAGE */}
        <section
          id="storage"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Storage &amp; Food Safety
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            How to Store Homemade Eggless Fruit Cake
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Plain Fruit Cake at Room Temperature (2–3 Days)',
                body: HOMEMADE_EGGLESS_FRUIT_STORAGE.plainRoomTemp,
              },
              {
                title: 'Refrigerator Storage (5–7 Days)',
                body: HOMEMADE_EGGLESS_FRUIT_STORAGE.refrigeratorStorage,
              },
              {
                title: 'Plain Cake vs. Perishable Dairy Toppings',
                body: HOMEMADE_EGGLESS_FRUIT_STORAGE.perishableToppingDistinction,
              },
              {
                title: 'Freezing & Airtight Wrapping (2–3 Months)',
                body: HOMEMADE_EGGLESS_FRUIT_STORAGE.freezerAndWrapping,
              },
              {
                title: 'Safe Thawing & Serving',
                body: HOMEMADE_EGGLESS_FRUIT_STORAGE.safeThawing,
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
                Soaked Fruit &amp; Spoilage Check
              </h3>
              <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                {HOMEMADE_EGGLESS_FRUIT_STORAGE.spoilageSigns}
              </p>
            </div>
          </div>
        </section>

        {/* PART 14 — NUTRITION & CALORIE CALCULATOR */}
        <section id="nutrition-calculator" className="scroll-mt-24">
          <HomemadeEgglessFruitNutritionCalculator
            servings={servings}
            onServingsChange={setServings}
          />
        </section>

        {/* PART 15 — EXACTLY 15 PRACTICAL SEO FAQs WITH COMPLETE ANSWERS */}
        <section
          id="faqs"
          className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            Questions &amp; Answers (15 Complete FAQs)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
            Homemade Eggless Fruit Cake FAQs
          </h2>

          <div className="space-y-3">
            {HOMEMADE_EGGLESS_FRUIT_FAQS.map((faq, idx) => {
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
            {HOMEMADE_EGGLESS_FRUIT_RELATED.map((recipe) => (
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
                Print a tidy kitchen copy or share this Homemade Eggless Fruit Cake with family and
                friends.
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
                  {HOMEMADE_EGGLESS_FRUIT_META.authorName}
                </h2>
                <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                  {HOMEMADE_EGGLESS_FRUIT_META.authorRole}
                </p>
              </div>

              <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                Vaishnavi Tomar founded CRAVE &amp; COOK — <em>Discover Flavours. Create Cravings.</em>{' '}
                — to share clear metric and cup baking guides, step-by-step home baking methods, and
                approachable fruit and eggless cakes with readers worldwide.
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
