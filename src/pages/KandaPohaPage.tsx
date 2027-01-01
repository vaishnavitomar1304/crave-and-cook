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
  Disc,
  Filter,
  Flame,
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
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {RecipeRatingSection} from '../components/RecipeRatingSection';
import {deriveRecipeIdFromPath} from '../utils/recipeSchema';
import {BrandLogo} from '../components/BrandLogo';
import {
  KandaPohaGramsToCupsConverter,
  KandaPohaNutritionCalculator,
  KandaPohaServingCalculator,
} from '../components/KandaPohaCalculators';
import {
  KANDA_POHA_ABOUT,
  KANDA_POHA_EQUIPMENT,
  KANDA_POHA_FAQS,
  KANDA_POHA_IMAGES,
  KANDA_POHA_INGREDIENTS,
  KANDA_POHA_INGREDIENT_GROUPS,
  KANDA_POHA_META,
  KANDA_POHA_PATH,
  KANDA_POHA_QUICK_JUMP,
  KANDA_POHA_RELATED,
  KANDA_POHA_STEPS,
  KANDA_POHA_STORAGE,
  KANDA_POHA_TIPS_SECTION,
  KandaPohaEquipmentItem,
  KandaPohaLang,
  KandaPohaQuickJumpItem,
  calculateKandaPohaNutrition,
  formatScaledKandaPohaQuantity,
} from '../data/kandaPohaArticle';
import {SITE_URL} from '../utils/sitemap';

function QuickJumpIcon({iconKey}: {iconKey: KandaPohaQuickJumpItem['iconKey']}) {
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

function EquipmentIcon({iconKey}: {iconKey: KandaPohaEquipmentItem['iconKey']}) {
  const cls = 'h-3.5 w-3.5 text-[#EC278F] shrink-0';
  switch (iconKey) {
    case 'strainer':
      return <Filter className={cls} aria-hidden="true" />;
    case 'bowl':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'pan':
      return <Circle className={cls} aria-hidden="true" />;
    case 'lid':
      return <Disc className={cls} aria-hidden="true" />;
    case 'spatula':
      return <ChefHat className={cls} aria-hidden="true" />;
    case 'spoons':
      return <Scale className={cls} aria-hidden="true" />;
  }
}

export const KandaPohaPage: React.FC = () => {
  const [lang, setLang] = useState<KandaPohaLang>('en');
  const [servings, setServings] = useState<number>(KANDA_POHA_META.baseServings);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string | null>(KANDA_POHA_FAQS[0].id);
  const [copiedIngredients, setCopiedIngredients] = useState(false);
  const [copiedRecipe, setCopiedRecipe] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const isHi = lang === 'hi';
  const canonicalUrl = `${SITE_URL}${KANDA_POHA_PATH}`;
  const heroCanonicalUrl = `${SITE_URL}${KANDA_POHA_IMAGES.hero}`;

  const baseNutrition = useMemo(
    () => calculateKandaPohaNutrition(KANDA_POHA_META.baseServings, true).perServing,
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
              name: KANDA_POHA_META.categoryName,
              item: `${SITE_URL}/recipes/category/${KANDA_POHA_META.categorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: KANDA_POHA_META.subcategoryName,
              item: `${SITE_URL}/recipes/category/${KANDA_POHA_META.categorySlug}/${KANDA_POHA_META.subcategorySlug}`,
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: KANDA_POHA_META.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Recipe',
          name: KANDA_POHA_META.title,
          description: KANDA_POHA_META.metaDescription,
          url: canonicalUrl,
          image: [heroCanonicalUrl],
          author: {
            '@type': 'Person',
            name: KANDA_POHA_META.authorName,
            url: `${SITE_URL}/about`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CRAVE & COOK',
            url: SITE_URL,
          },
          datePublished: KANDA_POHA_META.publishedDate,
          dateModified: KANDA_POHA_META.lastUpdated,
          prepTime: `PT${KANDA_POHA_META.prepMinutes}M`,
          cookTime: `PT${KANDA_POHA_META.cookMinutes}M`,
          totalTime: `PT${KANDA_POHA_META.totalMinutes}M`,
          recipeYield: `${KANDA_POHA_META.baseServings} servings`,
          recipeCategory: 'Breakfast Recipes, Indian Breakfast Recipes',
          recipeCuisine: 'Indian, Maharashtrian',
          suitableForDiet: [
            'https://schema.org/VegetarianDiet',
            'https://schema.org/VeganDiet',
            'https://schema.org/GlutenFreeDiet',
          ],
          keywords: [
            KANDA_POHA_META.primaryKeyword,
            ...KANDA_POHA_META.secondaryKeywords,
          ].join(', '),
          recipeIngredient: KANDA_POHA_INGREDIENTS.map((ing) => ing.schemaLine),
          recipeInstructions: KANDA_POHA_STEPS.map((step) => ({
            '@type': 'HowToStep',
            position: step.stepNumber,
            name: step.title.en,
            text: step.instruction.en,
            image: `${SITE_URL}${step.image}`,
            url: `${canonicalUrl}#step-${step.stepNumber}`,
          })),
          nutrition: {
            '@type': 'NutritionInformation',
            servingSize: '1 bowl (half of 2-serving batch, estimate with peanuts)',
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
          mainEntity: KANDA_POHA_FAQS.map((faq) => ({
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
    const title = isHi ? KANDA_POHA_META.titleHi : KANDA_POHA_META.title;
    const lines: string[] = [
      isHi
        ? `${title} — ${servings} सर्विंग के लिए सामग्री`
        : `${title} — Ingredients for ${servings} ${servings === 1 ? 'serving' : 'servings'}`,
      '',
    ];
    for (const group of KANDA_POHA_INGREDIENT_GROUPS) {
      lines.push(`${group.label[lang]}:`);
      KANDA_POHA_INGREDIENTS.filter((i) => i.groupId === group.id).forEach((ing) => {
        lines.push(`- ${formatScaledKandaPohaQuantity(ing, servings, lang)} ${ing.name[lang]}`);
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
    const title = isHi ? KANDA_POHA_META.titleHi : KANDA_POHA_META.title;
    const lines: string[] = [
      title,
      isHi
        ? `तैयारी: ${KANDA_POHA_META.prepMinutes} मिनट (पोहा रेस्ट: ${KANDA_POHA_META.pohaRestMinutes} मिनट) | कुकिंग: ${KANDA_POHA_META.cookMinutes} मिनट (गैस स्टोव) | कुल समय: ${KANDA_POHA_META.totalMinutes} मिनट | ${servings} सर्विंग`
        : `Prep: ${KANDA_POHA_META.prepMinutes} mins (5-min poha rest overlaps) | Stovetop Cook: ${KANDA_POHA_META.cookMinutes} mins | Total: ${KANDA_POHA_META.totalMinutes} mins | ${servings} ${servings === 1 ? 'serving' : 'servings'}`,
      '',
      isHi ? 'विधि:' : 'Instructions:',
    ];

    KANDA_POHA_STEPS.forEach((step) => {
      lines.push(`${step.stepNumber}. ${step.title[lang]} [${step.heatLevel[lang]}]`);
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
          title: isHi ? KANDA_POHA_META.titleHi : KANDA_POHA_META.title,
          text: isHi ? KANDA_POHA_META.shortSummaryHi : KANDA_POHA_META.shortSummary,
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
  const encodedTitle = encodeURIComponent(KANDA_POHA_META.title);
  const encodedImage = encodeURIComponent(heroCanonicalUrl);

  return (
    <div lang={isHi ? 'hi' : 'en'} className="w-full min-w-0">
      <SeoHead
        title={KANDA_POHA_META.seoTitle}
        description={KANDA_POHA_META.metaDescription}
        canonicalPath={KANDA_POHA_PATH}
        ogType="article"
        ogImage={heroCanonicalUrl}
        recipeId={deriveRecipeIdFromPath(KANDA_POHA_PATH)}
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
          <Link
            to={`/recipes/category/${KANDA_POHA_META.categorySlug}`}
            className="hover:text-[#EC278F] transition"
          >
            {isHi ? KANDA_POHA_META.categoryNameHi : KANDA_POHA_META.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <Link
            to={`/recipes/category/${KANDA_POHA_META.categorySlug}/${KANDA_POHA_META.subcategorySlug}`}
            className="hover:text-[#EC278F] transition font-semibold text-[#76127F] dark:text-[#F9A8D4]"
          >
            {isHi ? KANDA_POHA_META.subcategoryNameHi : KANDA_POHA_META.subcategoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <span className="text-[#241426] dark:text-[#FDF4FA] font-semibold">
            {isHi ? KANDA_POHA_META.titleHi : KANDA_POHA_META.title}
          </span>
        </nav>

        {/* ARTICLE HEADER & 16:9 LANDSCAPE HERO PHOTOGRAPH */}
        <header className="mb-8 rounded-[30px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Link
              to={`/recipes/category/${KANDA_POHA_META.categorySlug}/${KANDA_POHA_META.subcategorySlug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-cc-cta px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {isHi ? KANDA_POHA_META.subcategoryNameHi : KANDA_POHA_META.subcategoryName}
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] px-3 py-1 text-xs font-bold text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
              {isHi
                ? '10 मिनट ब्रेकफास्ट · गैस स्टोव · खिला-खिला कांदा पोहा'
                : '10-Minute Breakfast · Stovetop · Maharashtrian Style'}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#241426] dark:text-[#FDF4FA] leading-[1.15]">
            {isHi ? KANDA_POHA_META.titleHi : KANDA_POHA_META.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#241426]/85 dark:text-[#FDF4FA]/85 leading-relaxed">
            {isHi ? KANDA_POHA_META.shortSummaryHi : KANDA_POHA_META.shortSummary}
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
                {KANDA_POHA_META.authorName}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {isHi ? 'अपडेट: ' : 'Updated: '}
              {KANDA_POHA_META.lastUpdated}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {isHi ? KANDA_POHA_META.difficultyHi : KANDA_POHA_META.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {isHi ? KANDA_POHA_META.dietLabelHi : KANDA_POHA_META.dietLabel}
            </span>
          </div>

          {/* Dedicated 16:9 Landscape High-Resolution Hero Photograph */}
          <figure className="mt-6 w-full overflow-hidden rounded-[24px] border border-[#76127F]/18 bg-[#FDF6FE] shadow-md dark:border-[#5E286D] dark:bg-[#260E2E]">
            <div className="aspect-video w-full overflow-hidden bg-[#FDF6FE] dark:bg-[#260E2E]">
              <img
                src={KANDA_POHA_IMAGES.hero}
                alt={isHi ? KANDA_POHA_META.heroAltHi : KANDA_POHA_META.heroAlt}
                width={1376}
                height={768}
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="h-full w-full block object-cover object-center"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs sm:text-[13px] text-[#795D7B] dark:text-[#D9BEDF] border-t border-[#76127F]/12 dark:border-[#5E286D] text-center">
              {isHi
                ? 'खिला-खिला स्ट्रीट-स्टाइल कांदा पोहा—सुनहरे प्याज़, कुरकुरी भुनी मूंगफली, करी पत्ते, ताज़ा हरा धनिया और नींबू के साथ।'
                : 'Fluffy street-style Kanda Poha finished with caramelized onions, crunchy roasted peanuts, curry leaves, fresh coriander, and a lemon wedge.'}
            </figcaption>
          </figure>

          {/* Consistent Stovetop Recipe Metadata Grid (Zero Oven Temperature) */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                label: isHi ? 'तैयारी समय' : 'Prep Time',
                value: isHi
                  ? `${KANDA_POHA_META.prepMinutes} मिनट`
                  : `${KANDA_POHA_META.prepMinutes} mins`,
                icon: Clock,
              },
              {
                label: isHi ? 'कुकिंग समय' : 'Cook Time',
                value: isHi
                  ? `${KANDA_POHA_META.cookMinutes} मिनट`
                  : `${KANDA_POHA_META.cookMinutes} mins`,
                icon: Flame,
              },
              {
                label: isHi ? 'पोहा रेस्ट' : 'Poha Rest',
                value: isHi
                  ? `${KANDA_POHA_META.pohaRestMinutes} मिनट*`
                  : `${KANDA_POHA_META.pohaRestMinutes} mins*`,
                icon: Clock,
              },
              {
                label: isHi ? 'कुल समय' : 'Total Time',
                value: isHi
                  ? `${KANDA_POHA_META.totalMinutes} मिनट`
                  : `${KANDA_POHA_META.totalMinutes} mins`,
                icon: Clock,
              },
              {
                label: isHi ? 'पकाने की विधि' : 'Method',
                value: isHi ? 'गैस स्टोव' : 'Stovetop',
                icon: Sparkles,
              },
              {
                label: isHi ? 'सर्विंग' : 'Yield',
                value: isHi
                  ? `${servings} सर्विंग`
                  : `${servings} ${servings === 1 ? 'serving' : 'servings'}`,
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

          <p className="mt-2.5 text-[11px] sm:text-xs text-[#795D7B] dark:text-[#D9BEDF]">
            {isHi
              ? '*पोहे का 5 मिनट का रेस्ट प्याज़ काटने और धीमी आंच पर 2 मिनट मूंगफली भूनने के साथ ही पूरा हो जाता है, इसलिए कुल समय 10 मिनट रहता है।'
              : '*The 5-minute poha rest overlaps with chopping aromatics and roasting peanuts on low heat, keeping total kitchen time to 10 minutes.'}
          </p>

          {/* Recipe Highlights */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(isHi
              ? [
                  'मोटे पोहे को छलनी में धोकर 5 मिनट रेस्ट देने से हर दाना खिला-खिला बनता है',
                  'धीमी आंच पर 2 मिनट भुनी मूंगफली मिलाने के बाद भी कुरकुरी बनी रहती है',
                  'हल्का पानी छिड़ककर ढककर धीमी आंच पर 2 मिनट भाप देने से पोहा सूखा नहीं पड़ता',
                  'गैस बंद करने के बाद नींबू का रस और ताज़ा हरा धनिया डालने से स्वाद ताज़ा व चटपटा रहता है',
                ]
              : [
                  'Quick strainer rinse and 5-minute rest keeps thick poha fluffy and separate',
                  'Peanuts roasted slowly on low heat for 2 minutes stay crunchy even after mixing',
                  'Optional splash of water plus 2 minutes covered steaming on low heat prevents dryness',
                  'Lemon juice and fresh coriander added off the heat for a bright, never-bitter finish',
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
            {KANDA_POHA_QUICK_JUMP.map((item) => (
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

        {/* ABOUT THIS RECIPE — EXACT OWNER-SUPPLIED PERSONAL PARAGRAPH */}
        <section className="mb-8 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
            {KANDA_POHA_ABOUT.sectionTitle[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
            {KANDA_POHA_ABOUT.body[lang]}
          </p>
        </section>

        <div className="space-y-8">
          {/* SERVING CALCULATOR (1–20 SERVINGS) */}
          <section id="serving-calculator" className="scroll-mt-24">
            <KandaPohaServingCalculator
              lang={lang}
              servings={servings}
              onServingsChange={setServings}
              onCopyIngredients={handleCopyIngredients}
              copiedIngredients={copiedIngredients}
            />
          </section>

          {/* GRAMS TO CUPS CONVERTER + STOVETOP HEAT GUIDE */}
          <section id="grams-to-cups" className="scroll-mt-24">
            <KandaPohaGramsToCupsConverter lang={lang} />
          </section>

          {/* INGREDIENTS SECTION WITH DYNAMIC QUANTITIES & CHECKBOXES */}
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
                        {servings} सर्विंग
                      </strong>{' '}
                      के अनुसार माप। खाना बनाते समय हर सामग्री पर टिक लगा सकते हैं।
                    </>
                  ) : (
                    <>
                      Scaled for{' '}
                      <strong className="text-[#76127F] dark:text-[#F9A8D4]">
                        {servings} {servings === 1 ? 'serving' : 'servings'}
                      </strong>
                      . Check off each item as you prep.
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

            <div className="space-y-6">
              {KANDA_POHA_INGREDIENT_GROUPS.map((group) => {
                const items = KANDA_POHA_INGREDIENTS.filter((i) => i.groupId === group.id);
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
                                    {formatScaledKandaPohaQuantity(ing, servings, lang)}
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

          {/* ESSENTIAL KITCHEN EQUIPMENT — SHORT LINES ONLY */}
          <section
            id="equipment"
            className="scroll-mt-24 rounded-[24px] border border-[#76127F]/14 bg-white/95 px-5 py-4 sm:px-6 sm:py-5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
              {isHi ? 'ज़रूरी किचन उपकरण' : 'Equipment Needed'}
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {KANDA_POHA_EQUIPMENT.map((tool) => (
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

          {/* STEP-BY-STEP RECIPE WITH 5 UNIQUE FOOD-ONLY STAGE PHOTOGRAPHS */}
          <section
            id="instructions"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                  {isHi
                    ? 'स्टेप-बाय-स्टेप स्ट्रीट-स्टाइल कांदा पोहा विधि'
                    : 'Step-by-Step Street-Style Kanda Poha Instructions'}
                </h2>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                  {isHi ? (
                    <>
                      तैयारी: <strong>3 मिनट</strong> (5 मिनट पोहा रेस्ट) · गैस कुकिंग:{' '}
                      <strong>7 मिनट</strong> · कुल समय: <strong>10 मिनट</strong> · विधि:{' '}
                      <strong>गैस स्टोव</strong>
                    </>
                  ) : (
                    <>
                      Active Prep: <strong>3 minutes</strong> (5-min poha rest overlaps) · Stovetop
                      Cook: <strong>7 minutes</strong> · Total: <strong>10 minutes</strong>.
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
              {KANDA_POHA_STEPS.map((step) => (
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
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-mono-tabular font-semibold text-[#76127F] border border-[#76127F]/15 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {step.durationHint[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#4D075B] border border-[#EC278F]/20 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9DDF2]">
                          <Flame className="h-3 w-3 text-[#EC278F]" aria-hidden="true" />
                          {step.heatLevel[lang]}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug">
                        {isHi ? `स्टेप ${step.stepNumber}` : `Step ${step.stepNumber}`} —{' '}
                        {step.title[lang]}
                      </h3>
                    </div>
                  </div>

                  <figure className="w-full max-w-sm sm:max-w-md mx-auto mb-4 overflow-hidden rounded-2xl border border-[#76127F]/18 bg-white shadow-md dark:border-[#5E286D] dark:bg-[#31123B]">
                    <img
                      src={step.image}
                      alt={step.imageAlt[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto max-w-full block object-contain bg-white dark:bg-[#31123B]"
                    />
                  </figure>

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

          {/* MY BAKING TIPS — EXACT HEADING & EXACT 5 OWNER-SUPPLIED TIPS */}
          <section
            id="tips"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              {KANDA_POHA_TIPS_SECTION.eyebrow[lang]}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
              {KANDA_POHA_TIPS_SECTION.heading[lang]}
            </h2>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {KANDA_POHA_TIPS_SECTION.items.map((tip, idx) => (
                <li
                  key={tip.id}
                  className="flex items-start gap-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cc-purple-btn font-mono-tabular text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mb-1">
                      {tip.heading[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed">
                      {tip.body[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* STORAGE & REHEATING — CONCISE, FOOD-SAFE, NO INVENTED DURATIONS */}
          <section
            id="storage"
            className="scroll-mt-24 rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {isHi ? 'स्टोरेज और रीहीटिंग गाइड' : 'Storage & Reheating Guide'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
              {KANDA_POHA_STORAGE.heading[lang]}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KANDA_POHA_STORAGE.points.map((point) => (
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

          {/* NUTRITION & CALORIE CALCULATOR (1–20 SERVINGS) */}
          <section id="nutrition-calculator" className="scroll-mt-24">
            <KandaPohaNutritionCalculator
              lang={lang}
              servings={servings}
              onServingsChange={setServings}
            />
          </section>

          {/* FREQUENTLY ASKED QUESTIONS — EXACT 9 OWNER-SUPPLIED FAQS (ACCORDION) */}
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
              {KANDA_POHA_FAQS.map((faq, idx) => {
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
            recipeId={deriveRecipeIdFromPath(KANDA_POHA_PATH)}
            recipeTitle={KANDA_POHA_META.title}
          />

          {/* RELATED RECIPES (6 VERIFIED EXISTING CRAVE & COOK RECIPES) */}
          <section id="related-recipes" className="scroll-mt-24 no-print">
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                {isHi ? 'CRAVE & COOK पर और भी सुबह की रेसिपीज़' : 'More Morning Ideas on CRAVE & COOK'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                {isHi ? 'संबंधित रेसिपीज़' : 'Related Recipes'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {KANDA_POHA_RELATED.map((recipe) => (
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
                    ? 'किचन के लिए साफ प्रिंट निकालें या इस 10-मिनट कांदा पोहा रेसिपी को दोस्तों व परिवार के साथ शेयर करें।'
                    : 'Print a tidy kitchen copy or share this 10-minute Kanda Poha recipe with friends and family.'}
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
                    {KANDA_POHA_META.authorName}
                  </h2>
                  <p className="text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                    {isHi ? KANDA_POHA_META.authorRoleHi : KANDA_POHA_META.authorRole}
                  </p>
                </div>

                <p className="text-sm text-[#241426]/90 dark:text-[#FDF4FA]/90 leading-relaxed max-w-2xl">
                  {isHi ? (
                    <>
                      वैष्णवी तोमर ने CRAVE &amp; COOK — <em>Discover Flavours. Create Cravings.</em>{' '}
                      — की शुरुआत सरल और भरोसेमंद होम कुकिंग रेसिपीज़, सटीक ग्राम-कप माप और झटपट बनने वाले
                      इंडियन ब्रेकफास्ट व होममेड व्यंजन पाठकों के साथ साझा करने के लिए की।
                    </>
                  ) : (
                    <>
                      Vaishnavi Tomar founded CRAVE &amp; COOK —{' '}
                      <em>Discover Flavours. Create Cravings.</em> — to share approachable everyday
                      Indian breakfasts, clear metric and cup measurements, and practical home
                      cooking guides with readers worldwide.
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
