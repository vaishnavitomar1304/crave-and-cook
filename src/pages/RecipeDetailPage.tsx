import {useEffect, useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  Printer,
  Share2,
  Users,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {RecipeCard} from '../components/RecipeCard';
import {RecipeRatingSection} from '../components/RecipeRatingSection';
import {AuthorProfileCard} from '../components/AuthorProfileCard';
import {OFFICIAL_AUTHOR} from '../data/author';
import {RECIPES} from '../data/recipes';
import {CATEGORIES} from '../data/categories';
import {useFavourites} from '../context/FavouritesContext';
import {toAbsoluteImageUrl, toCanonicalUrl} from '../utils/siteConfig';

function deriveStepHeading(instruction: string, index: number): string {
  const cleaned = instruction.trim();
  if (!cleaned) return `Step ${index + 1}`;
  const firstClause = cleaned.split(/[.;:–—]/)[0]?.trim() || cleaned;
  if (firstClause.length <= 68) return firstClause;
  return `${firstClause.slice(0, 65).trimEnd()}...`;
}

function formatScaledAmount(amount: number): string {
  if (amount <= 0) return '0';
  const rounded = Math.round(amount * 100) / 100;
  if (Number.isInteger(rounded)) return String(rounded);
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fractions: [number, string][] = [
    [0.25, '1/4'],
    [0.33, '1/3'],
    [0.5, '1/2'],
    [0.67, '2/3'],
    [0.75, '3/4'],
  ];
  for (const [val, label] of fractions) {
    if (Math.abs(frac - val) < 0.06) {
      return whole > 0 ? `${whole} ${label}` : label;
    }
  }
  return rounded.toFixed(1).replace(/\.0$/, '');
}

export function RecipeDetailPage({overrideSlug}: {overrideSlug?: string}) {
  const params = useParams();
  const slug = overrideSlug ?? params.slug ?? '';
  const recipe = RECIPES.find((r) => r.slug === slug);

  const [targetServings, setTargetServings] = useState<number>(recipe?.servings ?? 2);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [shareFeedback, setShareFeedback] = useState('');
  const {isFavourite, toggleFavourite} = useFavourites();

  useEffect(() => {
    if (recipe) {
      setTargetServings(recipe.servings);
      setCheckedIngredients({});
      setShareFeedback('');
    }
  }, [recipe?.slug, recipe?.servings]);

  // Keep serving count synchronized when navigating between recipes
  const activeServings = recipe ? (targetServings > 0 ? targetServings : recipe.servings) : 2;
  const scaleFactor = recipe ? activeServings / recipe.servings : 1;

  const relatedRecipes = useMemo(() => {
    if (!recipe) return [];
    return RECIPES.filter(
      (r) =>
        r.slug !== recipe.slug &&
        (r.cuisine === recipe.cuisine || r.categories.some((c) => recipe.categories.includes(c))),
    ).slice(0, 3);
  }, [recipe]);

  if (!recipe) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead title="Recipe Not Found" description="Requested recipe was not found." noIndex />
        <h1 className="font-display text-3xl font-semibold mb-3">Recipe Not Found</h1>
        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
          Explore our full recipe archive to find dishes by cuisine, meal time, or dietary style.
        </p>
        <Link
          to="/recipes"
          className="px-6 py-3 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold inline-block"
        >
          Browse Recipes
        </Link>
      </div>
    );
  }

  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
  const fav = isFavourite(recipe.slug);

  const toggleCheck = (idx: number) => {
    setCheckedIngredients((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${recipe.title} — CRAVE & COOK`,
          text: recipe.summary,
          url,
        });
        setShareFeedback('Shared');
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareFeedback('Link copied');
      setTimeout(() => setShareFeedback(''), 2500);
    } catch {
      setShareFeedback('Copy link from browser bar');
      setTimeout(() => setShareFeedback(''), 2500);
    }
  };

  const primaryCategory = recipe.categories
    .map((catSlug) => CATEGORIES.find((c) => c.slug === catSlug))
    .find((c): c is NonNullable<typeof c> => Boolean(c));
  const recipeUrl = toCanonicalUrl(`/recipes/${recipe.slug}`);
  const recipeImageUrl = toAbsoluteImageUrl(recipe.image);

  const breadcrumbSchema: Record<string, unknown> = {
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
      ...(primaryCategory
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: primaryCategory.name,
              item: toCanonicalUrl(`/recipes/category/${primaryCategory.slug}`),
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: recipe.title,
              item: recipeUrl,
            },
          ]
        : [
            {
              '@type': 'ListItem',
              position: 3,
              name: recipe.title,
              item: recipeUrl,
            },
          ]),
    ],
  };

  const recipeSchema: Record<string, unknown> = {
    '@type': 'Recipe',
    url: recipeUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': recipeUrl,
    },
    name: recipe.title,
    description: recipe.summary,
    ...(recipeImageUrl ? {image: [recipeImageUrl]} : {}),
    author: {
      '@type': 'Person',
      name: OFFICIAL_AUTHOR.name,
      url: toCanonicalUrl(OFFICIAL_AUTHOR.aboutPath),
      ...(toAbsoluteImageUrl(OFFICIAL_AUTHOR.photoPath)
        ? {image: toAbsoluteImageUrl(OFFICIAL_AUTHOR.photoPath)}
        : {}),
    },
    datePublished: recipe.publishedAt,
    dateModified: recipe.publishedAt,
    prepTime: `PT${recipe.prepMinutes}M`,
    cookTime: `PT${recipe.cookMinutes}M`,
    totalTime: `PT${totalMinutes}M`,
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: primaryCategory?.name ?? 'Main Course',
    recipeCuisine: recipe.cuisine,
    ...(recipe.keywords && recipe.keywords.length > 0
      ? {keywords: recipe.keywords.join(', ')}
      : {}),
    recipeIngredient: recipe.ingredients.map(
      (i) => `${formatScaledAmount(i.amount)} ${i.unit} ${i.item}${i.note ? ` (${i.note})` : ''}`,
    ),
    recipeInstructions: recipe.instructions.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: deriveStepHeading(step, index),
      text: step,
      url: `${recipeUrl}#step-${index + 1}`,
    })),
    nutrition: {
      '@type': 'NutritionInformation',
      calories: `${recipe.nutrition.calories} calories`,
      proteinContent: `${recipe.nutrition.proteinG} g`,
      carbohydrateContent: `${recipe.nutrition.carbsG} g`,
      fatContent: `${recipe.nutrition.fatG} g`,
      fiberContent: `${recipe.nutrition.fibreG} g`,
    },
  };

  const fullSchemas: Record<string, unknown>[] = [
    breadcrumbSchema,
    recipeSchema,
    ...(recipe.faqs.length > 0
      ? [
          {
            '@type': 'FAQPage',
            mainEntity: recipe.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <article className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 print-full min-w-0">
      <SeoHead
        title={recipe.title}
        description={recipe.summary}
        canonicalPath={`/recipes/${recipe.slug}`}
        ogType="article"
        ogImage={recipeImageUrl ?? undefined}
        recipeId={recipe.slug}
        schema={fullSchemas}
      />

      <div className="no-print">
        <Breadcrumbs
          items={[
            {label: 'Recipes', to: '/recipes'},
            ...(primaryCategory
              ? [{label: primaryCategory.name, to: `/recipes/category/${primaryCategory.slug}`}]
              : []),
            {label: recipe.title},
          ]}
        />
      </div>

      {/* Header & Main Image */}
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-3">
          <span>{recipe.cuisine}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{recipe.difficulty}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{recipe.dietary.join(' / ')}</span>
          <span aria-hidden="true">&middot;</span>
          <span>
            By{' '}
            <Link to={OFFICIAL_AUTHOR.aboutPath} className="font-medium hover:text-[#EC278F] transition-colors">
              {recipe.author}
            </Link>
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] leading-tight mb-4 text-balance">
          {recipe.title}
        </h1>

        <p className="text-base sm:text-lg text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed max-w-3xl mb-6">
          {recipe.intro}
        </p>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-8 no-print">
          <button
            type="button"
            onClick={() => toggleFavourite(recipe.slug)}
            className={`px-4 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              fav
                ? 'bg-[#EC278F] border-[#EC278F] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#31123B] border-[#76127F]/25 dark:border-[#5E286D]/25 text-[#241426] dark:text-[#FDF4FA]'
            }`}
          >
            <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
            {fav ? 'Saved to Favourites' : 'Save Recipe'}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/25 dark:border-[#5E286D]/25 text-xs font-semibold text-[#241426] dark:text-[#FDF4FA] inline-flex items-center gap-2 hover:bg-[#F9DDF2]/40 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Recipe
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/25 dark:border-[#5E286D]/25 text-xs font-semibold text-[#241426] dark:text-[#FDF4FA] inline-flex items-center gap-2 hover:bg-[#F9DDF2]/40 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            {shareFeedback || 'Share Recipe'}
          </button>
        </div>

        {/* Hero Photo + Quick Metadata Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 min-w-0 rounded-2xl overflow-hidden border border-[#76127F]/15 dark:border-[#5E286D]/15">
            <FoodImage
              src={recipe.image}
              alt={recipe.imageAlt}
              aspectClass="aspect-[16/10] lg:h-full"
              priority
            />
          </div>

          <div className="lg:col-span-4 min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-4">
                Kitchen Overview
              </h2>
              <dl className="space-y-3 text-sm border-t border-[#76127F]/12 dark:border-[#5E286D]/15 pt-4">
                <div className="flex justify-between">
                  <dt className="text-[#795D7B] dark:text-[#D9BEDF] inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" aria-hidden="true" /> Prep Time
                  </dt>
                  <dd className="font-mono-tabular font-medium">{recipe.prepMinutes} mins</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#795D7B] dark:text-[#D9BEDF]">Cook Time</dt>
                  <dd className="font-mono-tabular font-medium">{recipe.cookMinutes} mins</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#795D7B] dark:text-[#D9BEDF]">Total Time</dt>
                  <dd className="font-mono-tabular font-semibold">{totalMinutes} mins</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#795D7B] dark:text-[#D9BEDF] inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4" aria-hidden="true" /> Base Servings
                  </dt>
                  <dd className="font-mono-tabular font-medium">{recipe.servings}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#795D7B] dark:text-[#D9BEDF]">Estimated Energy</dt>
                  <dd className="font-mono-tabular font-medium">~{recipe.nutrition.calories} kcal / serving</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#76127F]/12 dark:border-[#5E286D]/15 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
              Preparation times and nutrition estimates vary based on ingredient brands, stove output, and portion sizes.
            </div>
          </div>
        </div>
      </header>

      {/* Ingredients (Interactive Scaler + Checklist) & Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
        {/* Left: Ingredients */}
        <section className="lg:col-span-5 min-w-0">
          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#76127F]/12 dark:border-[#5E286D]/15">
              <h2 className="font-display text-2xl font-semibold text-[#241426] dark:text-[#FDF4FA]">
                Ingredients
              </h2>

              {/* Dynamic Serving Adjuster */}
              <div className="flex items-center gap-2 no-print">
                <span className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">Servings:</span>
                <div className="inline-flex items-center rounded-xl border border-[#76127F]/25 dark:border-[#5E286D]/25 bg-[#FDF6FE] dark:bg-[#190920]">
                  <button
                    type="button"
                    aria-label="Decrease servings"
                    onClick={() => setTargetServings(Math.max(1, activeServings - 1))}
                    className="p-2 text-[#241426] dark:text-[#FDF4FA] hover:text-[#EC278F] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2.5 text-sm font-mono-tabular font-semibold">
                    {activeServings}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase servings"
                    onClick={() => setTargetServings(Math.min(24, activeServings + 1))}
                    className="p-2 text-[#241426] dark:text-[#FDF4FA] hover:text-[#EC278F] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {activeServings !== recipe.servings && (
              <p className="text-xs text-[#795D7B] dark:text-[#EC278F] mb-4 font-medium">
                Scaled from {recipe.servings} to {activeServings} servings ({scaleFactor.toFixed(2)}&times;)
              </p>
            )}

            <ul className="space-y-3">
              {recipe.ingredients.map((ing, idx) => {
                const checked = !!checkedIngredients[idx];
                const scaledQty = formatScaledAmount(ing.amount * scaleFactor);
                return (
                  <li key={`${ing.item}-${idx}`}>
                    <label className="flex items-start gap-3 cursor-pointer select-none group">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleCheck(idx)}
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#76127F] dark:bg-[#EC278F] border-[#76127F] dark:border-[#EC278F] text-white dark:text-white'
                            : 'border-[#76127F]/35 dark:border-[#5E286D]/40 bg-[#FDF6FE] dark:bg-[#190920]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </button>
                      <span
                        className={`text-sm leading-relaxed transition-opacity ${
                          checked ? 'line-through opacity-55' : ''
                        }`}
                      >
                        <strong className="font-mono-tabular font-semibold text-[#241426] dark:text-[#FDF4FA]">
                          {scaledQty} {ing.unit}
                        </strong>{' '}
                        <span>{ing.item}</span>
                        {ing.note && (
                          <span className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                            {' '}
                            ({ing.note})
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Estimated Nutrition Breakdown */}
          <div className="mt-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5 sm:p-6">
            <h3 className="font-display text-lg font-semibold text-[#241426] dark:text-[#FDF4FA] mb-1">
              Estimated Nutrition (Per Serving)
            </h3>
            <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-4">
              Approximate culinary values—not laboratory-verified or medical measurements.
            </p>
            <div className="grid grid-cols-2 min-[400px]:grid-cols-3 sm:grid-cols-5 gap-2 text-center">
              {[
                {label: 'Calories', val: `${recipe.nutrition.calories}`, unit: 'kcal'},
                {label: 'Protein', val: `${recipe.nutrition.proteinG}`, unit: 'g'},
                {label: 'Carbs', val: `${recipe.nutrition.carbsG}`, unit: 'g'},
                {label: 'Fat', val: `${recipe.nutrition.fatG}`, unit: 'g'},
                {label: 'Fibre', val: `${recipe.nutrition.fibreG}`, unit: 'g'},
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-[#FDF6FE] dark:bg-[#190920] p-2.5 border border-[#76127F]/10 dark:border-[#5E286D]/15"
                >
                  <p className="text-sm font-mono-tabular font-semibold text-[#241426] dark:text-[#FDF4FA]">
                    {m.val}
                    <span className="text-[10px] font-normal ml-0.5">{m.unit}</span>
                  </p>
                  <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Step-by-Step Instructions & Culinary Notes */}
        <section className="lg:col-span-7 min-w-0 space-y-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-5">
              Step-by-Step Instructions
            </h2>
            <ol className="space-y-5">
              {recipe.instructions.map((step, idx) => (
                <li
                  key={idx}
                  id={`step-${idx + 1}`}
                  className="flex gap-4 pb-5 border-b border-[#76127F]/10 dark:border-[#5E286D]/15 last:border-b-0"
                >
                  <span className="w-8 h-8 rounded-full bg-[#F9DDF2] dark:bg-[#31123B] text-[#241426] dark:text-[#EC278F] font-mono-tabular text-sm font-semibold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-base text-[#241426] dark:text-[#FDF4FA] leading-relaxed pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5">
              <h3 className="font-display text-lg font-semibold mb-3">Cooking Tips</h3>
              <ul className="space-y-2 text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed list-disc pl-4">
                {recipe.cookingTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5">
              <h3 className="font-display text-lg font-semibold mb-3">Substitutions</h3>
              <ul className="space-y-2 text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed list-disc pl-4">
                {recipe.substitutions.map((sub, i) => (
                  <li key={i}>{sub}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5">
              <h3 className="font-display text-lg font-semibold mb-2">Storage Instructions</h3>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                {recipe.storage}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5">
              <h3 className="font-display text-lg font-semibold mb-2">Serving Suggestions</h3>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                {recipe.servingSuggestions}
              </p>
            </div>
          </div>

          {recipe.faqs.length > 0 && (
            <div className="rounded-2xl bg-[#F9DDF2]/35 dark:bg-[#260E2E] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-6">
              <h3 className="font-display text-xl font-semibold mb-4">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {recipe.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h4 className="text-sm font-semibold text-[#241426] dark:text-[#FDF4FA] mb-1">
                      {faq.question}
                    </h4>
                    <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Rate This Recipe & Reader Reviews */}
      <RecipeRatingSection
        recipeId={recipe.slug}
        recipeTitle={recipe.title}
        className="mb-10"
      />

      {/* Official Author Profile Card */}
      <AuthorProfileCard className="mb-12" />

      {/* Related Recipes */}
      {relatedRecipes.length > 0 && (
        <section className="pt-10 border-t border-[#76127F]/12 dark:border-[#5E286D]/15 no-print">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-6">
            More Recipes You May Enjoy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedRecipes.map((rel) => (
              <RecipeCard key={rel.slug} recipe={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
