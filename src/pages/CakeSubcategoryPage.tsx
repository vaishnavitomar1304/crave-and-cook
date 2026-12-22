import React, {useMemo, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {RotateCcw, Search, SlidersHorizontal, X} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CategoryIcon} from '../components/CategoryIcon';
import {CircularCategoryCard} from '../components/CircularCategoryCard';
import {RecipeCard} from '../components/RecipeCard';
import {
  CAKE_SUBCATEGORIES,
  getCakeSubcategoryRecipes,
} from '../data/cakeSubcategories';
import type {DietaryFilter, DifficultyFilter, PrepTimeFilter} from '../utils/recipeSearch';

type SubRecipeSort = 'default' | 'name-asc' | 'fastest' | 'calories-asc';

export function CakeSubcategoryPage() {
  const {subSlug = ''} = useParams();
  const navigate = useNavigate();
  const subcategory = CAKE_SUBCATEGORIES.find((s) => s.slug === subSlug);

  const [query, setQuery] = useState('');
  const [prepTime, setPrepTime] = useState<PrepTimeFilter>('all');
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [sortBy, setSortBy] = useState<SubRecipeSort>('default');
  const [showFilters, setShowFilters] = useState(false);

  const baseRecipes = useMemo(
    () => (subcategory ? getCakeSubcategoryRecipes(subcategory) : []),
    [subcategory],
  );

  const filteredRecipes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = baseRecipes.filter((recipe) => {
      if (q) {
        const hit =
          recipe.title.toLowerCase().includes(q) ||
          recipe.summary.toLowerCase().includes(q) ||
          (recipe.keywords ?? []).some((k) => k.toLowerCase().includes(q)) ||
          recipe.ingredients.some((i) => i.item.toLowerCase().includes(q));
        if (!hit) return false;
      }
      if (prepTime !== 'all') {
        const total = recipe.prepMinutes + recipe.cookMinutes;
        if (prepTime === '10' && total > 10) return false;
        if (prepTime === '20' && total > 20) return false;
        if (prepTime === '30' && total > 30) return false;
        if (prepTime === 'over30' && total <= 30) return false;
      }
      if (dietary !== 'all') {
        const target = dietary.toLowerCase();
        if (!recipe.dietary.some((d) => d.toLowerCase() === target)) return false;
      }
      if (difficulty !== 'all' && recipe.difficulty !== difficulty) return false;
      return true;
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'fastest') {
      return [...list].sort(
        (a, b) => a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes),
      );
    }
    if (sortBy === 'calories-asc') {
      return [...list].sort((a, b) => a.nutrition.calories - b.nutrition.calories);
    }
    return list;
  }, [baseRecipes, query, prepTime, dietary, difficulty, sortBy]);

  if (!subcategory) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead
          title="Cake Subcategory Not Found"
          description="The requested cake subcategory could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Cake Subcategory Not Found
        </h1>
        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
          Browse all {CAKE_SUBCATEGORIES.length} CRAVE &amp; COOK cake subcategories to explore
          every style.
        </p>
        <Link
          to="/recipes/category/cakes-baking"
          className="bg-cc-cta px-6 py-3 rounded-full text-white text-sm font-bold inline-block shadow-sm"
        >
          View All {CAKE_SUBCATEGORIES.length} Cake Subcategories
        </Link>
      </div>
    );
  }

  const related = CAKE_SUBCATEGORIES.filter((s) => subcategory.relatedSlugs.includes(s.slug));
  const hasFilters =
    Boolean(query.trim()) ||
    prepTime !== 'all' ||
    dietary !== 'all' ||
    difficulty !== 'all' ||
    sortBy !== 'default';

  const resetFilters = () => {
    setQuery('');
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setSortBy('default');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-w-0">
      <SeoHead
        title={subcategory.seoTitle}
        description={subcategory.metaDescription}
        canonicalPath={`/recipes/category/cakes-baking/${subcategory.slug}`}
      />

      <Breadcrumbs
        items={[
          {label: 'Categories', to: '/categories'},
          {label: 'Cake Recipes', to: '/recipes/category/cakes-baking'},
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
              Cake Recipes Subcategory &middot;{' '}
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

      {/* Search, Filter & Sort Controls for Subcategory Recipes */}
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
              onChange={(e) => setSortBy(e.target.value as SubRecipeSort)}
              aria-label="Sort recipes"
              className="rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-xs font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="default">Sort: Featured</option>
              <option value="name-asc">Sort: Name A–Z</option>
              <option value="fastest">Sort: Fastest Total Time</option>
              <option value="calories-asc">Sort: Lowest Calories</option>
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
              aria-label="Filter by total time"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Total Time: Any</option>
              <option value="10">10 mins or less</option>
              <option value="20">20 mins or less</option>
              <option value="30">30 mins or less</option>
              <option value="over30">Over 30 mins</option>
            </select>

            <select
              value={dietary}
              onChange={(e) => setDietary(e.target.value as DietaryFilter)}
              aria-label="Filter by dietary style"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-2.5 text-xs font-semibold text-[#241426] dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="all">Dietary: Any</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Gluten-Free">Gluten-Free</option>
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
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        )}
      </div>

      {/* Subcategory Recipes Grid */}
      <section className="mb-12">
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        ) : baseRecipes.length === 0 ? (
          <div className="rounded-[26px] border border-[#76127F]/14 bg-white/95 p-8 sm:p-10 text-center shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
            <h2 className="font-display text-2xl font-bold text-[#241426] dark:text-[#FDF4FA] mb-2">
              More {subcategory.name} Coming Soon
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] max-w-xl mx-auto mb-6 leading-relaxed">
              We have not published dedicated recipes in {subcategory.name} yet. Explore our other
              cake subcategories or browse all CRAVE &amp; COOK baking recipes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/recipes/category/cakes-baking"
                className="bg-cc-cta rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm"
              >
                All {CAKE_SUBCATEGORIES.length} Cake Subcategories
              </Link>
              <Link
                to="/recipes"
                className="rounded-full border border-[#76127F]/25 px-6 py-2.5 text-sm font-bold text-[#76127F] hover:bg-[#F9DDF2]/40 dark:border-[#5E286D] dark:text-[#F9A8D4]"
              >
                Browse All Recipes
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-[26px] border border-[#76127F]/14 bg-white/95 p-8 sm:p-10 text-center shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
            <h2 className="font-display text-xl font-bold text-[#241426] dark:text-[#FDF4FA] mb-2">
              No recipes match your filters
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
              Clear your search or filters to view all {baseRecipes.length} {subcategory.name}.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-cc-cta rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Related Cake Subcategories */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#76127F]/14 dark:border-[#5E286D]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              More Cake Subcategories
            </h2>
            <Link
              to="/recipes/category/cakes-baking"
              className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
            >
              View All {CAKE_SUBCATEGORIES.length} &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {related.map((rel) => (
              <CircularCategoryCard
                key={rel.slug}
                category={rel}
                recipeCount={rel.recipeSlugs.length}
                onClick={() => navigate(`/recipes/category/cakes-baking/${rel.slug}`)}
                size="sm"
                className="h-full w-full"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
