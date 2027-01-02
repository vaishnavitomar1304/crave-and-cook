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
  Circle,
  Clock,
  Copy,
  Flame,
  Languages,
  Lightbulb,
  Link2,
  ListChecks,
  Package,
  Printer,
  Scale,
  Share2,
  Users,
  Utensils,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {RecipeRatingSection} from '../components/RecipeRatingSection';
import {AuthorProfileCard} from '../components/AuthorProfileCard';
import {deriveRecipeIdFromPath} from '../utils/recipeSchema';
import {
  DalTadkaGramsToCupsConverter,
  DalTadkaNutritionCalculator,
  DalTadkaServingCalculator,
} from '../components/DalTadkaCalculators';
import {
  DAL_TADKA_ABOUT,
  DAL_TADKA_EQUIPMENT,
  DAL_TADKA_FAQS,
  DAL_TADKA_IMAGES,
  DAL_TADKA_INGREDIENTS,
  DAL_TADKA_INGREDIENT_GROUPS,
  DAL_TADKA_META,
  DAL_TADKA_PATH,
  DAL_TADKA_QUICK_JUMP,
  DAL_TADKA_RELATED,
  DAL_TADKA_STEPS,
  DAL_TADKA_STORAGE,
  DAL_TADKA_TIPS,
  DalTadkaEquipmentItem,
  DalTadkaLang,
  DalTadkaQuickJumpItem,
  calculateDalTadkaNutrition,
  formatScaledDalTadkaQuantity,
} from '../data/dalTadkaArticle';
import {SITE_URL} from '../utils/sitemap';

function QuickJumpIcon({iconKey}: {iconKey: DalTadkaQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: DalTadkaEquipmentItem['iconKey']}) {
  const cls = 'h-4 w-4 text-[#EC278F] shrink-0';
  switch (iconKey) {
    case 'cooker':
      return <Flame className={cls} aria-hidden="true" />;
    case 'kadai':
      return <Circle className={cls} aria-hidden="true" />;
    case 'tadkaPan':
      return <Flame className={cls} aria-hidden="true" />;
    case 'bowl':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'ladle':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'board':
      return <Package className={cls} aria-hidden="true" />;
  }
}

export const DalTadkaPage: React.FC = () => {
  const [lang, setLang] = useState<DalTadkaLang>('en');
  const [servings, setServings] = useState<number>(DAL_TADKA_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(DAL_TADKA_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isHi = lang === 'hi';
  const canonicalUrl = `${SITE_URL}${DAL_TADKA_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${DAL_TADKA_IMAGES.hero}`;

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(DAL_TADKA_META.title);
  const encodedMedia = encodeURIComponent(heroCanonicalUrl);

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${DAL_TADKA_META.title} — ${canonicalUrl}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedMedia}&description=${encodedTitle}`,
    x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
  };

  const baseNutrition = useMemo(
    () => calculateDalTadkaNutrition(DAL_TADKA_META.baseServings).perServing,
    [],
  );

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: DAL_TADKA_META.categoryName,
              item: `${SITE_URL}/recipes/category/${DAL_TADKA_META.categorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: DAL_TADKA_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/${DAL_TADKA_META.categorySlug}/${DAL_TADKA_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: DAL_TADKA_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: DAL_TADKA_META.title,
          description: DAL_TADKA_META.metaDescription,
          image: [heroCanonicalUrl, `${SITE_URL}${DAL_TADKA_IMAGES.stepSecondTadka}`],
          author: {
            '@type': 'Person',
            name: DAL_TADKA_META.authorName,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: DAL_TADKA_META.publishedDate,
          dateModified: DAL_TADKA_META.lastUpdated,
          prepTime: `PT${DAL_TADKA_META.prepMinutes}M`,
          cookTime: `PT${DAL_TADKA_META.cookMinutes}M`,
          totalTime: `PT${DAL_TADKA_META.totalMinutes}M`,
          recipeYield: `${DAL_TADKA_META.baseServings} servings`,
          recipeCategory: DAL_TADKA_META.subcategoryName,
          recipeCuisine: DAL_TADKA_META.cuisine,
          keywords: [DAL_TADKA_META.primaryKeyword, ...DAL_TADKA_META.secondaryKeywords].join(', '),
          recipeIngredient: DAL_TADKA_INGREDIENTS.map(
            (ing) =>
              `${formatScaledDalTadkaQuantity(ing, DAL_TADKA_META.baseServings, 'en')} ${ing.name.en}${ing.note ? ` (${ing.note.en})` : ''}`,
          ),
          recipeInstructions: DAL_TADKA_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title.en,
            text: step.instruction.en,
            image: `${SITE_URL}${step.image}`,
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize: '1 serving',
            calories: `${baseNutrition.calories} calories`,
            proteinContent: `${baseNutrition.protein} g`,
            carbohydrateContent: `${baseNutrition.carbohydrates} g`,
            fatContent: `${baseNutrition.totalFat} g`,
            saturatedFatContent: `${baseNutrition.saturatedFat} g`,
            fiberContent: `${baseNutrition.fibre} g`,
            sugarContent: `${baseNutrition.sugar} g`,
            sodiumContent: `${baseNutrition.sodiumMg} mg`,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: DAL_TADKA_FAQS.map((faq) => ({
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

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleCopyIngredients = async () => {
    const header = isHi
      ? `${DAL_TADKA_META.titleHi} — सामग्री (${servings} सर्विंग)`
      : `${DAL_TADKA_META.title} — Ingredients (${servings} ${servings === 1 ? 'serving' : 'servings'})`;
    const lines = DAL_TADKA_INGREDIENTS.map((ing) => {
      const qty = formatScaledDalTadkaQuantity(ing, servings, lang);
      const name = isHi ? ing.name.hi : ing.name.en;
      return `• ${qty} ${name}`;
    });
    try {
      await navigator.clipboard.writeText([header, ...lines].join('\n'));
      setCopiedIngredients(true);
      window.setTimeout(() => setCopiedIngredients(false), 2000);
    } catch {
      setCopiedIngredients(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: DAL_TADKA_META.title,
          text: DAL_TADKA_META.shortSummary,
          url: canonicalUrl,
        });
        return;
      } catch {
        // Fallback to copying link
      }
    }
    handleCopyLink();
  };

  const checkedCount = Object.values(checkedIds).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#FAF7FC] dark:bg-[#0D0916] text-[#1f1235] dark:text-gray-100 pb-20">
      <SeoHead
        title={isHi ? DAL_TADKA_META.seoTitleHi : DAL_TADKA_META.seoTitle}
        description={isHi ? DAL_TADKA_META.metaDescriptionHi : DAL_TADKA_META.metaDescription}
        canonicalPath={DAL_TADKA_PATH}
        ogImage={DAL_TADKA_IMAGES.hero}
        ogType="article"
        schema={structuredData}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-6 sm:pt-8 space-y-8">
        {/* Top Row: Breadcrumbs + Compact Bilingual Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
          >
            <Link to="/" className="hover:text-[#EC278F] transition-colors">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link to="/recipes" className="hover:text-[#EC278F] transition-colors">
              {isHi ? 'रेसिपीज़' : 'Recipes'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link
              to={`/recipes/category/${DAL_TADKA_META.categorySlug}`}
              className="hover:text-[#EC278F] transition-colors"
            >
              {isHi ? DAL_TADKA_META.categoryNameHi : DAL_TADKA_META.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link
              to={`/recipes/category/${DAL_TADKA_META.categorySlug}/${DAL_TADKA_META.subcategorySlug}`}
              className="font-medium text-[#64257E] dark:text-[#FF85C2] hover:underline"
            >
              {isHi ? DAL_TADKA_META.subcategoryNameHi : DAL_TADKA_META.subcategoryName}
            </Link>
          </nav>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 rounded-xl border border-[#EC278F]/25 bg-white dark:bg-[#161024] p-1 shadow-xs"
          >
            <Languages className="h-3.5 w-3.5 text-[#EC278F] ml-1.5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#64257E] to-[#EC278F] text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:text-[#EC278F]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                lang === 'hi'
                  ? 'bg-gradient-to-r from-[#64257E] to-[#EC278F] text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:text-[#EC278F]'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400">
            <span className="text-[#64257E] dark:text-[#FF85C2] font-semibold">
              {isHi ? DAL_TADKA_META.subcategoryNameHi : DAL_TADKA_META.subcategoryName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{isHi ? DAL_TADKA_META.cuisineHi : DAL_TADKA_META.cuisine}</span>
            <span aria-hidden="true">·</span>
            <span>{isHi ? DAL_TADKA_META.dietaryLabelHi : DAL_TADKA_META.dietaryLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#1f1235] dark:text-white leading-tight [text-wrap:balance]">
            {isHi ? DAL_TADKA_META.titleHi : DAL_TADKA_META.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
            {isHi ? DAL_TADKA_META.shortSummaryHi : DAL_TADKA_META.shortSummary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#1f1235] dark:text-gray-200">
                <ChefHat className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
                {isHi ? 'लेखक:' : 'By'} {DAL_TADKA_META.authorName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#64257E] dark:text-[#FF85C2]" aria-hidden="true" />
                {isHi ? 'अपडेट:' : 'Updated:'} {DAL_TADKA_META.lastUpdated}
              </span>
            </div>

            {/* Print & Share Toolbar */}
            <div className="flex flex-wrap items-center gap-1.5 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161024] px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi ? 'प्रिंट' : 'Print'}
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161024] px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    {isHi ? 'कॉपी हो गया' : 'Copied'}
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {isHi ? 'लिंक' : 'Copy Link'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#64257E] hover:bg-[#EC278F] text-white px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi ? 'शेयर' : 'Share'}
              </button>
              <a
                href={shareLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161024] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={shareLinks.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#161024] px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
              >
                Pinterest
              </a>
            </div>
          </div>
        </header>

        {/* Hero 16:9 Photograph */}
        <figure className="overflow-hidden rounded-2xl border border-[#EC278F]/15 bg-gradient-to-br from-[#64257E]/10 to-[#EC278F]/10 shadow-md">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={DAL_TADKA_IMAGES.hero}
              alt={isHi ? DAL_TADKA_META.heroAlt.hi : DAL_TADKA_META.heroAlt.en}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </figure>

        {/* Verified Timing & Yield Overview Strip */}
        <section
          aria-label={isHi ? 'रेसिपी सारांश' : 'Recipe overview'}
          className="grid grid-cols-2 sm:grid-cols-5 gap-3"
        >
          <div className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-3.5 text-center shadow-xs">
            <Clock className="h-4 w-4 mx-auto text-[#EC278F] mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
              {isHi ? 'तैयारी + भिगोना' : 'Prep & Soak'}
            </div>
            <div className="text-sm sm:text-base font-bold text-[#1f1235] dark:text-white tabular-nums">
              {DAL_TADKA_META.prepMinutes} {isHi ? 'मिनट' : 'mins'}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              {isHi
                ? `${DAL_TADKA_META.activePrepMinutes} मि. एक्टिव · ${DAL_TADKA_META.soakRangeHi} भिगोना`
                : `${DAL_TADKA_META.activePrepMinutes}m active · ${DAL_TADKA_META.soakRange} soak`}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-3.5 text-center shadow-xs">
            <Flame className="h-4 w-4 mx-auto text-[#EC278F] mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
              {isHi ? 'पकाने का समय' : 'Cook Time'}
            </div>
            <div className="text-sm sm:text-base font-bold text-[#1f1235] dark:text-white tabular-nums">
              {DAL_TADKA_META.cookMinutes} {isHi ? 'मिनट' : 'mins'}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              {isHi ? '3–4 सीटी + डबल तड़का' : '3–4 whistles + double tadka'}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-3.5 text-center shadow-xs">
            <Clock className="h-4 w-4 mx-auto text-[#64257E] dark:text-[#FF85C2] mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
              {isHi ? 'कुल समय' : 'Total Time'}
            </div>
            <div className="text-sm sm:text-base font-bold text-[#64257E] dark:text-[#FF85C2] tabular-nums">
              {DAL_TADKA_META.totalMinutes} {isHi ? 'मिनट' : 'mins'}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              {isHi ? '30 मि. एक्टिव कुकिंग' : '30 mins active cooking'}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-3.5 text-center shadow-xs">
            <Users className="h-4 w-4 mx-auto text-[#EC278F] mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
              {isHi ? 'सर्विंग' : 'Servings'}
            </div>
            <div className="text-sm sm:text-base font-bold text-[#1f1235] dark:text-white tabular-nums">
              {servings}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              {isHi ? '1–20 तक स्केल करें' : 'Scales 1–20'}
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-3.5 text-center shadow-xs">
            <ChefHat className="h-4 w-4 mx-auto text-[#EC278F] mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
              {isHi ? 'कठिनाई स्तर' : 'Difficulty'}
            </div>
            <div className="text-sm sm:text-base font-bold text-[#1f1235] dark:text-white">
              {isHi ? DAL_TADKA_META.difficultyHi : DAL_TADKA_META.difficulty}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400">
              {isHi ? 'शुरुआती के लिए आसान' : 'Beginner friendly'}
            </div>
          </div>
        </section>

        {/* Exactly Five Quick Jump Options */}
        <nav
          aria-label={isHi ? 'त्वरित नेविगेशन' : 'Quick jump navigation'}
          className="flex flex-wrap items-center gap-2 print:hidden"
        >
          {DAL_TADKA_QUICK_JUMP.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#64257E]/20 bg-white dark:bg-[#161024] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#64257E] dark:text-[#FF85C2] hover:bg-gradient-to-r hover:from-[#64257E] hover:to-[#EC278F] hover:text-white hover:border-transparent transition-all whitespace-nowrap shadow-xs"
            >
              <QuickJumpIcon iconKey={item.iconKey} />
              {isHi ? item.label.hi : item.label.en}
            </a>
          ))}
        </nav>

        {/* About This Recipe — Exact Personal Story from Screenshot */}
        <section
          aria-labelledby="dal-tadka-about-heading"
          className="rounded-2xl border border-[#64257E]/15 bg-white dark:bg-[#161024] p-6 sm:p-7 shadow-sm space-y-4"
        >
          <h2
            id="dal-tadka-about-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? DAL_TADKA_ABOUT.heading.hi : DAL_TADKA_ABOUT.heading.en}
          </h2>
          <div className="space-y-3.5 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
            {DAL_TADKA_ABOUT.paragraphs.map((para, idx) => (
              <p key={idx}>{isHi ? para.hi : para.en}</p>
            ))}
          </div>
        </section>

        {/* Interactive Serving Calculator */}
        <DalTadkaServingCalculator
          lang={lang}
          servings={servings}
          onChangeServings={setServings}
        />

        {/* Interactive Grams to Cups Converter */}
        <DalTadkaGramsToCupsConverter lang={lang} />

        {/* Ingredients Checklist + 4:3 Flat-Lay Photography */}
        <section
          id="ingredients-section"
          aria-labelledby="dal-tadka-ingredients-heading"
          className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
            <div>
              <h2
                id="dal-tadka-ingredients-heading"
                className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
              >
                {isHi ? 'सामग्री' : 'Ingredients'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                {isHi
                  ? `${servings} सर्विंग के लिए स्केल किया गया · ${checkedCount}/${DAL_TADKA_INGREDIENTS.length} चेक किए गए`
                  : `Scaled for ${servings} ${servings === 1 ? 'serving' : 'servings'} · ${checkedCount}/${DAL_TADKA_INGREDIENTS.length} checked`}
              </p>
            </div>
            <div className="flex items-center gap-2 print:hidden">
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedIds({})}
                  className="rounded-lg border border-gray-200 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
                >
                  {isHi ? 'चेक हटाएं' : 'Clear Checks'}
                </button>
              )}
              <button
                type="button"
                onClick={handleCopyIngredients}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#64257E] hover:bg-[#EC278F] text-white px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                {copiedIngredients ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isHi ? 'कॉपी हो गया' : 'Copied'}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {isHi ? 'सूची कॉपी करें' : 'Copy List'}
                  </>
                )}
              </button>
            </div>
          </div>

          <figure className="overflow-hidden rounded-xl border border-gray-100 dark:border-white/10 bg-[#FAF7FC] dark:bg-[#1e1431]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={DAL_TADKA_IMAGES.ingredients}
                alt={isHi ? DAL_TADKA_META.ingredientsAlt.hi : DAL_TADKA_META.ingredientsAlt.en}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <div className="space-y-6">
            {DAL_TADKA_INGREDIENT_GROUPS.map((group) => {
              const items = DAL_TADKA_INGREDIENTS.filter((i) => i.group === group.key);
              return (
                <div key={group.key} className="space-y-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-[#64257E] dark:text-[#FF85C2]">
                    {isHi ? group.title.hi : group.title.en}
                  </h3>
                  <ul className="divide-y divide-gray-100 dark:divide-white/10">
                    {items.map((ing) => {
                      const checked = !!checkedIds[ing.id];
                      const qtyText = formatScaledDalTadkaQuantity(ing, servings, lang);
                      return (
                        <li key={ing.id} className="py-2.5">
                          <label className="flex items-start gap-3 cursor-pointer select-none group">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecked(ing.id)}
                              className="mt-1 h-4 w-4 rounded border-gray-300 text-[#EC278F] focus:ring-[#EC278F]"
                            />
                            <span
                              className={`text-sm sm:text-base leading-snug transition-colors ${
                                checked
                                  ? 'line-through text-gray-400 dark:text-gray-500'
                                  : 'text-gray-800 dark:text-gray-200 group-hover:text-[#64257E] dark:group-hover:text-[#FF85C2]'
                              }`}
                            >
                              <strong className="font-semibold tabular-nums">{qtyText}</strong>{' '}
                              {isHi ? ing.name.hi : ing.name.en}
                              {ing.note && (
                                <span className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                                  {' '}
                                  — {isHi ? ing.note.hi : ing.note.en}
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

        {/* Essential Kitchen Equipment */}
        <section
          aria-labelledby="dal-tadka-equipment-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm space-y-4"
        >
          <h2
            id="dal-tadka-equipment-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? 'ज़रूरी किचन उपकरण' : 'Essential Kitchen Equipment'}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {DAL_TADKA_EQUIPMENT.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-gray-100 dark:border-white/10 bg-[#FAF7FC] dark:bg-[#1e1431] p-4"
              >
                <div className="mt-0.5">
                  <EquipmentIcon iconKey={item.iconKey} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#1f1235] dark:text-white">
                    {isHi ? item.name.hi : item.name.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                    {isHi ? item.purpose.hi : item.purpose.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Step-by-Step Instructions — 8 Clear Single-Action Steps With Unique 4:3 Photographs */}
        <section
          id="step-by-step-recipe"
          aria-labelledby="dal-tadka-steps-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2
                id="dal-tadka-steps-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#1f1235] dark:text-white"
              >
                {isHi ? 'स्टेप-बाय-स्टेप रेसिपी' : 'Step-by-Step Recipe'}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {isHi
                  ? 'मुलायम क्रीमी तूर दाल और डबल देसी घी तड़के के लिए हर आसान चरण क्रम से फॉलो करें।'
                  : 'Follow these clear, single-action stages in order for creamy yellow dal finished with a sizzling desi ghee tadka.'}
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#64257E] dark:text-[#FF85C2] tabular-nums">
              {isHi
                ? `${DAL_TADKA_STEPS.length} आसान चरण`
                : `${DAL_TADKA_STEPS.length} Clear Steps`}
            </span>
          </div>

          <ol className="space-y-5">
            {DAL_TADKA_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                className="rounded-2xl border border-[#64257E]/15 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm space-y-4 print:break-inside-avoid"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-sm font-extrabold text-white shadow-sm tabular-nums">
                    {String(step.stepNumber).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-[#64257E] dark:text-[#FF85C2]">
                      <span>
                        {isHi ? `स्टेप ${step.stepNumber}` : `Step ${step.stepNumber}`}
                      </span>
                      <span aria-hidden="true" className="text-gray-300 dark:text-white/25">
                        ·
                      </span>
                      <span>{isHi ? step.stage.hi : step.stage.en}</span>
                      <span aria-hidden="true" className="text-gray-300 dark:text-white/25">
                        ·
                      </span>
                      <span className="font-medium text-gray-500 dark:text-gray-400">
                        {isHi ? step.duration.hi : step.duration.en}
                      </span>
                      <span aria-hidden="true" className="text-gray-300 dark:text-white/25">
                        ·
                      </span>
                      <span className="font-medium text-gray-500 dark:text-gray-400">
                        {isHi ? step.heatLevel.hi : step.heatLevel.en}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white leading-snug">
                      {isHi ? step.title.hi : step.title.en}
                    </h3>
                  </div>
                </div>

                <p className="max-w-prose text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {isHi ? step.instruction.hi : step.instruction.en}
                </p>

                <figure className="overflow-hidden rounded-xl border border-gray-100 dark:border-white/10 bg-[#FAF7FC] dark:bg-[#1e1431]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={step.image}
                      alt={isHi ? step.imageAlt.hi : step.imageAlt.en}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        {/* My Cooking Tips — Exact 7 Supplied Tips */}
        <section
          aria-labelledby="dal-tadka-tips-heading"
          className="rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2
              id="dal-tadka-tips-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? DAL_TADKA_TIPS.heading.hi : DAL_TADKA_TIPS.heading.en}
            </h2>
          </div>

          <ol className="space-y-3">
            {DAL_TADKA_TIPS.tips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-gray-100 dark:border-white/10 bg-[#FAF7FC] dark:bg-[#1e1431] p-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#64257E]/15 text-xs font-bold text-[#64257E] dark:text-[#FF85C2] tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {isHi ? tip.hi : tip.en}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Storage, Reheating & Serving Suggestions */}
        <section
          aria-labelledby="dal-tadka-storage-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm space-y-4"
        >
          <h2
            id="dal-tadka-storage-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? DAL_TADKA_STORAGE.heading.hi : DAL_TADKA_STORAGE.heading.en}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {DAL_TADKA_STORAGE.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-100 dark:border-white/10 bg-[#FAF7FC] dark:bg-[#1e1431] p-4 space-y-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#64257E] dark:text-[#FF85C2]">
                  {isHi ? item.title.hi : item.title.en}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {isHi ? item.body.hi : item.body.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Estimated Nutrition Calculator */}
        <DalTadkaNutritionCalculator
          lang={lang}
          servings={servings}
          onChangeServings={setServings}
        />

        {/* All 12 Supplied FAQs */}
        <section
          aria-labelledby="dal-tadka-faq-heading"
          className="rounded-2xl border border-[#64257E]/15 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm space-y-4"
        >
          <h2
            id="dal-tadka-faq-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? 'अक्सर पूछे जाने वाले सवाल (FAQs)' : 'Frequently Asked Questions'}
          </h2>

          <div className="divide-y divide-gray-100 dark:divide-white/10">
            {DAL_TADKA_FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 text-left py-1.5"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#1f1235] dark:text-white">
                      {idx + 1}. {isHi ? faq.question.hi : faq.question.en}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#EC278F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pb-2 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      {isHi ? faq.answer.hi : faq.answer.en}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Recipe Rating & Reviews */}
        <RecipeRatingSection
          recipeId={deriveRecipeIdFromPath(DAL_TADKA_PATH)}
          recipeTitle={DAL_TADKA_META.title}
        />

        {/* Author Section */}
        <AuthorProfileCard />

        {/* Related Recipes */}
        <section aria-labelledby="dal-tadka-related-heading" className="space-y-4 print:hidden">
          <h2
            id="dal-tadka-related-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? 'अन्य लोकप्रिय रेसिपीज़' : 'Related Recipes You May Enjoy'}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DAL_TADKA_RELATED.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group overflow-hidden rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-white/5">
                  <img
                    src={item.image}
                    alt={isHi ? item.titleHi : item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[#64257E] dark:text-[#FF85C2]">
                      {isHi ? item.categoryHi : item.category}
                    </div>
                    <h3 className="mt-1 text-sm sm:text-base font-bold text-[#1f1235] dark:text-white group-hover:text-[#EC278F] transition-colors line-clamp-2">
                      {isHi ? item.titleHi : item.title}
                    </h3>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    {item.totalMinutes} {isHi ? 'मिनट कुल समय' : 'mins total'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
