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
  Filter,
  Flame,
  Grid,
  Languages,
  Lightbulb,
  ListChecks,
  Package,
  Printer,
  Scale,
  Share2,
  Sparkles,
  Thermometer,
  Users,
  Utensils,
  Zap,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {RecipeRatingSection} from '../components/RecipeRatingSection';
import {AuthorProfileCard} from '../components/AuthorProfileCard';
import {deriveRecipeIdFromPath} from '../utils/recipeSchema';
import {
  ChocCookiesGramsToCupsConverter,
  ChocCookiesNutritionCalculator,
  ChocCookiesServingCalculator,
} from '../components/ChocolateCookiesButterCakeCalculators';
import {
  CHOC_COOKIES_ABOUT,
  CHOC_COOKIES_BUTTER_CAKE_IMAGES,
  CHOC_COOKIES_BUTTER_CAKE_META,
  CHOC_COOKIES_BUTTER_CAKE_PATH,
  CHOC_COOKIES_EQUIPMENT,
  CHOC_COOKIES_FAQS,
  CHOC_COOKIES_FROSTING,
  CHOC_COOKIES_INGREDIENTS,
  CHOC_COOKIES_INGREDIENT_GROUPS,
  CHOC_COOKIES_QUICK_JUMP,
  CHOC_COOKIES_RELATED,
  CHOC_COOKIES_STEPS,
  CHOC_COOKIES_STORAGE,
  CHOC_COOKIES_TIPS_SECTION,
  ChocCookiesCakeLang,
  ChocCookiesEquipmentItem,
  ChocCookiesQuickJumpItem,
  calculateChocCookiesCakeNutrition,
  formatScaledChocCookiesQuantity,
} from '../data/chocolateCookiesButterCakeArticle';
import {SITE_URL} from '../utils/sitemap';

function QuickJumpIcon({iconKey}: {iconKey: ChocCookiesQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: ChocCookiesEquipmentItem['iconKey']}) {
  const cls = 'h-4 w-4 text-[#EC278F] shrink-0';
  switch (iconKey) {
    case 'pan':
      return <Circle className={cls} aria-hidden="true" />;
    case 'bowl':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'mixer':
      return <Zap className={cls} aria-hidden="true" />;
    case 'sieve':
      return <Filter className={cls} aria-hidden="true" />;
    case 'spatula':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'rack':
      return <Grid className={cls} aria-hidden="true" />;
  }
}

export const ChocolateCookiesButterCakePage: React.FC = () => {
  const [lang, setLang] = useState<ChocCookiesCakeLang>('en');
  const [servings, setServings] = useState<number>(CHOC_COOKIES_BUTTER_CAKE_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(CHOC_COOKIES_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const isHi = lang === 'hi';
  const canonicalUrl = `${SITE_URL}${CHOC_COOKIES_BUTTER_CAKE_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${CHOC_COOKIES_BUTTER_CAKE_IMAGES.hero}`;

  const baseNutrition = useMemo(
    () => calculateChocCookiesCakeNutrition(CHOC_COOKIES_BUTTER_CAKE_META.baseServings).perServing,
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
              item: SITE_URL,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: CHOC_COOKIES_BUTTER_CAKE_META.categoryName,
              item: `${SITE_URL}/recipes/category/${CHOC_COOKIES_BUTTER_CAKE_META.categorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: CHOC_COOKIES_BUTTER_CAKE_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/${CHOC_COOKIES_BUTTER_CAKE_META.categorySlug}/${CHOC_COOKIES_BUTTER_CAKE_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: CHOC_COOKIES_BUTTER_CAKE_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: CHOC_COOKIES_BUTTER_CAKE_META.title,
          description: CHOC_COOKIES_BUTTER_CAKE_META.metaDescription,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: CHOC_COOKIES_BUTTER_CAKE_META.authorName,
            url: `${SITE_URL}/about-us`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: CHOC_COOKIES_BUTTER_CAKE_META.publishedDate,
          dateModified: CHOC_COOKIES_BUTTER_CAKE_META.lastUpdated,
          prepTime: `PT${CHOC_COOKIES_BUTTER_CAKE_META.prepMinutes}M`,
          cookTime: `PT${CHOC_COOKIES_BUTTER_CAKE_META.cookMinutes}M`,
          totalTime: `PT${CHOC_COOKIES_BUTTER_CAKE_META.totalMinutes}M`,
          recipeYield: `${CHOC_COOKIES_BUTTER_CAKE_META.baseServings} slices`,
          recipeCategory: CHOC_COOKIES_BUTTER_CAKE_META.subcategoryName,
          recipeCuisine: CHOC_COOKIES_BUTTER_CAKE_META.cuisine,
          keywords: CHOC_COOKIES_BUTTER_CAKE_META.keywords.join(', '),
          recipeIngredient: CHOC_COOKIES_INGREDIENTS.map(
            (ing) =>
              `${formatScaledChocCookiesQuantity(ing, CHOC_COOKIES_BUTTER_CAKE_META.baseServings, 'en')} ${ing.name.en}${ing.note ? ` (${ing.note.en})` : ''}`,
          ),
          recipeInstructions: CHOC_COOKIES_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title.en,
            text: `${step.summary.en} ${step.details.en}`,
            image: `${SITE_URL}${step.image}`,
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize: '1 slice (1/10th of 8-inch cake)',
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
          mainEntity: CHOC_COOKIES_FAQS.map((faq) => ({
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
      ? `${CHOC_COOKIES_BUTTER_CAKE_META.titleHi} — सामग्री (${servings} स्लाइस)`
      : `${CHOC_COOKIES_BUTTER_CAKE_META.title} — Ingredients (${servings} slices)`;
    const lines = CHOC_COOKIES_INGREDIENTS.map((ing) => {
      const qty = formatScaledChocCookiesQuantity(ing, servings, lang);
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

  const handleShare = async () => {
    const shareTitle = CHOC_COOKIES_BUTTER_CAKE_META.title;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: CHOC_COOKIES_BUTTER_CAKE_META.shortSummary,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy link below
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setShareNote(isHi ? 'लिंक कॉपी हो गया!' : 'Recipe link copied!');
      window.setTimeout(() => {
        setCopiedLink(false);
        setShareNote(null);
      }, 2200);
    } catch {
      setShareNote(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 min-w-0">
      <SeoHead
        title={isHi ? CHOC_COOKIES_BUTTER_CAKE_META.seoTitleHi : CHOC_COOKIES_BUTTER_CAKE_META.seoTitle}
        description={
          isHi
            ? CHOC_COOKIES_BUTTER_CAKE_META.metaDescriptionHi
            : CHOC_COOKIES_BUTTER_CAKE_META.metaDescription
        }
        canonicalPath={CHOC_COOKIES_BUTTER_CAKE_PATH}
        ogImage={CHOC_COOKIES_BUTTER_CAKE_IMAGES.hero}
        ogType="article"
        schema={structuredData}
      />

      {/* Breadcrumb + Compact Bilingual Language Switcher */}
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
            to={`/recipes/category/${CHOC_COOKIES_BUTTER_CAKE_META.categorySlug}`}
            className="hover:text-[#EC278F] transition-colors"
          >
            {isHi ? CHOC_COOKIES_BUTTER_CAKE_META.categoryNameHi : CHOC_COOKIES_BUTTER_CAKE_META.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
          <Link
            to={`/recipes/category/${CHOC_COOKIES_BUTTER_CAKE_META.categorySlug}/${CHOC_COOKIES_BUTTER_CAKE_META.subcategorySlug}`}
            className="font-medium text-[#64257E] dark:text-[#f472b6] hover:underline"
          >
            {isHi
              ? CHOC_COOKIES_BUTTER_CAKE_META.subcategoryNameHi
              : CHOC_COOKIES_BUTTER_CAKE_META.subcategoryName}
          </Link>
        </nav>

        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center gap-1 rounded-xl border border-[#64257E]/25 bg-white dark:bg-[#1a122a] p-1 shadow-xs print:hidden"
        >
          <Languages className="h-3.5 w-3.5 text-[#64257E] dark:text-[#f472b6] ml-1.5 mr-0.5" aria-hidden="true" />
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

      {/* Article Header — Exact Supplied H1 */}
      <header className="mb-6">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1f1235] dark:text-white leading-tight">
          {isHi ? CHOC_COOKIES_BUTTER_CAKE_META.titleHi : CHOC_COOKIES_BUTTER_CAKE_META.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
          <span>
            {isHi ? 'लेखिका:' : 'By'}{' '}
            <Link
              to="/about-us"
              className="font-semibold text-[#64257E] dark:text-[#f472b6] hover:underline"
            >
              {CHOC_COOKIES_BUTTER_CAKE_META.authorName}
            </Link>
          </span>
          <span aria-hidden="true" className="text-gray-300 dark:text-white/20">
            |
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
            {isHi ? 'अपडेट:' : 'Updated:'} {CHOC_COOKIES_BUTTER_CAKE_META.lastUpdated}
          </span>
          <span aria-hidden="true" className="text-gray-300 dark:text-white/20">
            |
          </span>
          <span>
            {isHi
              ? CHOC_COOKIES_BUTTER_CAKE_META.dietaryLabelHi
              : CHOC_COOKIES_BUTTER_CAKE_META.dietaryLabel}
          </span>
        </div>

        {/* Action Bar: Print & Share */}
        <div className="mt-4 flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'रेसिपी प्रिंट करें' : 'Print Recipe'}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1a122a] px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            {copiedLink ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {shareNote || (isHi ? 'रेसिपी शेयर करें' : 'Share Recipe')}
          </button>
        </div>
      </header>

      {/* Hero Photo — Strictly 16:9 Landscape */}
      <figure className="mb-6 overflow-hidden rounded-2xl border border-gray-200/80 dark:border-white/10 bg-gray-100 dark:bg-[#161024] shadow-sm">
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={CHOC_COOKIES_BUTTER_CAKE_IMAGES.hero}
            alt={isHi ? CHOC_COOKIES_BUTTER_CAKE_META.heroAlt.hi : CHOC_COOKIES_BUTTER_CAKE_META.heroAlt.en}
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      {/* Consistent Recipe Metadata Strip */}
      <section
        aria-label={isHi ? 'रेसिपी विवरण' : 'Recipe overview'}
        className="mb-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5 rounded-2xl border border-[#64257E]/15 bg-[#faf5fc] dark:bg-[#161024] p-4"
      >
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Clock className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
            {isHi ? 'तैयारी' : 'Prep Time'}
          </span>
          <span className="mt-0.5 text-sm font-bold text-[#1f1235] dark:text-white">
            {CHOC_COOKIES_BUTTER_CAKE_META.prepMinutes} {isHi ? 'मिनट' : 'mins'}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Flame className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
            {isHi ? 'बेक समय' : 'Bake Time'}
          </span>
          <span className="mt-0.5 text-sm font-bold text-[#1f1235] dark:text-white">
            35–40 {isHi ? 'मिनट' : 'mins'}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Clock className="h-3 w-3 text-[#64257E] dark:text-[#f472b6]" aria-hidden="true" />
            {isHi ? 'कुल समय' : 'Total Time'}
          </span>
          <span className="mt-0.5 text-sm font-bold text-[#1f1235] dark:text-white">
            {CHOC_COOKIES_BUTTER_CAKE_META.totalMinutes} {isHi ? 'मिनट' : 'mins'}
            <span className="block text-[11px] font-normal text-gray-500 dark:text-gray-400">
              {isHi
                ? `+ ${CHOC_COOKIES_BUTTER_CAKE_META.coolingMinutes} मि. ठंडा करना`
                : `+ ${CHOC_COOKIES_BUTTER_CAKE_META.coolingMinutes} mins cooling`}
            </span>
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Thermometer className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
            {isHi ? 'ओवन तापमान' : 'Oven Temp'}
          </span>
          <span className="mt-0.5 text-sm font-bold text-[#1f1235] dark:text-white">
            {CHOC_COOKIES_BUTTER_CAKE_META.ovenTempC}°C ({CHOC_COOKIES_BUTTER_CAKE_META.ovenTempF}°F)
          </span>
        </div>
        <div className="flex flex-col col-span-2 sm:col-span-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 flex items-center gap-1">
            <Users className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
            {isHi ? 'सर्विंग्स' : 'Servings'}
          </span>
          <span className="mt-0.5 text-sm font-bold text-[#1f1235] dark:text-white">
            {servings} {isHi ? 'स्लाइस' : servings === 1 ? 'slice' : 'slices'}
          </span>
        </div>
      </section>

      {/* Compact 5-Option Quick Jump Navigation */}
      <nav
        aria-label={isHi ? 'त्वरित नेविगेशन' : 'Quick jump navigation'}
        className="mb-8 flex flex-wrap gap-2 print:hidden"
      >
        {CHOC_COOKIES_QUICK_JUMP.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#64257E]/20 bg-white dark:bg-[#1a122a] px-3 py-2 text-xs sm:text-sm font-semibold text-[#64257E] dark:text-[#f472b6] hover:bg-[#64257E] hover:text-white hover:border-[#64257E] transition-colors"
          >
            <QuickJumpIcon iconKey={item.iconKey} />
            {isHi ? item.label.hi : item.label.en}
          </a>
        ))}
      </nav>

      <div className="space-y-8">
        {/* About This Recipe — Exact Supplied Content */}
        <section
          aria-labelledby="about-recipe-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <h2
            id="about-recipe-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white mb-3"
          >
            {isHi ? CHOC_COOKIES_ABOUT.heading.hi : CHOC_COOKIES_ABOUT.heading.en}
          </h2>
          <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-200">
            {CHOC_COOKIES_ABOUT.paragraphs.map((p, idx) => (
              <p key={idx}>{isHi ? p.hi : p.en}</p>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
            <span>
              <strong className="text-[#1f1235] dark:text-white">
                {isHi ? 'पैन साइज:' : 'Pan Size:'}
              </strong>{' '}
              {isHi
                ? CHOC_COOKIES_BUTTER_CAKE_META.panSizeHi
                : CHOC_COOKIES_BUTTER_CAKE_META.panSizeEn}
            </span>
            <span>
              <strong className="text-[#1f1235] dark:text-white">
                {isHi ? 'कठिनाई:' : 'Difficulty:'}
              </strong>{' '}
              {isHi
                ? CHOC_COOKIES_BUTTER_CAKE_META.difficultyHi
                : CHOC_COOKIES_BUTTER_CAKE_META.difficulty}
            </span>
          </div>
        </section>

        {/* Serving Calculator */}
        <ChocCookiesServingCalculator
          lang={lang}
          servings={servings}
          onChangeServings={setServings}
        />

        {/* Grams to Cups & Baking Converter */}
        <ChocCookiesGramsToCupsConverter lang={lang} />

        {/* Ingredients Section with Checkboxes & Copy Button */}
        <section
          id="ingredients"
          aria-labelledby="ingredients-heading"
          className="scroll-mt-24 rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
            <div>
              <h2
                id="ingredients-heading"
                className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
              >
                {isHi ? 'सामग्री' : 'Ingredients'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                {isHi
                  ? `${servings} स्लाइस के लिए स्केल की गई मात्रा — चेकबॉक्स पर टैप करके टिक करें`
                  : `Scaled for ${servings} ${servings === 1 ? 'slice' : 'slices'} — tap items as you measure them`}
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

          <div className="mt-5 space-y-6">
            {CHOC_COOKIES_INGREDIENT_GROUPS.map((group) => {
              const items = CHOC_COOKIES_INGREDIENTS.filter((i) => i.group === group.key);
              return (
                <div key={group.key}>
                  <h3 className="text-sm sm:text-base font-bold text-[#64257E] dark:text-[#f472b6] mb-3">
                    {isHi ? group.label.hi : group.label.en}
                  </h3>
                  <ul className="divide-y divide-gray-100 dark:divide-white/10">
                    {items.map((ing) => {
                      const checked = Boolean(checkedIds[ing.id]);
                      const qtyText = formatScaledChocCookiesQuantity(ing, servings, lang);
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
                              <strong className="font-bold text-[#1f1235] dark:text-white">
                                {qtyText}
                              </strong>{' '}
                              {isHi ? ing.name.hi : ing.name.en}
                              {ing.note && (
                                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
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

        {/* Short Essential Equipment List */}
        <section
          aria-labelledby="equipment-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
        >
          <h2
            id="equipment-heading"
            className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white mb-4"
          >
            {isHi ? 'ज़रूरी उपकरण' : 'Equipment Needed'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CHOC_COOKIES_EQUIPMENT.map((item, idx) => (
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

        {/* Step-by-Step Instructions with 5 Natural 4:3 Photos */}
        <section
          id="recipe-steps"
          aria-labelledby="recipe-steps-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="recipe-steps-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi
                ? 'स्टेप-बाय-स्टेप बनाने की विधि (ओवन और कड़ाही)'
                : 'Step-by-Step Instructions (Oven & Stovetop)'}
            </h2>
            <span className="text-xs font-semibold text-[#64257E] dark:text-[#f472b6]">
              {isHi ? '5 आसान चरण' : '5 Chronological Steps'}
            </span>
          </div>

          <ol className="space-y-6">
            {CHOC_COOKIES_STEPS.map((step, index) => {
              const isFinalStep = index === CHOC_COOKIES_STEPS.length - 1;
              return (
                <li
                  key={step.stepNumber}
                  className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-sm font-extrabold text-white">
                        {step.stepNumber}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1f1235] dark:text-white">
                        {isHi ? step.title.hi : step.title.en}
                      </h3>
                    </div>
                    <span className="rounded-lg bg-[#faf5fc] dark:bg-white/10 px-2.5 py-1 text-xs font-semibold text-[#64257E] dark:text-[#f472b6]">
                      {isHi ? step.timingBadge.hi : step.timingBadge.en}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-[#1f1235] dark:text-gray-100 mb-2">
                    {isHi ? step.summary.hi : step.summary.en}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-4">
                    {isHi ? step.details.hi : step.details.en}
                  </p>

                  {isFinalStep ? (
                    <figure className="flex flex-col items-center pt-1">
                      <div className="w-full max-w-[280px] sm:max-w-[360px] md:max-w-[420px] aspect-square rounded-full overflow-hidden border-2 border-[#EC278F]/25 dark:border-[#f472b6]/30 bg-gray-50 dark:bg-white/5 shadow-sm">
                        <img
                          src={step.image}
                          alt={isHi ? step.imageAlt.hi : step.imageAlt.en}
                          loading="lazy"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <figcaption className="mt-3 max-w-md text-center text-xs text-gray-600 dark:text-gray-400">
                        {isHi ? step.imageCaption.hi : step.imageCaption.en}
                      </figcaption>
                    </figure>
                  ) : (
                    <figure className="overflow-hidden rounded-xl border border-gray-200/70 dark:border-white/10 bg-gray-50 dark:bg-white/5">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={step.image}
                          alt={isHi ? step.imageAlt.hi : step.imageAlt.en}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="px-3.5 py-2 text-xs text-gray-600 dark:text-gray-400">
                        {isHi ? step.imageCaption.hi : step.imageCaption.en}
                      </figcaption>
                    </figure>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        {/* Frosting & Decoration — Exact Heading */}
        <section
          aria-labelledby="frosting-decoration-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Sparkles className="h-5 w-5 text-[#EC278F] shrink-0" aria-hidden="true" />
            <h2
              id="frosting-decoration-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? CHOC_COOKIES_FROSTING.heading.hi : CHOC_COOKIES_FROSTING.heading.en}
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-200 mb-4">
            {isHi ? CHOC_COOKIES_FROSTING.intro.hi : CHOC_COOKIES_FROSTING.intro.en}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {CHOC_COOKIES_FROSTING.options.map((opt, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#64257E]/15 bg-[#faf5fc] dark:bg-white/5 p-4"
              >
                <h3 className="text-sm font-bold text-[#1f1235] dark:text-white mb-1.5">
                  {isHi ? opt.title.hi : opt.title.en}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {isHi ? opt.body.hi : opt.body.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* My Baking Tips — Exact Heading & All 6 Supplied Tips Verbatim */}
        <section
          aria-labelledby="my-baking-tips-heading"
          className="rounded-2xl border border-[#EC278F]/25 bg-gradient-to-br from-[#faf4fc] to-white dark:from-[#1d1330] dark:to-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2
              id="my-baking-tips-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? CHOC_COOKIES_TIPS_SECTION.heading.hi : CHOC_COOKIES_TIPS_SECTION.heading.en}
            </h2>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            {isHi ? CHOC_COOKIES_TIPS_SECTION.intro.hi : CHOC_COOKIES_TIPS_SECTION.intro.en}
          </p>
          <ol className="space-y-3">
            {CHOC_COOKIES_TIPS_SECTION.tips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-[#64257E]/15 bg-white dark:bg-[#161024] p-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EC278F]/15 text-xs font-extrabold text-[#EC278F]">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base leading-relaxed text-gray-800 dark:text-gray-100">
                  {isHi ? tip.hi : tip.en}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Storage, Freezing & Reheating */}
        <section
          aria-labelledby="storage-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <Package className="h-5 w-5 text-[#64257E] dark:text-[#f472b6] shrink-0" aria-hidden="true" />
            <h2
              id="storage-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? CHOC_COOKIES_STORAGE.heading.hi : CHOC_COOKIES_STORAGE.heading.en}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CHOC_COOKIES_STORAGE.items.map((item, idx) => (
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
        <ChocCookiesNutritionCalculator
          lang={lang}
          servings={servings}
          onChangeServings={setServings}
        />

        {/* FAQ Accordion — Exactly 12 Supplied Questions */}
        <section
          aria-labelledby="faq-heading"
          className="rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-[#161024] p-5 sm:p-7 shadow-sm"
        >
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white mb-4"
          >
            {isHi ? 'अक्सर पूछे जाने वाले सवाल (FAQs)' : 'Frequently Asked Questions'}
          </h2>
          <div className="divide-y divide-gray-100 dark:divide-white/10">
            {CHOC_COOKIES_FAQS.map((faq) => {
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
          recipeId={deriveRecipeIdFromPath(CHOC_COOKIES_BUTTER_CAKE_PATH)}
          recipeTitle={CHOC_COOKIES_BUTTER_CAKE_META.title}
        />

        {/* Official Author Profile Card (Vaishnavi Tomar) */}
        <AuthorProfileCard lang={lang} className="scroll-mt-24" />

        {/* Related Cake Recipes (6 Real Existing CRAVE & COOK Cakes) */}
        <section aria-labelledby="related-cakes-heading" className="pt-2 print:hidden">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2
              id="related-cakes-heading"
              className="text-xl sm:text-2xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'और केक रेसिपी देखें' : 'More Cake Recipes to Bake Next'}
            </h2>
            <Link
              to="/recipes/category/cakes-baking/oreo-and-cookies-cakes"
              className="text-xs sm:text-sm font-semibold text-[#EC278F] hover:underline"
            >
              {isHi ? 'सभी देखें' : 'View All'}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHOC_COOKIES_RELATED.map((item) => (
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
                  </div>
                  <div className="mt-2.5 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="h-3.5 w-3.5 text-[#64257E] dark:text-[#f472b6]" aria-hidden="true" />
                    {isHi ? item.timeText.hi : item.timeText.en}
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
