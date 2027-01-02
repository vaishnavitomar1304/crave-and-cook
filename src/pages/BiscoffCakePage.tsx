import React, {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  Calendar,
  Check,
  ChefHat,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Flame,
  Grid,
  Languages,
  Layers,
  Lightbulb,
  Link2,
  ListChecks,
  Package,
  Printer,
  Scale,
  Share2,
  Sparkles,
  Thermometer,
  Users,
  Utensils,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {RecipeRatingSection} from '../components/RecipeRatingSection';
import {AuthorProfileCard} from '../components/AuthorProfileCard';
import {deriveRecipeIdFromPath} from '../utils/recipeSchema';
import {
  BiscoffGramsToCupsConverter,
  BiscoffNutritionCalculator,
  BiscoffServingCalculator,
} from '../components/BiscoffCakeCalculators';
import {
  BISCOFF_BAKING_TIPS,
  BISCOFF_CAKE_ABOUT,
  BISCOFF_CAKE_FAQS,
  BISCOFF_CAKE_IMAGES,
  BISCOFF_CAKE_INGREDIENTS,
  BISCOFF_CAKE_META,
  BISCOFF_CAKE_PATH,
  BISCOFF_CAKE_STEPS,
  BISCOFF_EQUIPMENT,
  BISCOFF_FROSTING_SECTION,
  BISCOFF_INGREDIENT_GROUPS,
  BISCOFF_QUICK_JUMP,
  BISCOFF_RELATED_CAKES,
  BISCOFF_STORAGE,
  BiscoffCakeLang,
  BiscoffEquipmentItem,
  BiscoffQuickJumpItem,
  calculateBiscoffNutrition,
  formatScaledBiscoffQuantity,
} from '../data/biscoffCakeArticle';
import {SITE_URL} from '../utils/sitemap';

function QuickJumpIcon({iconKey}: {iconKey: BiscoffQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: BiscoffEquipmentItem['iconKey']}) {
  const cls = 'h-4 w-4 text-[#EC278F] shrink-0';
  switch (iconKey) {
    case 'tins':
      return <Layers className={cls} aria-hidden="true" />;
    case 'mixer':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'bowl':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'rack':
      return <Grid className={cls} aria-hidden="true" />;
    case 'spatula':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'piping':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export const BiscoffCakePage: React.FC = () => {
  const [lang, setLang] = useState<BiscoffCakeLang>('en');
  const [servings, setServings] = useState<number>(BISCOFF_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(BISCOFF_CAKE_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isHi = lang === 'hi';
  const canonicalUrl = `${SITE_URL}${BISCOFF_CAKE_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${BISCOFF_CAKE_IMAGES.hero}`;

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(BISCOFF_CAKE_META.title);
  const encodedMedia = encodeURIComponent(heroCanonicalUrl);

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${BISCOFF_CAKE_META.title} ${canonicalUrl}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedMedia}&description=${encodedTitle}`,
    x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
  };

  const baseNutrition = useMemo(
    () => calculateBiscoffNutrition(BISCOFF_CAKE_META.baseServings).perServing,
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
            {
              '@type': 'ListItem',
              position: 2,
              name: BISCOFF_CAKE_META.categoryName,
              item: `${SITE_URL}/recipes/category/${BISCOFF_CAKE_META.categorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: BISCOFF_CAKE_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/${BISCOFF_CAKE_META.categorySlug}/${BISCOFF_CAKE_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: BISCOFF_CAKE_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: BISCOFF_CAKE_META.title,
          description: BISCOFF_CAKE_META.metaDescription,
          url: canonicalUrl,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: BISCOFF_CAKE_META.authorName,
            url: `${SITE_URL}/about-us`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: BISCOFF_CAKE_META.publishedDate,
          dateModified: BISCOFF_CAKE_META.lastUpdated,
          prepTime: `PT${BISCOFF_CAKE_META.prepMinutes}M`,
          cookTime: `PT${BISCOFF_CAKE_META.cookMinutes}M`,
          totalTime: `PT${BISCOFF_CAKE_META.totalMinutes}M`,
          recipeYield: `${BISCOFF_CAKE_META.baseServings} slices`,
          recipeCategory: BISCOFF_CAKE_META.subcategoryName,
          recipeCuisine: BISCOFF_CAKE_META.cuisine,
          keywords: BISCOFF_CAKE_META.keywords.join(', '),
          recipeIngredient: BISCOFF_CAKE_INGREDIENTS.map(
            (ing) =>
              `${formatScaledBiscoffQuantity(ing, BISCOFF_CAKE_META.baseServings, 'en')} ${ing.name.en}${ing.note ? ` (${ing.note.en})` : ''}`,
          ),
          recipeInstructions: BISCOFF_CAKE_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title.en,
            text: step.instruction.en,
            ...(step.image ? {image: `${SITE_URL}${step.image}`} : {}),
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize: '1 slice (1/12th of 2-layer 8-inch frosted cake)',
            calories: `${baseNutrition.calories} calories`,
            proteinContent: `${baseNutrition.protein} g`,
            carbohydrateContent: `${baseNutrition.carbohydrates} g`,
            fatContent: `${baseNutrition.totalFat} g`,
            saturatedFatContent: `${baseNutrition.saturatedFat} g`,
            fiberContent: `${baseNutrition.fibre} g`,
            sugarContent: `${baseNutrition.sugar} g`,
            sodiumContent: `${baseNutrition.sodium} mg`,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: BISCOFF_CAKE_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question.en,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer.en,
            },
          })),
        },
      ],
    }),
    [baseNutrition, canonicalUrl, heroCanonicalUrl],
  );

  const toggleIngredient = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleCopyIngredients = async () => {
    const titleLine = isHi
      ? `${BISCOFF_CAKE_META.titleHi} — सामग्री (${servings} स्लाइस)`
      : `${BISCOFF_CAKE_META.title} — Ingredients (${servings} ${servings === 1 ? 'slice' : 'slices'})`;
    const lines = BISCOFF_CAKE_INGREDIENTS.map((ing) => {
      const qty = formatScaledBiscoffQuantity(ing, servings, lang);
      const name = isHi ? ing.name.hi : ing.name.en;
      return `• ${qty} ${name}`;
    });
    try {
      await navigator.clipboard.writeText([titleLine, ...lines].join('\n'));
      setCopiedIngredients(true);
      window.setTimeout(() => setCopiedIngredients(false), 2000);
    } catch {
      setCopiedIngredients(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: BISCOFF_CAKE_META.title,
          text: BISCOFF_CAKE_META.shortSummary,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback below
      }
    }
    await handleCopyLink();
  };

  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 min-w-0">
      <SeoHead
        title={isHi ? BISCOFF_CAKE_META.seoTitleHi : BISCOFF_CAKE_META.seoTitle}
        description={
          isHi ? BISCOFF_CAKE_META.metaDescriptionHi : BISCOFF_CAKE_META.metaDescription
        }
        canonicalPath={BISCOFF_CAKE_PATH}
        ogImage={BISCOFF_CAKE_IMAGES.hero}
        ogType="article"
        schema={structuredData}
      />

      {/* Breadcrumbs + Compact English / हिंदी Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
        >
          <Link to="/" className="hover:text-[#EC278F] transition-colors">
            {isHi ? 'होम' : 'Home'}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          <Link
            to={`/recipes/category/${BISCOFF_CAKE_META.categorySlug}`}
            className="hover:text-[#EC278F] transition-colors"
          >
            {isHi ? BISCOFF_CAKE_META.categoryNameHi : BISCOFF_CAKE_META.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          <Link
            to={`/recipes/category/${BISCOFF_CAKE_META.categorySlug}/${BISCOFF_CAKE_META.subcategorySlug}`}
            className="font-medium text-[#64257E] dark:text-[#f472b6] hover:underline"
          >
            {isHi ? BISCOFF_CAKE_META.subcategoryNameHi : BISCOFF_CAKE_META.subcategoryName}
          </Link>
        </nav>

        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center gap-1 rounded-xl border border-[#64257E]/25 bg-white dark:bg-[#1a122a] p-1 shadow-xs print:hidden"
        >
          <Languages
            className="h-3.5 w-3.5 text-[#64257E] dark:text-[#f472b6] ml-1.5 mr-0.5"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              !isHi
                ? 'bg-[#64257E] text-white'
                : 'text-gray-700 dark:text-gray-300 hover:text-[#EC278F]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              isHi
                ? 'bg-[#EC278F] text-white'
                : 'text-gray-700 dark:text-gray-300 hover:text-[#EC278F]'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Header — Exact Supplied H1 */}
      <header className="mb-6">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1f1235] dark:text-white leading-tight [text-wrap:balance]">
          {isHi ? BISCOFF_CAKE_META.titleHi : BISCOFF_CAKE_META.title}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
          {isHi ? BISCOFF_CAKE_META.shortSummaryHi : BISCOFF_CAKE_META.shortSummary}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
          <span>
            {isHi ? 'लेखिका:' : 'By'}{' '}
            <Link
              to="/about-us"
              className="font-semibold text-[#64257E] dark:text-[#f472b6] hover:underline"
            >
              {BISCOFF_CAKE_META.authorName}
            </Link>
          </span>
          <span aria-hidden="true" className="text-gray-300 dark:text-white/20">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
            {isHi ? 'अपडेट:' : 'Updated:'} {BISCOFF_CAKE_META.lastUpdated}
          </span>
          <span aria-hidden="true" className="text-gray-300 dark:text-white/20">
            ·
          </span>
          <span>{isHi ? BISCOFF_CAKE_META.cuisineHi : BISCOFF_CAKE_META.cuisine}</span>
          <span aria-hidden="true" className="text-gray-300 dark:text-white/20">
            ·
          </span>
          <span>{isHi ? BISCOFF_CAKE_META.dietaryLabelHi : BISCOFF_CAKE_META.dietaryLabel}</span>
        </div>

        {/* Print & Full Share Toolbar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#64257E] hover:bg-[#EC278F] text-white px-3 py-1.5 text-xs font-semibold transition-colors"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'रेसिपी प्रिंट करें' : 'Print Recipe'}
          </button>
          <a
            href={shareLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            Facebook
          </a>
          <a
            href={shareLinks.pinterest}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            Pinterest
          </a>
          <a
            href={shareLinks.x}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            X
          </a>
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            {copiedLink ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copiedLink
              ? isHi
                ? 'लिंक कॉपी हुआ'
                : 'Link Copied'
              : isHi
                ? 'लिंक कॉपी करें'
                : 'Copy Link'}
          </button>
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'शेयर' : 'Share'}
          </button>
        </div>
      </header>

      {/* Hero Photo — Strictly 16:9 Landscape */}
      <figure className="mb-6 overflow-hidden rounded-2xl border border-gray-200/80 dark:border-white/10 bg-gray-100 dark:bg-[#161024] shadow-sm">
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={BISCOFF_CAKE_IMAGES.hero}
            alt={isHi ? BISCOFF_CAKE_META.heroAlt.hi : BISCOFF_CAKE_META.heroAlt.en}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      {/* Master Timing & Oven Temperature Strip (Zero Double-Counting) */}
      <section
        aria-label={isHi ? 'रेसिपी समय और तापमान' : 'Recipe timing and temperature overview'}
        className="mb-6 rounded-2xl border border-[#64257E]/15 bg-[#faf5fc] dark:bg-[#161024] p-4"
      >
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'तैयारी' : 'Prep Time'}
            </span>
            <span className="mt-0.5 text-sm font-bold tabular-nums text-[#1f1235] dark:text-white">
              {BISCOFF_CAKE_META.prepMinutes} {isHi ? 'मिनट' : 'mins'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Flame className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'बेकिंग' : 'Bake Time'}
            </span>
            <span className="mt-0.5 text-sm font-bold tabular-nums text-[#1f1235] dark:text-white">
              {BISCOFF_CAKE_META.cookMinutes} {isHi ? 'मिनट' : 'mins'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#64257E] dark:text-[#f472b6]" aria-hidden="true" />
              {isHi ? 'ठंडा + असेंबली' : 'Cool & Assemble'}
            </span>
            <span className="mt-0.5 text-sm font-bold tabular-nums text-[#1f1235] dark:text-white">
              {BISCOFF_CAKE_META.coolingMinutes + BISCOFF_CAKE_META.assemblyMinutes}{' '}
              {isHi ? 'मिनट' : 'mins'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#64257E] dark:text-[#f472b6]" aria-hidden="true" />
              {isHi ? 'कुल समय' : 'Total Time'}
            </span>
            <span className="mt-0.5 text-sm font-bold tabular-nums text-[#1f1235] dark:text-white">
              {isHi ? '2 घंटे 10 मि.' : '2 hrs 10 mins'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Thermometer className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'ओवन तापमान' : 'Oven Temp'}
            </span>
            <span className="mt-0.5 text-sm font-bold tabular-nums text-[#1f1235] dark:text-white">
              {BISCOFF_CAKE_META.ovenTempC}°C ({BISCOFF_CAKE_META.ovenTempF}°F)
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Users className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'सर्विंग्स' : 'Servings'}
            </span>
            <span className="mt-0.5 text-sm font-bold tabular-nums text-[#1f1235] dark:text-white">
              {servings} {isHi ? 'स्लाइस' : servings === 1 ? 'slice' : 'slices'}
            </span>
          </div>
        </div>
        <p className="mt-3 pt-2.5 border-t border-[#64257E]/10 text-xs text-gray-600 dark:text-gray-400">
          {isHi
            ? 'समय विवरण: 20 मिनट तैयारी + 30 मिनट बेकिंग + 60 मिनट पूरा ठंडा करना (इसी दौरान 10 मिनट में बटरक्रीम तैयार होती है) + 20 मिनट असेंबली व सजावट = कुल 130 मिनट (2 घंटे 10 मिनट)।'
            : 'Timing breakdown: 20 mins prep + 30 mins baking + 60 mins full cooling (the 10-min buttercream prep happens during cooling) + 20 mins assembly and decorating = 130 mins (2 hrs 10 mins) total elapsed time.'}
        </p>
      </section>

      {/* Compact 5-Option Quick Jump — Horizontally Scrollable on Mobile */}
      <nav
        aria-label={isHi ? 'त्वरित नेविगेशन' : 'Quick jump navigation'}
        className="mb-8 flex items-center gap-2 overflow-x-auto pb-1 print:hidden"
      >
        {BISCOFF_QUICK_JUMP.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#64257E]/20 bg-white dark:bg-[#1a122a] px-3 py-2 text-xs sm:text-sm font-semibold text-[#64257E] dark:text-[#f472b6] hover:bg-[#64257E] hover:text-white hover:border-[#64257E] transition-colors"
          >
            <QuickJumpIcon iconKey={item.iconKey} />
            {isHi ? item.label.hi : item.label.en}
          </a>
        ))}
      </nav>

      <div className="space-y-8">
        {/* About This Recipe — Exact Supplied Personal Story */}
        <section
          aria-labelledby="biscoff-about-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <h2
            id="biscoff-about-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white mb-3"
          >
            {isHi ? BISCOFF_CAKE_ABOUT.heading.hi : BISCOFF_CAKE_ABOUT.heading.en}
          </h2>
          <div className="space-y-3 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-200">
            {BISCOFF_CAKE_ABOUT.paragraphs.map((para, idx) => (
              <p key={idx}>{isHi ? para.hi : para.en}</p>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
            <span>
              <strong className="text-[#1f1235] dark:text-white">
                {isHi ? 'केक टिन साइज:' : 'Pan Size:'}
              </strong>{' '}
              {isHi ? BISCOFF_CAKE_META.panSizeHi : BISCOFF_CAKE_META.panSizeEn}
            </span>
            <span>
              <strong className="text-[#1f1235] dark:text-white">
                {isHi ? 'कठिनाई:' : 'Difficulty:'}
              </strong>{' '}
              {isHi ? BISCOFF_CAKE_META.difficultyHi : BISCOFF_CAKE_META.difficulty}
            </span>
          </div>
        </section>

        {/* Serving Calculator */}
        <BiscoffServingCalculator
          lang={lang}
          servings={servings}
          onChangeServings={setServings}
        />

        {/* Grams to Cups Converter */}
        <BiscoffGramsToCupsConverter lang={lang} />

        {/* Ingredients Section with Main Ingredients Photo, Checkboxes & Copy Button */}
        <section
          id="ingredients"
          aria-labelledby="biscoff-ingredients-heading"
          className="scroll-mt-24 rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
            <div>
              <h2
                id="biscoff-ingredients-heading"
                className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
              >
                {isHi ? 'सामग्री' : 'Ingredients'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                {isHi
                  ? `${servings} स्लाइस के लिए स्केल की गई मात्रा`
                  : `Scaled for ${servings} ${servings === 1 ? 'slice' : 'slices'}. Tap items as you measure.`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyIngredients}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#64257E] hover:bg-[#EC278F] text-white px-3 py-1.5 text-xs font-semibold transition-colors print:hidden"
            >
              {copiedIngredients ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {isHi ? 'कॉपी हो गया' : 'Copied'}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {isHi ? 'सामग्री कॉपी करें' : 'Copy Ingredients'}
                </>
              )}
            </button>
          </div>

          <figure className="mt-5 mb-6 overflow-hidden rounded-xl border border-gray-200/70 dark:border-white/10 bg-gray-50 dark:bg-white/5">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={BISCOFF_CAKE_IMAGES.ingredients}
                alt={isHi ? BISCOFF_CAKE_META.ingredientsAlt.hi : BISCOFF_CAKE_META.ingredientsAlt.en}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <div className="space-y-6">
            {BISCOFF_INGREDIENT_GROUPS.map((group) => {
              const items = BISCOFF_CAKE_INGREDIENTS.filter((i) => i.group === group.key);
              return (
                <div key={group.key}>
                  <h3 className="text-sm sm:text-base font-bold text-[#64257E] dark:text-[#f472b6] mb-3">
                    {isHi ? group.label.hi : group.label.en}
                  </h3>
                  <ul className="divide-y divide-gray-100 dark:divide-white/10">
                    {items.map((ing) => {
                      const checked = Boolean(checkedIds[ing.id]);
                      const qtyText = formatScaledBiscoffQuantity(ing, servings, lang);
                      return (
                        <li key={ing.id} className="py-2.5">
                          <label className="flex items-start gap-3 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleIngredient(ing.id)}
                              className="mt-1 h-4 w-4 rounded border-gray-300 text-[#EC278F] focus:ring-[#EC278F]"
                            />
                            <span
                              className={`text-sm sm:text-base leading-snug ${
                                checked
                                  ? 'line-through text-gray-400 dark:text-gray-500'
                                  : 'text-gray-800 dark:text-gray-100'
                              }`}
                            >
                              <strong className="font-bold tabular-nums text-[#1f1235] dark:text-white">
                                {qtyText}
                              </strong>{' '}
                              {isHi ? ing.name.hi : ing.name.en}
                              {ing.note && (
                                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                                  {' '}
                                  ({isHi ? ing.note.hi : ing.note.en})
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

        {/* Short Essential Kitchen Equipment */}
        <section
          aria-labelledby="biscoff-equipment-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
        >
          <h2
            id="biscoff-equipment-heading"
            className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white mb-4"
          >
            {isHi ? 'ज़रूरी रसोई उपकरण' : 'Kitchen Equipment'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BISCOFF_EQUIPMENT.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-gray-100 dark:border-white/10 bg-[#faf7fc] dark:bg-white/5 p-3"
              >
                <div className="mt-0.5">
                  <EquipmentIcon iconKey={item.iconKey} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#1f1235] dark:text-white">
                    {isHi ? item.name.hi : item.name.en}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                    {isHi ? item.detail.hi : item.detail.en}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Step-by-Step Recipe — 14 Short, Single-Action Beginner-Friendly Steps */}
        <section
          id="recipe-steps"
          aria-labelledby="biscoff-steps-heading"
          className="scroll-mt-24 space-y-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="biscoff-steps-heading"
                className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
              >
                {isHi ? 'स्टेप-बाय-स्टेप बनाने की विधि' : 'Step-by-Step Recipe'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                {isHi
                  ? 'आसान फॉलो करने के लिए हर चरण को अलग और छोटे निर्देशों में बांटा गया है।'
                  : 'One clear baking action per step so every stage is easy to follow on mobile or desktop.'}
              </p>
            </div>
            <span className="text-xs font-semibold text-[#64257E] dark:text-[#f472b6] tabular-nums">
              {isHi
                ? `${BISCOFF_CAKE_STEPS.length} आसान चरण`
                : `${BISCOFF_CAKE_STEPS.length} Clear Steps`}
            </span>
          </div>

          <ol className="space-y-5">
            {BISCOFF_CAKE_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                className="rounded-2xl border border-[#64257E]/15 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-sm font-extrabold text-white shadow-xs tabular-nums">
                      {String(step.stepNumber).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-semibold text-[#64257E] dark:text-[#f472b6]">
                          {isHi ? `चरण ${step.stepNumber}` : `Step ${step.stepNumber}`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{isHi ? step.stage.hi : step.stage.en}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {isHi ? step.timingBadge.hi : step.timingBadge.en}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-[#1f1235] dark:text-white leading-snug">
                        {isHi ? step.title.hi : step.title.en}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-gray-800 dark:text-gray-200 max-w-prose">
                  {isHi ? step.instruction.hi : step.instruction.en}
                </p>

                {step.image && (
                  <figure className="overflow-hidden rounded-xl border border-gray-200/70 dark:border-white/10 bg-gray-50 dark:bg-white/5">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={step.image}
                        alt={
                          step.imageAlt
                            ? isHi
                              ? step.imageAlt.hi
                              : step.imageAlt.en
                            : isHi
                              ? step.title.hi
                              : step.title.en
                        }
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {step.imageCaption && (
                      <figcaption className="px-3.5 py-2 text-xs text-gray-600 dark:text-gray-400">
                        {isHi ? step.imageCaption.hi : step.imageCaption.en}
                      </figcaption>
                    )}
                  </figure>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Biscoff Frosting & Decoration Section */}
        <section
          aria-labelledby="biscoff-frosting-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Sparkles className="h-5 w-5 text-[#EC278F] shrink-0" aria-hidden="true" />
            <h2
              id="biscoff-frosting-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? BISCOFF_FROSTING_SECTION.heading.hi : BISCOFF_FROSTING_SECTION.heading.en}
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-200 mb-4">
            {isHi ? BISCOFF_FROSTING_SECTION.intro.hi : BISCOFF_FROSTING_SECTION.intro.en}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BISCOFF_FROSTING_SECTION.points.map((pt, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-100 dark:border-white/10 bg-[#faf7fc] dark:bg-white/5 p-4"
              >
                <h3 className="text-sm font-bold text-[#1f1235] dark:text-white mb-1.5">
                  {isHi ? pt.title.hi : pt.title.en}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {isHi ? pt.body.hi : pt.body.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* My Baking Tips — Exact 7 Supplied Tips under exact heading "My Baking Tips" */}
        <section
          aria-labelledby="biscoff-tips-heading"
          className="rounded-2xl border border-[#EC278F]/25 bg-gradient-to-br from-[#faf4fc] to-white dark:from-[#1d1330] dark:to-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2
              id="biscoff-tips-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? BISCOFF_BAKING_TIPS.heading.hi : BISCOFF_BAKING_TIPS.heading.en}
            </h2>
          </div>
          <ol className="space-y-3">
            {BISCOFF_BAKING_TIPS.tips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-[#64257E]/15 bg-white dark:bg-[#161024] p-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EC278F]/15 text-xs font-extrabold text-[#EC278F]">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base leading-relaxed text-gray-800 dark:text-gray-100">
                  <strong className="font-bold text-[#1f1235] dark:text-white">
                    {isHi ? tip.title.hi : tip.title.en}:
                  </strong>{' '}
                  {isHi ? tip.body.hi : tip.body.en}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Storage, Serving & Make-Ahead Guide */}
        <section
          aria-labelledby="biscoff-storage-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <Package className="h-5 w-5 text-[#64257E] dark:text-[#f472b6] shrink-0" aria-hidden="true" />
            <h2
              id="biscoff-storage-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? BISCOFF_STORAGE.heading.hi : BISCOFF_STORAGE.heading.en}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BISCOFF_STORAGE.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-100 dark:border-white/10 bg-[#faf7fc] dark:bg-white/5 p-4"
              >
                <h3 className="text-sm font-bold text-[#1f1235] dark:text-white mb-1.5">
                  {isHi ? item.title.hi : item.title.en}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {isHi ? item.body.hi : item.body.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Nutrition & Calorie Calculator */}
        <BiscoffNutritionCalculator
          lang={lang}
          servings={servings}
          onChangeServings={setServings}
        />

        {/* FAQ Accordion — Exactly 10 Supplied Questions */}
        <section
          aria-labelledby="biscoff-faq-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <h2
            id="biscoff-faq-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white mb-4"
          >
            {isHi ? 'अक्सर पूछे जाने वाले सवाल (FAQs)' : 'Frequently Asked Questions'}
          </h2>
          <div className="divide-y divide-gray-100 dark:divide-white/10">
            {BISCOFF_CAKE_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-start justify-between gap-3 text-left py-1"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#1f1235] dark:text-white">
                      {isHi ? faq.question.hi : faq.question.en}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 mt-1 text-[#EC278F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pr-6 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300">
                      {isHi ? faq.answer.hi : faq.answer.en}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Genuine User Rating & Review Section */}
        <RecipeRatingSection
          recipeId={deriveRecipeIdFromPath(BISCOFF_CAKE_PATH)}
          recipeTitle={BISCOFF_CAKE_META.title}
        />

        {/* Official Author Profile Card (Vaishnavi Tomar) */}
        <AuthorProfileCard lang={lang} className="scroll-mt-24" />

        {/* Related Cake Recipes */}
        <section aria-labelledby="biscoff-related-heading" className="pt-2 print:hidden">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2
              id="biscoff-related-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'और ओरियो और कुकीज़ केक रेसिपी देखें' : 'More Oreo & Cookies Cakes to Try'}
            </h2>
            <Link
              to="/recipes/category/cakes-baking/oreo-and-cookies-cakes"
              className="text-xs sm:text-sm font-semibold text-[#EC278F] hover:underline"
            >
              {isHi ? 'सभी देखें' : 'View All'}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BISCOFF_RELATED_CAKES.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group overflow-hidden rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] hover:border-[#EC278F]/50 transition-all shadow-xs hover:shadow-md flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-white/5">
                  <img
                    src={item.image}
                    alt={isHi ? item.title.hi : item.title.en}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#EC278F]">
                      {isHi ? item.subcategory.hi : item.subcategory.en}
                    </div>
                    <h3 className="mt-1 text-sm sm:text-base font-bold text-[#1f1235] dark:text-white group-hover:text-[#64257E] dark:group-hover:text-[#f472b6] line-clamp-2">
                      {isHi ? item.title.hi : item.title.en}
                    </h3>
                    <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                      {isHi ? item.summary.hi : item.summary.en}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#64257E] dark:text-[#f472b6]" aria-hidden="true" />
                      {isHi ? item.prepText.hi : item.prepText.en}
                    </span>
                    <span className="font-semibold text-[#64257E] dark:text-[#f472b6]">
                      {isHi ? item.difficulty.hi : item.difficulty.en}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};
