import React, {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {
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
  Filter,
  Flame,
  Grid,
  Languages,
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
  Zap,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {RecipeRatingSection} from '../components/RecipeRatingSection';
import {deriveRecipeIdFromPath} from '../utils/recipeSchema';
import {BrandLogo} from '../components/BrandLogo';
import {
  Easy3IngChocGramsToCupsConverter,
  Easy3IngChocNutritionCalculator,
  Easy3IngChocServingCalculator,
} from '../components/EasyThreeIngredientChocolateCakeCalculators';
import {
  EASY_3ING_CHOC_ABOUT,
  EASY_3ING_CHOC_EQUIPMENT,
  EASY_3ING_CHOC_FAQS,
  EASY_3ING_CHOC_FINISHING,
  EASY_3ING_CHOC_IMAGES,
  EASY_3ING_CHOC_INGREDIENTS,
  EASY_3ING_CHOC_INGREDIENT_GROUPS,
  EASY_3ING_CHOC_META,
  EASY_3ING_CHOC_PATH,
  EASY_3ING_CHOC_QUICK_JUMP,
  EASY_3ING_CHOC_RELATED,
  EASY_3ING_CHOC_STEPS,
  EASY_3ING_CHOC_STORAGE,
  EASY_3ING_CHOC_TIPS_SECTION,
  Easy3IngChocEquipmentItem,
  Easy3IngChocLang,
  Easy3IngChocQuickJumpItem,
  calculateEasy3IngChocNutrition,
  formatScaledEasy3IngChocQuantity,
} from '../data/easyThreeIngredientChocolateCakeArticle';
import {SITE_URL} from '../utils/sitemap';

function QuickJumpIcon({iconKey}: {iconKey: Easy3IngChocQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: Easy3IngChocEquipmentItem['iconKey']}) {
  const cls = 'h-3.5 w-3.5 text-[#EC278F] shrink-0';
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

export const EasyThreeIngredientChocolateCakePage: React.FC = () => {
  const [lang, setLang] = useState<Easy3IngChocLang>('en');
  const [servings, setServings] = useState<number>(EASY_3ING_CHOC_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(EASY_3ING_CHOC_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedRecipe, setCopiedRecipe] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const isHi = lang === 'hi';
  const canonicalUrl = `${SITE_URL}${EASY_3ING_CHOC_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${EASY_3ING_CHOC_IMAGES.hero}`;

  const baseNutrition = useMemo(
    () => calculateEasy3IngChocNutrition(EASY_3ING_CHOC_META.baseServings, false).perServing,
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
              name: EASY_3ING_CHOC_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/cakes-baking/${EASY_3ING_CHOC_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: EASY_3ING_CHOC_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: EASY_3ING_CHOC_META.title,
          description: EASY_3ING_CHOC_META.metaDescription,
          url: canonicalUrl,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: EASY_3ING_CHOC_META.authorName,
            url: `${SITE_URL}/about`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: EASY_3ING_CHOC_META.publishedDate,
          dateModified: EASY_3ING_CHOC_META.lastUpdated,
          prepTime: `PT${EASY_3ING_CHOC_META.prepMinutes}M`,
          cookTime: `PT${EASY_3ING_CHOC_META.cookMinutes}M`,
          totalTime: `PT${EASY_3ING_CHOC_META.totalMinutes}M`,
          recipeYield: `${EASY_3ING_CHOC_META.baseServings} slices (one 6-inch round cake)`,
          recipeCategory: 'Dessert, Chocolate Cakes, Easy 3-Ingredient Cake',
          recipeCuisine: 'International',
          suitableForDiet: 'https://schema.org/VegetarianDiet',
          keywords: [
            EASY_3ING_CHOC_META.primaryKeyword,
            ...EASY_3ING_CHOC_META.secondaryKeywords,
          ].join(', '),
          recipeIngredient: EASY_3ING_CHOC_INGREDIENTS.filter((ing) => !ing.optional).map(
            (ing) => ing.schemaLine,
          ),
          recipeInstructions: EASY_3ING_CHOC_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title.en,
            text: step.instruction.en,
            ...(step.image ? {image: `${SITE_URL}${step.image}`} : {}),
            url: `${canonicalUrl}#step-${step.stepNumber}`,
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize: '1 slice (1/8 of 6-inch 3-ingredient chocolate cake, estimate)',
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
          mainEntity: EASY_3ING_CHOC_FAQS.map((faq) => ({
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
    const title = isHi ? EASY_3ING_CHOC_META.titleHi : EASY_3ING_CHOC_META.title;
    const lines: string[] = [
      isHi
        ? `${title} — ${servings} स्लाइस के लिए सामग्री`
        : `${title} — Ingredients for ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const group of EASY_3ING_CHOC_INGREDIENT_GROUPS) {
      lines.push(`${group.label[lang]}:`);
      EASY_3ING_CHOC_INGREDIENTS.filter((i) => i.groupId === group.id).forEach((ing) => {
        lines.push(`- ${formatScaledEasy3IngChocQuantity(ing, servings, lang)} ${ing.name[lang]}`);
      });
      lines.push('');
    }
    lines.push(`${isHi ? 'पूरी रेसिपी' : 'Full recipe'}: ${canonicalUrl}`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedIngredients(true);
      window.setTimeout(() => setCopiedIngredients(false), 2400);
    } catch {
      setShareNote(
        isHi
          ? 'इस ब्राउज़र में क्लिपबोर्ड उपलब्ध नहीं है। कृपया टेक्स्ट को मैन्युअली कॉपी करें।'
          : 'Unable to access clipboard in this browser. Please select and copy manually.',
      );
    }
  };

  const handleCopyRecipeSteps = async () => {
    const title = isHi ? EASY_3ING_CHOC_META.titleHi : EASY_3ING_CHOC_META.title;
    const lines: string[] = [
      title,
      isHi
        ? `तैयारी: ${EASY_3ING_CHOC_META.prepMinutes} मिनट | बेकिंग: ${EASY_3ING_CHOC_META.cookMinutes} मिनट (170°C / 340°F) | ठंडा समय: ${EASY_3ING_CHOC_META.coolingMinutes} मिनट | कुल समय: ${EASY_3ING_CHOC_META.totalMinutes} मिनट | ${servings} स्लाइस`
        : `Prep: ${EASY_3ING_CHOC_META.prepMinutes} mins | Bake: ${EASY_3ING_CHOC_META.cookMinutes} mins at 170°C (340°F) | Cooling: ${EASY_3ING_CHOC_META.coolingMinutes} mins | Total: ${EASY_3ING_CHOC_META.totalMinutes} mins | ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
      isHi ? 'विधि:' : 'Instructions:',
    ];

    EASY_3ING_CHOC_STEPS.forEach((step) => {
      lines.push(`${step.stepNumber}. ${step.title[lang]}`);
      lines.push(step.instruction[lang]);
      lines.push('');
    });
    lines.push(`${isHi ? 'रेसिपी लिंक' : 'Recipe link'}: ${canonicalUrl}`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedRecipe(true);
      window.setTimeout(() => setCopiedRecipe(false), 2400);
    } catch {
      setShareNote(
        isHi
          ? 'क्लिपबोर्ड एक्सेस नहीं हो सका। कृपया टेक्स्ट को मैन्युअली कॉपी करें।'
          : 'Unable to access clipboard in this browser. Please select and copy manually.',
      );
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopiedLink(true);
      setShareNote(isHi ? 'रेसिपी लिंक कॉपी हो गया है।' : 'Recipe link copied to clipboard.');
      window.setTimeout(() => {
        setCopiedLink(false);
        setShareNote(null);
      }, 2400);
    } catch {
      setShareNote(
        isHi
          ? 'कृपया ब्राउज़र एड्रेस बार से लिंक कॉपी करें।'
          : 'Please copy the URL from your browser address bar.',
      );
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: isHi ? EASY_3ING_CHOC_META.titleHi : EASY_3ING_CHOC_META.title,
          text: isHi ? EASY_3ING_CHOC_META.shortSummaryHi : EASY_3ING_CHOC_META.shortSummary,
          url: canonicalUrl,
        });
      } catch {
        // User cancelled share sheet
      }
    } else {
      await handleCopyLink();
    }
  };

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(EASY_3ING_CHOC_META.title);
  const encodedImage = encodeURIComponent(heroCanonicalUrl);

  return (
    <div lang={isHi ? 'hi' : 'en'} className="w-full min-w-0">
      <SeoHead
        title={EASY_3ING_CHOC_META.seoTitle}
        description={EASY_3ING_CHOC_META.metaDescription}
        canonicalPath={EASY_3ING_CHOC_PATH}
        ogType="article"
        ogImage={heroCanonicalUrl}
        recipeId={deriveRecipeIdFromPath(EASY_3ING_CHOC_PATH)}
        schema={structuredData}
      />

      {/* COMPACT BILINGUAL LANGUAGE SELECTOR BAR (ENGLISH / हिंदी) */}
      <div className="no-print w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6">
        <div className="rounded-2xl bg-white dark:bg-[#31123B] border border-[#76127F]/18 dark:border-[#5E286D] shadow-cc-card px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#F9DDF2] dark:bg-[#491956] text-[#76127F] dark:text-[#F9A8D4] flex items-center justify-center shrink-0">
              <Languages className="w-4 h-4" aria-hidden="true" />
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
              Choose Your Language{' '}
              <span className="text-[#795D7B] dark:text-[#D9BEDF] font-normal mx-1">/</span>{' '}
              <span lang="hi">अपनी भाषा चुनें</span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose recipe language"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] p-1 border border-[#76127F]/15 dark:border-[#5E286D] self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-cc-purple-btn text-white shadow-sm'
                  : 'text-[#5E3A64] dark:text-[#D9BEDF] hover:text-[#76127F] dark:hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              lang="hi"
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                lang === 'hi'
                  ? 'bg-[#EC278F] text-white shadow-sm'
                  : 'text-[#5E3A64] dark:text-[#D9BEDF] hover:text-[#EC278F] dark:hover:text-white'
              }`}
            >
              हिंदी (Hindi)
            </button>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* BREADCRUMB NAVIGATION */}
        <nav
          aria-label="Breadcrumb"
          className="no-print mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-[#795D7B] dark:text-[#D9BEDF]"
        >
          <Link to="/" className="hover:text-[#EC278F] transition">
            {isHi ? 'होम' : 'Home'}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <Link to="/recipes" className="hover:text-[#EC278F] transition">
            {isHi ? 'रेसिपीज़' : 'Recipes'}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <Link to="/recipes/category/cakes-baking" className="hover:text-[#EC278F] transition">
            {isHi ? EASY_3ING_CHOC_META.categoryNameHi : EASY_3ING_CHOC_META.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <Link
            to={`/recipes/category/cakes-baking/${EASY_3ING_CHOC_META.subcategorySlug}`}
            className="hover:text-[#EC278F] transition font-semibold text-[#76127F] dark:text-[#F9A8D4]"
          >
            {isHi ? EASY_3ING_CHOC_META.subcategoryNameHi : EASY_3ING_CHOC_META.subcategoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <span className="text-[#241426] dark:text-[#FDF4FA] font-semibold">
            {isHi ? 'आसान 3-सामग्री चॉकलेट केक' : 'Easy 3-Ingredient Chocolate Cake'}
          </span>
        </nav>

        {/* ARTICLE HEADER & 16:9 LANDSCAPE HERO PHOTOGRAPH */}
        <header className="mb-8 rounded-[30px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Link
              to={`/recipes/category/cakes-baking/${EASY_3ING_CHOC_META.subcategorySlug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-cc-cta px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {isHi ? EASY_3ING_CHOC_META.subcategoryNameHi : EASY_3ING_CHOC_META.subcategoryName}
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3 py-1 text-xs font-bold text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
              {isHi
                ? 'सिर्फ 3 सामग्री · बिना तेल, बिना मक्खन · 25 मिनट बेकिंग'
                : 'Only 3 Ingredients · No Oil, No Butter · 25-Min Bake'}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#241426] dark:text-[#FDF4FA] leading-[1.15]">
            {isHi ? EASY_3ING_CHOC_META.titleHi : EASY_3ING_CHOC_META.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
            {isHi ? EASY_3ING_CHOC_META.shortSummaryHi : EASY_3ING_CHOC_META.shortSummary}
          </p>

          {/* Author, Updated Date, Difficulty & Diet Info */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#76127F]/12 py-3 text-xs sm:text-sm text-[#795D7B] dark:border-[#5E286D] dark:text-[#D9BEDF]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#4D075B] dark:text-[#FDF4FA]">
              <ChefHat className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'लेखक: ' : 'By '}
              <a
                href="#author"
                className="underline decoration-[#EC278F]/50 underline-offset-4 hover:text-[#EC278F]"
              >
                {EASY_3ING_CHOC_META.authorName}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {isHi ? 'अपडेट: ' : 'Updated: '}
              {EASY_3ING_CHOC_META.lastUpdated}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {isHi ? EASY_3ING_CHOC_META.difficultyHi : EASY_3ING_CHOC_META.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {isHi ? EASY_3ING_CHOC_META.dietLabelHi : EASY_3ING_CHOC_META.dietLabel}
            </span>
          </div>

          {/* Dedicated 16:9 Landscape High-Resolution Hero Photograph */}
          <figure className="mt-6 w-full overflow-hidden rounded-[24px] border border-[#76127F]/18 bg-[#FDF6FE] shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
            <div className="aspect-video w-full overflow-hidden bg-[#FDF6FE] dark:bg-[#260E2E]">
              <img
                src={EASY_3ING_CHOC_IMAGES.hero}
                alt={isHi ? EASY_3ING_CHOC_META.heroAltHi : EASY_3ING_CHOC_META.heroAlt}
                width={1376}
                height={768}
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="h-full w-full block object-cover object-center"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
              {isHi
                ? 'ताज़ा बेक किया 6 इंच का बिना तेल, बिना मक्खन 3-सामग्री चॉकलेट केक—हल्की कोको डस्टिंग और सॉफ्ट चॉकलेट क्रम्ब के साथ।'
                : 'Freshly baked 6-inch no-oil, no-butter 3-ingredient chocolate cake with a light cocoa powder dusting beside a neatly cut slice showing its soft dark chocolate crumb.'}
            </figcaption>
          </figure>

          {/* Consistent Recipe Metadata Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                label: isHi ? 'तैयारी समय' : 'Prep Time',
                value: isHi
                  ? `${EASY_3ING_CHOC_META.prepMinutes} मिनट`
                  : `${EASY_3ING_CHOC_META.prepMinutes} mins`,
                icon: Clock,
              },
              {
                label: isHi ? 'बेकिंग समय' : 'Bake Time',
                value: isHi
                  ? `${EASY_3ING_CHOC_META.cookMinutes} मिनट`
                  : `${EASY_3ING_CHOC_META.cookMinutes} mins`,
                icon: Flame,
              },
              {
                label: isHi ? 'ठंडा समय' : 'Cooling',
                value: isHi
                  ? `${EASY_3ING_CHOC_META.coolingMinutes} मिनट`
                  : `${EASY_3ING_CHOC_META.coolingMinutes} mins`,
                icon: Clock,
              },
              {
                label: isHi ? 'कुल समय' : 'Total Time',
                value: isHi
                  ? `${EASY_3ING_CHOC_META.totalMinutes} मिनट`
                  : `${EASY_3ING_CHOC_META.totalMinutes} mins`,
                icon: Clock,
              },
              {
                label: isHi ? 'ओवन तापमान' : 'Oven Temp',
                value: '170°C (340°F)',
                icon: Sparkles,
              },
              {
                label: isHi ? 'सर्विंग' : 'Yield',
                value: isHi ? `${servings} स्लाइस` : `${servings} slices`,
                icon: Users,
              },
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
            {(isHi
              ? [
                  'केवल 3 मुख्य सामग्री—डार्क चॉकलेट, रूम टेम्परेचर अंडे और सेल्फ-रेज़िंग मैदा',
                  'पूरी तरह बिना तेल और बिना मक्खन के तैयार रिच व मुलायम चॉकलेट केक',
                  '10 मिनट तैयारी, 170°C (340°F) पर 25 मिनट बेकिंग और 25 मिनट ठंडा समय (कुल 60 मिनट)',
                  'सर्व करने से पहले वैकल्पिक कोको डस्टिंग या पिघली डार्क चॉकलेट से सजाएं',
                ]
              : [
                  'Strictly 3 everyday ingredients—dark chocolate, room-temperature eggs, and self-raising flour',
                  'Naturally oil-free and butter-free with a rich cocoa flavour and soft, tender crumb',
                  '10 mins prep, 25 mins bake at 170°C (340°F), and 25 mins cooling (60 mins total)',
                  'Delicious plain, or finish with optional cocoa powder dusting or melted chocolate drizzle',
                ]
            ).map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-2 rounded-xl bg-[#FFF6FA] px-3.5 py-2.5 text-xs sm:text-sm text-[#4D075B] border border-[#76127F]/10 dark:bg-[#260E2E] dark:border-[#5E286D] dark:text-[#F9DDF2]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </header>

        {/* QUICK JUMP NAVIGATION — EXACTLY 5 COMPACT OPTIONS */}
        <div className="no-print mb-8 rounded-2xl border border-[#76127F]/14 bg-white/95 p-3.5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <nav
            aria-label={isHi ? 'क्विक जंप नेविगेशन' : 'Quick jump navigation'}
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
          >
            {EASY_3ING_CHOC_QUICK_JUMP.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3.5 py-1.5 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
              >
                <QuickJumpIcon iconKey={item.iconKey} />
                {item.label[lang]}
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
              {isHi ? 'प्रिंट करें' : 'Print Recipe'}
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
              {copiedLink ? (isHi ? 'कॉपी हो गया' : 'Copied') : isHi ? 'लिंक कॉपी करें' : 'Copy Link'}
            </button>
          </div>
        </div>

        {/* MY PERSONAL EXPERIENCE — PRESERVES GENUINE OWNER-PROVIDED COPY WITHOUT FABRICATION */}
        <section className="mb-8 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-1.5">
            {EASY_3ING_CHOC_ABOUT.sectionTitle[lang]}
          </h2>
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-3">
            {EASY_3ING_CHOC_ABOUT.subheading[lang]}
          </p>
          <p className="text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
            {EASY_3ING_CHOC_ABOUT.body[lang]}
          </p>
        </section>

        <div className="space-y-8">
          {/* SERVING CALCULATOR (1–20 SLICES) */}
          <section id="serving-calculator" className="scroll-mt-24">
            <Easy3IngChocServingCalculator
              lang={lang}
              servings={servings}
              onServingsChange={setServings}
              onCopyIngredients={handleCopyIngredients}
              copiedIngredients={copiedIngredients}
            />
          </section>

          {/* GRAMS TO CUPS & TEMPERATURE CONVERTER */}
          <section id="grams-to-cups" className="scroll-mt-24">
            <Easy3IngChocGramsToCupsConverter lang={lang} />
          </section>

          {/* INGREDIENTS SECTION WITH DEDICATED 9:16 3-INGREDIENT PHOTOGRAPH */}
          <section
            id="ingredients"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                  {isHi ? 'सामग्री (Ingredients)' : 'Ingredients'}
                </h2>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                  {isHi ? (
                    <>
                      <strong className="text-[#76127F] dark:text-[#F9A8D4]">
                        {servings} स्लाइस
                      </strong>{' '}
                      के अनुसार माप। केक बेस में केवल 3 मुख्य सामग्री हैं; नीचे दी गई सजावट वैकल्पिक है।
                    </>
                  ) : (
                    <>
                      Scaled for{' '}
                      <strong className="text-[#76127F] dark:text-[#F9A8D4]">
                        {servings} {servings === 1 ? 'slice' : 'slices'}
                      </strong>
                      . Strictly three main ingredients for the cake base; finishing ideas below are
                      optional.
                    </>
                  )}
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
                {copiedIngredients
                  ? isHi
                    ? 'सूची कॉपी हो गई'
                    : 'Copied List'
                  : isHi
                    ? 'सामग्री कॉपी करें'
                    : 'Copy Ingredients'}
              </button>
            </div>

            <figure className="mb-6 mx-auto max-w-md overflow-hidden rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] shadow-sm dark:border-[#5E286D] dark:bg-[#260E2E]">
              <img
                src={EASY_3ING_CHOC_IMAGES.ingredients}
                alt={isHi ? EASY_3ING_CHOC_META.ingredientsAltHi : EASY_3ING_CHOC_META.ingredientsAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-w-full block object-contain"
              />
              <figcaption className="px-4 py-2.5 text-xs text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
                {isHi
                  ? 'तीनों मुख्य सामग्री: बारीक कटी डार्क चॉकलेट, 4 बड़े अंडे और छना हुआ सेल्फ-रेज़िंग मैदा।'
                  : 'All three main ingredients: finely chopped dark chocolate, 4 room-temperature eggs, and sifted self-raising flour.'}
              </figcaption>
            </figure>

            <div className="space-y-6">
              {EASY_3ING_CHOC_INGREDIENT_GROUPS.map((group) => {
                const items = EASY_3ING_CHOC_INGREDIENTS.filter((i) => i.groupId === group.id);
                return (
                  <div key={group.id}>
                    <h3 className="font-display text-lg font-extrabold text-[#4D075B] dark:text-[#F9A8D4] mb-3 flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EC278F]" aria-hidden="true" />
                      {group.label[lang]}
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
                                    {formatScaledEasy3IngChocQuantity(ing, servings, lang)}
                                  </span>
                                  <span
                                    className={`text-sm sm:text-base font-bold text-[#241426] dark:text-[#FDF4FA] ${
                                      isChecked ? 'line-through' : ''
                                    }`}
                                  >
                                    {ing.name[lang]}
                                  </span>
                                  {ing.optional && (
                                    <span className="rounded-full bg-[#F9DDF2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4D075B] dark:bg-[#5E286D] dark:text-[#FDF4FA]">
                                      {isHi ? 'वैकल्पिक' : 'Optional'}
                                    </span>
                                  )}
                                </div>
                                {ing.note && (
                                  <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5 leading-relaxed">
                                    {ing.note[lang]}
                                  </p>
                                )}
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

          {/* KITCHEN EQUIPMENT — STRICTLY ESSENTIAL EQUIPMENT NAMES ONLY (ZERO DESCRIPTIONS) */}
          <section
            id="equipment"
            className="scroll-mt-24 rounded-[24px] border border-[#76127F]/14 bg-white/95 px-5 py-4 sm:px-6 sm:py-5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
              {isHi ? 'ज़रूरी किचन उपकरण' : 'Equipment Needed'}
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {EASY_3ING_CHOC_EQUIPMENT.map((tool) => (
                <li
                  key={tool.id}
                  className="flex items-center gap-2.5 rounded-xl border border-[#76127F]/12 bg-[#FDF6FE] px-3 py-2.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white border border-[#76127F]/12 dark:bg-[#31123B] dark:border-[#5E286D]">
                    <EquipmentIcon iconKey={tool.iconKey} />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#4D075B] dark:text-[#FDF4FA]">
                    {tool.name[lang]}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* STEP-BY-STEP RECIPE WITH 6 UNIQUE 9:16 STAGE PHOTOGRAPHS + COPY BUTTON */}
          <section
            id="instructions"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                  {isHi
                    ? 'स्टेप-बाय-स्टेप 3-सामग्री चॉकलेट केक बनाने की विधि'
                    : 'Step-by-Step Easy 3-Ingredient Chocolate Cake Recipe'}
                </h2>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                  {isHi ? (
                    <>
                      तैयारी: <strong>10 मिनट</strong> · बेकिंग: <strong>25 मिनट</strong> (
                      <strong>170°C / 340°F</strong>) · ठंडा समय: <strong>25 मिनट</strong> · कुल समय:{' '}
                      <strong>60 मिनट</strong> · टिन: <strong>6 इंच गोल</strong>
                    </>
                  ) : (
                    <>
                      Prep: <strong>10 minutes</strong> · Oven Bake:{' '}
                      <strong>25 minutes at 170°C (340°F)</strong> · Cooling:{' '}
                      <strong>25 minutes</strong> · Total: <strong>60 minutes</strong> · Tin:{' '}
                      <strong>6-inch (15 cm) round</strong>.
                    </>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyRecipeSteps}
                className="no-print bg-cc-cta inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
              >
                {copiedRecipe ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copiedRecipe
                  ? isHi
                    ? 'विधि कॉपी हो गई'
                    : 'Copied Instructions'
                  : isHi
                    ? 'रेसिपी विधि कॉपी करें'
                    : 'Copy Instructions'}
              </button>
            </div>

            <ol className="space-y-6">
              {EASY_3ING_CHOC_STEPS.map((step) => (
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
                          {step.stageLabel[lang]}
                        </span>
                        {step.durationHint && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-mono-tabular font-semibold text-[#76127F] border border-[#76127F]/15 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {step.durationHint[lang]}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                        {isHi ? `स्टेप ${step.stepNumber}` : `Step ${step.stepNumber}`} —{' '}
                        {step.title[lang]}
                      </h3>
                    </div>
                  </div>

                  {step.image && (
                    <figure className="w-full max-w-sm sm:max-w-md mx-auto mb-4 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                      <img
                        src={step.image}
                        alt={step.imageAlt ? step.imageAlt[lang] : step.title[lang]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto max-w-full block object-contain bg-white dark:bg-[#31123B]"
                      />
                    </figure>
                  )}

                  <p className="text-sm sm:text-[15px] text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                    {step.instruction[lang]}
                  </p>

                  {step.tip && (
                    <p className="mt-3.5 rounded-xl bg-white/90 border border-[#76127F]/14 px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9DDF2] leading-relaxed">
                      <strong>{isHi ? 'टिप:' : 'Tip:'}</strong> {step.tip[lang]}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </section>

          {/* OPTIONAL FINISHING & SERVING IDEAS */}
          <section
            id="serving-finishing"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {isHi
                ? 'वैकल्पिक सजावट (3 मुख्य सामग्री से अलग)'
                : 'Optional Finishing (Separate from the 3-Ingredient Base)'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
              {isHi ? 'सर्व और सजावट के आइडिया' : 'Optional Finishing & Serving Ideas'}
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
              {EASY_3ING_CHOC_FINISHING.intro[lang]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {EASY_3ING_CHOC_FINISHING.ideas.map((idea) => (
                <div
                  key={idea.title.en}
                  className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA]">
                      {idea.title[lang]}
                    </h3>
                    <span className="rounded-full bg-[#F9DDF2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4D075B] dark:bg-[#5E286D] dark:text-[#FDF4FA]">
                      {isHi ? 'वैकल्पिक' : 'Optional'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                    {idea.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* IMPORTANT TIPS — EXACT 7 OWNER-PROVIDED TIPS */}
          <section
            id="tips"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              {EASY_3ING_CHOC_TIPS_SECTION.eyebrow[lang]}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
              {EASY_3ING_CHOC_TIPS_SECTION.heading[lang]}
            </h2>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {EASY_3ING_CHOC_TIPS_SECTION.items.map((tip, idx) => (
                <li
                  key={tip.en}
                  className="flex items-start gap-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cc-purple-btn font-mono-tabular text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                    {tip[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* CONDITIONAL STORAGE — STRICTLY 3 CONCISE PRACTICAL POINTS */}
          <section
            id="storage"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {isHi ? 'स्टोरेज गाइड' : 'Storage Guide'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
              {EASY_3ING_CHOC_STORAGE.heading[lang]}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EASY_3ING_CHOC_STORAGE.points.map((point) => (
                <div
                  key={point.title.en}
                  className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <h3 className="font-display text-base font-bold text-[#4D075B] dark:text-[#FDF4FA] mb-1.5">
                    {point.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
                    {point.body[lang]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* NUTRITION & CALORIE CALCULATOR */}
          <section id="nutrition-calculator" className="scroll-mt-24">
            <Easy3IngChocNutritionCalculator
              lang={lang}
              servings={servings}
              onServingsChange={setServings}
            />
          </section>

          {/* FREQUENTLY ASKED QUESTIONS — COMPLETE BILINGUAL FAQS (CONSISTENT WITH FAQPAGE JSON-LD) */}
          <section
            id="faqs"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              {isHi ? 'सवाल और जवाब' : 'Questions & Answers'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
              {isHi
                ? 'अक्सर पूछे जाने वाले सवाल (FAQs)'
                : 'Frequently Asked Questions'}
            </h2>

            <div className="space-y-3">
              {EASY_3ING_CHOC_FAQS.map((faq, idx) => {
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
                        {faq.question[lang]}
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
                        <p className="pt-3">{faq.answer[lang]}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* RATE THIS RECIPE & REVIEWS */}
          <RecipeRatingSection
            recipeId={deriveRecipeIdFromPath(EASY_3ING_CHOC_PATH)}
            recipeTitle={EASY_3ING_CHOC_META.title}
          />

          {/* RELATED RECIPES (6 VERIFIED EXISTING CRAVE & COOK CAKES) */}
          <section id="related-recipes" className="scroll-mt-24 no-print">
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                {isHi ? 'CRAVE & COOK पर और भी चॉकलेट केक' : 'Keep Baking with CRAVE & COOK'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                {isHi ? 'संबंधित चॉकलेट और आसान केक रेसिपीज़' : 'Related Chocolate & Easy Cake Recipes'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {EASY_3ING_CHOC_RELATED.map((recipe) => (
                <Link
                  key={recipe.path}
                  to={recipe.path}
                  className="group rounded-[24px] border border-[#76127F]/14 bg-white/95 overflow-hidden shadow-cc-card hover:-translate-y-0.5 hover:border-[#EC278F]/40 transition flex flex-col dark:border-[#5E286D] dark:bg-[#31123B]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#FDF6FE] dark:bg-[#260E2E]">
                    <img
                      src={recipe.image}
                      alt={recipe.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-300"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                        {recipe.categoryLabel[lang]}
                      </span>
                      <span className="rounded-full bg-[#FDF6FE] border border-[#76127F]/15 px-2 py-0.5 text-[10px] font-bold text-[#4D075B] dark:bg-[#260E2E] dark:border-[#5E286D] dark:text-[#F9DDF2]">
                        {recipe.difficultyLabel[lang]}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#241426] dark:text-[#FDF4FA] mt-1 group-hover:text-[#76127F] dark:group-hover:text-[#F9A8D4] line-clamp-2">
                      {recipe.title[lang]}
                    </h3>
                    <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-1.5 line-clamp-2 flex-1">
                      {recipe.summary[lang]}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-[#76127F]/10 dark:border-[#5E286D] flex items-center justify-between text-xs font-semibold text-[#4D075B] dark:text-[#F9DDF2]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
                        {recipe.timeLabel[lang]}
                      </span>
                      <span className="text-[#EC278F] group-hover:translate-x-0.5 transition">
                        {isHi ? 'रेसिपी देखें →' : 'View Recipe →'}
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
                  {isHi ? 'रेसिपी प्रिंट या शेयर करें' : 'Print or Share This Recipe'}
                </h2>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                  {isHi
                    ? 'किचन के लिए साफ प्रिंट निकालें या इस आसान 3-सामग्री चॉकलेट केक को दोस्तों व परिवार के साथ शेयर करें।'
                    : 'Print a tidy kitchen copy or share this Easy 3-Ingredient Chocolate Cake with friends and family.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handlePrint}
                className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                {isHi ? 'पूरी रेसिपी प्रिंट करें' : 'Print Full Recipe'}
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
                {isHi ? 'शेयर करें' : 'Share'}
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
                {copiedLink
                  ? isHi
                    ? 'लिंक कॉपी हो गया'
                    : 'Link Copied'
                  : isHi
                    ? 'लिंक कॉपी करें'
                    : 'Copy Link'}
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

          {/* ABOUT THE AUTHOR */}
          <section
            id="author"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-4">
              {isHi ? 'लेखक के बारे में' : 'About the Author'}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="shrink-0">
                <BrandLogo variant="social" />
              </div>

              <div className="space-y-2.5 min-w-0">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                    {EASY_3ING_CHOC_META.authorName}
                  </h2>
                  <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                    {isHi ? EASY_3ING_CHOC_META.authorRoleHi : EASY_3ING_CHOC_META.authorRole}
                  </p>
                </div>

                <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                  {isHi ? (
                    <>
                      वैष्णवी तोमर ने CRAVE &amp; COOK — <em>Discover Flavours. Create Cravings.</em>{' '}
                      — की शुरुआत सरल और भरोसेमंद होम बेकिंग रेसिपीज़, सटीक ग्राम-कप माप और झटपट बनने वाले
                      होममेड केक दुनिया भर के पाठकों के साथ साझा करने के लिए की।
                    </>
                  ) : (
                    <>
                      Vaishnavi Tomar founded CRAVE &amp; COOK —{' '}
                      <em>Discover Flavours. Create Cravings.</em> — to share clear metric and cup
                      baking guides, quick everyday desserts, and approachable homemade cakes with
                      readers worldwide.
                    </>
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                  <a
                    href="mailto:vaishnavitomar1304@gmail.com"
                    className="inline-flex items-center gap-1.5 text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    vaishnavitomar1304@gmail.com
                  </a>
                  <Link
                    to="/about"
                    className="text-[#EC278F] hover:underline underline-offset-4 dark:text-[#F9A8D4]"
                  >
                    {isHi ? 'CRAVE & COOK के बारे में और जानें →' : 'Read More About CRAVE & COOK →'}
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
};
