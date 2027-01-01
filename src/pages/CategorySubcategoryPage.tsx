import {useEffect, useMemo, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {RotateCcw, Search, SlidersHorizontal, X} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CategoryIcon} from '../components/CategoryIcon';
import {CircularCategoryCard} from '../components/CircularCategoryCard';
import {RecipeCard} from '../components/RecipeCard';
import {CATEGORIES} from '../data/categories';
import {
  findCategorySubcategory,
  getSubcategoriesByParent,
  getSubcategoryRecipes,
} from '../data/categorySubcategories';
import {
  normalizeText,
  type DietaryFilter,
  type DifficultyFilter,
  type PrepTimeFilter,
  type RecipeSortOption,
} from '../utils/recipeSearch';
import {SITE_URL} from '../utils/siteConfig';

export function CategorySubcategoryPage() {
  const {parentSlug = '', subSlug = ''} = useParams();
  const navigate = useNavigate();

  const parentCategory = CATEGORIES.find((c) => c.slug === parentSlug);
  const subcategory = findCategorySubcategory(parentSlug, subSlug);

  const [query, setQuery] = useState('');
  const [prepTime, setPrepTime] = useState<PrepTimeFilter>('all');
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [sortBy, setSortBy] = useState<RecipeSortOption>('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    setQuery('');
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setSortBy('relevance');
    setShowFilters(false);
    setVisibleCount(9);
  }, [parentSlug, subSlug]);

  const baseRecipes = useMemo(
    () => (subcategory ? getSubcategoryRecipes(subcategory) : []),
    [subcategory],
  );

  const filteredRecipes = useMemo(() => {
    const normQ = normalizeText(query);
    const list = baseRecipes.filter((recipe) => {
      if (prepTime !== 'all') {
        if (prepTime === 'over30') {
          if (recipe.prepMinutes <= 30) return false;
        } else if (recipe.prepMinutes > Number(prepTime)) {
          return false;
        }
      }
      if (dietary !== 'all' && !recipe.dietary.includes(dietary)) {
        return false;
      }
      if (difficulty !== 'all' && recipe.difficulty !== difficulty) {
        return false;
      }
      if (!normQ) return true;
      const haystack = normalizeText(
        [
          recipe.title,
          recipe.summary,
          recipe.cuisine,
          ...(recipe.keywords ?? []),
          ...recipe.dietary,
          ...recipe.ingredients.map((i) => i.item),
        ].join(' '),
      );
      return normQ.split(' ').every((token) => haystack.includes(token));
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.publishedAt.localeCompare(a.publishedAt);
      if (sortBy === 'cookTime') {
        return a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes);
      }
      if (sortBy === 'alphabetical') return a.title.localeCompare(b.title);
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [baseRecipes, query, prepTime, dietary, difficulty, sortBy]);

  if (!parentCategory || !subcategory) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead
          title="Subcategory Not Found"
          description="The requested recipe subcategory could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Subcategory Not Found
        </h1>
        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
          Browse all {CATEGORIES.length} CRAVE &amp; COOK recipe categories to discover dishes by meal, cuisine, or dietary style.
        </p>
        <Link
          to="/categories"
          className="bg-cc-cta px-6 py-3 rounded-full text-white text-sm font-bold inline-block shadow-sm"
        >
          View All {CATEGORIES.length} Categories
        </Link>
      </div>
    );
  }

  const siblingSubcategories = getSubcategoriesByParent(parentCategory.slug).filter(
    (s) => s.slug !== subcategory.slug,
  );
  const hasFilters =
    Boolean(query.trim()) ||
    prepTime !== 'all' ||
    dietary !== 'all' ||
    difficulty !== 'all' ||
    sortBy !== 'relevance';

  const resetFilters = () => {
    setQuery('');
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setSortBy('relevance');
    setVisibleCount(9);
  };

  const visibleRecipes = filteredRecipes.slice(0, visibleCount);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-w-0">
      <SeoHead
        title={subcategory.seoTitle}
        description={subcategory.metaDescription}
        canonicalPath={`/recipes/category/${parentCategory.slug}/${subcategory.slug}`}
        ogImage={subcategory.image}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: subcategory.name,
            description: subcategory.metaDescription,
            url: `${SITE_URL}/recipes/category/${parentCategory.slug}/${subcategory.slug}`,
          },
          {
            '@context': 'https://schema.org',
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
                name: 'Categories',
                item: `${SITE_URL}/categories`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: parentCategory.name,
                item: `${SITE_URL}/recipes/category/${parentCategory.slug}`,
              },
              {
                '@type': 'ListItem',
                position: 4,
                name: subcategory.name,
                item: `${SITE_URL}/recipes/category/${parentCategory.slug}/${subcategory.slug}`,
              },
            ],
          },
        ]}
      />

      <Breadcrumbs
        items={[
          {label: 'Categories', to: '/categories'},
          {label: parentCategory.name, to: `/recipes/category/${parentCategory.slug}`},
          {label: subcategory.name},
        ]}
      />

      {/* Subcategory Banner with Circular Food Thumbnail */}
      <div className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden p-6 sm:p-10 mb-8 text-white">
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
          <div className="relative shrink-0">
            <div className="ring-cc-category rounded-full p-[4px] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)]">
              <div className="h-28 w-28 sm:h-36 sm:w-36 overflow-hidden rounded-full border-4 border-white bg-[#F9DDF2]">
                <img
                  src={subcategory.image}
                  alt={subcategory.name}
                  className={`h-full w-full rounded-full object-cover object-center ${
                    subcategory.trimBorder ? 'scale-[1.10]' : ''
                  }`}
                />
              </div>
            </div>
            <span
              aria-hidden="true"
              className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-md"
            >
              <CategoryIcon iconKey={subcategory.iconKey} className="h-4 w-4" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs tracking-[0.18em] uppercase text-[#F9DDF2] font-bold mb-2">
              {parentCategory.name} Subcategory &middot;{' '}
              <span className="font-mono-tabular">
                {baseRecipes.length} {baseRecipes.length === 1 ? 'recipe' : 'recipes'}
              </span>
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {subcategory.name}
            </h1>
            <p className="text-sm sm:text-base text-[#F9DDF2]/92 leading-relaxed max-w-2xl">
              {subcategory.intro}
            </p>
          </div>
        </div>
      </div>

      {/* Search, Filter & Sort Controls */}
      <div className="mb-8 rounded-[26px] border border-[#76127F]/14 bg-white/95 p-4 sm:p-5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${subcategory.name.toLowerCase()}...`}
              aria-label={`Search ${subcategory.name}`}
              className="w-full rounded-full border border-[#76127F]/20 bg-[#FDF6FE] py-3 pl-11 pr-10 text-sm text-[#241426] placeholder:text-[#795D7B] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/30 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA] dark:placeholder:text-[#D9BEDF]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#795D7B] hover:text-[#EC278F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as RecipeSortOption)}
              aria-label="Sort recipes"
              className="rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-xs font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="relevance">Sort: Best Match</option>
              <option value="newest">Sort: Newest</option>
              <option value="cookTime">Sort: Cooking Time</option>
              <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
            </select>

            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-bold transition-colors cursor-pointer ${
                showFilters || prepTime !== 'all' || dietary !== 'all' || difficulty !== 'all'
                  ? 'border-[#EC278F] bg-[#EC278F] text-white'
                  : 'border-[#76127F]/20 bg-[#FDF6FE] text-[#241426] hover:border-[#EC278F]/50 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filters
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 px-4 py-3 text-xs font-semibold text-[#76127F] hover:bg-[#F9DDF2]/40 dark:border-[#5E286D] dark:text-[#F9A8D4] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-[#76127F]/12 dark:border-[#5E286D] grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value as PrepTimeFilter)}
              aria-label="Filter by preparation time"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Prep Time: Any</option>
              <option value="10">Prep: 10 mins or less</option>
              <option value="20">Prep: 20 mins or less</option>
              <option value="30">Prep: 30 mins or less</option>
              <option value="over30">Prep: Over 30 mins</option>
            </select>

            <select
              value={dietary}
              onChange={(e) => setDietary(e.target.value as DietaryFilter)}
              aria-label="Filter by dietary preference"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Dietary: Any</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="High Protein">High Protein</option>
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyFilter)}
              aria-label="Filter by difficulty"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Difficulty: Any</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Refined">Refined</option>
            </select>
          </div>
        )}
      </div>

      {/* Matching Recipes Grid or Clean Empty State */}
      {filteredRecipes.length > 0 ? (
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
          {visibleCount < filteredRecipes.length && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + 9)}
                className="bg-cc-purple-btn px-7 py-3 rounded-full text-sm font-bold text-white shadow-cc-nav hover:brightness-110 transition-all cursor-pointer"
              >
                Load More Recipes ({filteredRecipes.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      ) : (
        <div className="mb-12 rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/14 dark:border-[#5E286D] shadow-cc-card p-8 sm:p-12 text-center">
          <Search className="w-9 h-9 text-[#EC278F] mx-auto mb-3 opacity-85" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
            {hasFilters ? 'No matching recipes found.' : 'New recipes coming soon.'}
          </h2>
          <p className="text-sm sm:text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-md mx-auto mb-6">
            {hasFilters
              ? 'Try clearing your search or adjusting the filters above.'
              : `We are actively testing new ${subcategory.name.toLowerCase()} for this collection. Explore all ${parentCategory.name.toLowerCase()} in the meantime.`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="bg-cc-cta px-6 py-2.5 rounded-full text-white text-xs font-bold cursor-pointer shadow-sm hover:brightness-105"
              >
                Clear Filters
              </button>
            )}
            <Link
              to={`/recipes/category/${parentCategory.slug}`}
              className="px-6 py-2.5 rounded-full bg-[#F5E8F7] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-[#4D075B] dark:text-[#FDF4FA] text-xs font-bold hover:border-[#EC278F] transition-colors"
            >
              Back to {parentCategory.name}
            </Link>
          </div>
        </div>
      )}

      {/* Sibling Subcategories under the same main category */}
      {siblingSubcategories.length > 0 && (
        <section className="pt-10 border-t border-[#76127F]/14 dark:border-[#5E286D]">
          <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-6">
            More {parentCategory.name} Subcategories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {siblingSubcategories.map((rel) => (
              <CircularCategoryCard
                key={rel.slug}
                category={rel}
                recipeCount={getSubcategoryRecipes(rel).length}
                onClick={() => navigate(`/recipes/category/${parentCategory.slug}/${rel.slug}`)}
                size="sm"
                showDescription
                className="h-full w-full"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
