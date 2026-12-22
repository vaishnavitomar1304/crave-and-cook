import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {ArrowRight, RotateCcw, Search, SlidersHorizontal, X} from 'lucide-react';
import {CircularCategoryCard} from './CircularCategoryCard';
import {
  CAKE_SUBCATEGORIES,
  CAKE_SUBCATEGORY_GROUPS,
  type CakeSubcategory,
  type CakeSubcategoryGroup,
} from '../data/cakeSubcategories';
import {RECIPES} from '../data/recipes';

type SubcategorySortOption = 'order' | 'name-asc' | 'name-desc' | 'most-recipes';

export function CakeSubcategoryBrowser() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<CakeSubcategoryGroup>('all');
  const [sortBy, setSortBy] = useState<SubcategorySortOption>('order');
  const [onlyWithRecipes, setOnlyWithRecipes] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingRecipes = useMemo(() => {
    if (!normalizedQuery) return [];
    return RECIPES.filter(
      (r) =>
        r.categories.includes('cakes-baking') &&
        (r.title.toLowerCase().includes(normalizedQuery) ||
          r.summary.toLowerCase().includes(normalizedQuery) ||
          (r.keywords ?? []).some((k) => k.toLowerCase().includes(normalizedQuery))),
    ).slice(0, 5);
  }, [normalizedQuery]);

  const filteredSubcategories = useMemo<CakeSubcategory[]>(() => {
    const base = CAKE_SUBCATEGORIES.filter((sub) => {
      if (group !== 'all' && sub.group !== group) return false;
      if (onlyWithRecipes && sub.recipeSlugs.length === 0) return false;
      if (!normalizedQuery) return true;
      const inName = sub.name.toLowerCase().includes(normalizedQuery);
      const inDesc = sub.shortDesc.toLowerCase().includes(normalizedQuery);
      const inMatchedRecipe = sub.recipeSlugs.some((slug) => {
        const recipe = RECIPES.find((r) => r.slug === slug);
        return (
          recipe &&
          (recipe.title.toLowerCase().includes(normalizedQuery) ||
            (recipe.keywords ?? []).some((k) => k.toLowerCase().includes(normalizedQuery)))
        );
      });
      return inName || inDesc || inMatchedRecipe;
    });

    if (sortBy === 'name-asc') {
      return [...base].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...base].sort((a, b) => b.name.localeCompare(a.name));
    }
    if (sortBy === 'most-recipes') {
      return [...base].sort((a, b) => b.recipeSlugs.length - a.recipeSlugs.length);
    }
    return base;
  }, [group, onlyWithRecipes, normalizedQuery, sortBy]);

  const hasActiveFilters =
    group !== 'all' || onlyWithRecipes || sortBy !== 'order' || Boolean(normalizedQuery);

  const resetAll = () => {
    setQuery('');
    setGroup('all');
    setSortBy('order');
    setOnlyWithRecipes(false);
    setDropdownOpen(false);
  };

  return (
    <section className="mb-12">
      {/* Search, Filter & Sort Toolbar (matches existing RecipeSearchPanel styling) */}
      <div
        ref={containerRef}
        className="mb-8 rounded-[26px] border border-[#76127F]/14 bg-white/95 p-4 sm:p-5 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]"
      >
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#76127F] dark:text-[#F9A8D4]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search cake subcategories or cake recipes..."
              aria-label="Search cake subcategories or cake recipes"
              className="w-full rounded-full border border-[#76127F]/20 bg-[#FDF6FE] py-3 pl-11 pr-10 text-sm text-[#241426] placeholder:text-[#795D7B] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/30 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA] dark:placeholder:text-[#D9BEDF]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDropdownOpen(false);
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#795D7B] hover:text-[#EC278F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Instant suggestions dropdown for matching subcategories & cake recipes */}
            {dropdownOpen && normalizedQuery && (matchingRecipes.length > 0 || filteredSubcategories.length > 0) && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl border border-[#76127F]/18 bg-white p-2 shadow-[0_20px_48px_-14px_rgba(48,9,58,0.28)] dark:border-[#5E286D] dark:bg-[#2A0E35]">
                {filteredSubcategories.slice(0, 4).map((sub) => (
                  <Link
                    key={sub.slug}
                    to={`/recipes/category/cakes-baking/${sub.slug}`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-[#F9DDF2]/50 dark:hover:bg-[#3D164A]"
                  >
                    <img
                      src={sub.image}
                      alt={sub.name}
                      className={`h-9 w-9 rounded-full object-cover object-center shrink-0 border-2 border-white ${
                        sub.trimBorder ? 'scale-[1.10]' : ''
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#241426] dark:text-[#FDF4FA]">
                        {sub.name}
                      </p>
                      <p className="text-[11px] font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                        Cake Subcategory &middot; {sub.recipeSlugs.length}{' '}
                        {sub.recipeSlugs.length === 1 ? 'Recipe' : 'Recipes'}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#795D7B]" />
                  </Link>
                ))}
                {matchingRecipes.length > 0 && (
                  <div className="mt-1 border-t border-[#76127F]/10 pt-1 dark:border-[#5E286D]">
                    <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
                      Matching Cake Recipes
                    </p>
                    {matchingRecipes.map((recipe) => (
                      <Link
                        key={recipe.slug}
                        to={`/recipes/${recipe.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[#F9DDF2]/50 dark:hover:bg-[#3D164A]"
                      >
                        <img
                          src={recipe.image}
                          alt={recipe.title}
                          className="h-9 w-9 rounded-xl object-cover object-center shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#241426] dark:text-[#FDF4FA]">
                            {recipe.title}
                          </p>
                          <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
                            {recipe.prepMinutes + recipe.cookMinutes} mins &middot; {recipe.difficulty}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#795D7B]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SubcategorySortOption)}
              aria-label="Sort cake subcategories"
              className="rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-xs font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/30 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
            >
              <option value="order">Sort: Featured Order</option>
              <option value="name-asc">Sort: Name A–Z</option>
              <option value="name-desc">Sort: Name Z–A</option>
              <option value="most-recipes">Sort: Most Recipes</option>
            </select>

            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-bold transition-colors cursor-pointer ${
                showFilters || group !== 'all' || onlyWithRecipes
                  ? 'border-[#EC278F] bg-[#EC278F] text-white'
                  : 'border-[#76127F]/20 bg-[#FDF6FE] text-[#241426] hover:border-[#EC278F]/50 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filters
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 px-4 py-3 text-xs font-semibold text-[#76127F] hover:bg-[#F9DDF2]/40 dark:border-[#5E286D] dark:text-[#F9A8D4] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-[#76127F]/12 dark:border-[#5E286D] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {CAKE_SUBCATEGORY_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGroup(g.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    group === g.id
                      ? 'bg-[#76127F] text-white dark:bg-[#EC278F]'
                      : 'border border-[#76127F]/20 bg-[#FDF6FE] text-[#241426] hover:border-[#EC278F]/45 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#241426] dark:text-[#FDF4FA] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyWithRecipes}
                onChange={(e) => setOnlyWithRecipes(e.target.checked)}
                className="h-4 w-4 rounded accent-[#EC278F]"
              />
              Only show subcategories with recipes
            </label>
          </div>
        )}
      </div>

      {/* Section Heading */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#76127F] dark:text-[#F9A8D4] mb-1">
            Explore Cake Styles
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Cake Recipe Subcategories
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
          Showing <span className="font-mono-tabular">{filteredSubcategories.length}</span> of{' '}
          <span className="font-mono-tabular">{CAKE_SUBCATEGORIES.length}</span> subcategories
        </p>
      </div>

      {/* Circular-Image Subcategory Grid (exact CRAVE & COOK circular category design) */}
      {filteredSubcategories.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {filteredSubcategories.map((sub) => (
            <CircularCategoryCard
              key={sub.slug}
              category={sub}
              recipeCount={sub.recipeSlugs.length}
              onClick={() => navigate(`/recipes/category/cakes-baking/${sub.slug}`)}
              size="md"
              className="h-full w-full"
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[26px] border border-[#76127F]/14 bg-white/95 p-8 sm:p-10 text-center shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
          <h3 className="font-display text-xl font-bold text-[#241426] dark:text-[#FDF4FA] mb-2">
            No matching cake subcategories
          </h3>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Try clearing your search or switching the filter to browse all {CAKE_SUBCATEGORIES.length}{' '}
            cake subcategories.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="bg-cc-cta rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm cursor-pointer"
          >
            Show All {CAKE_SUBCATEGORIES.length} Subcategories
          </button>
        </div>
      )}
    </section>
  );
}
