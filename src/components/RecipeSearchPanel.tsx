import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Globe,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {CategoryItem} from '../data/categories';
import {RecipeCard} from './RecipeCard';
import {
  getCategoryQuickFilters,
  getRecipeSuggestions,
  getRelatedRecipeSuggestions,
  searchRecipes,
  type DietaryFilter,
  type DifficultyFilter,
  type PrepTimeFilter,
  type RecipeSortOption,
} from '../utils/recipeSearch';

interface RecipeSearchPanelProps {
  category: CategoryItem;
  subcategoryContent?: React.ReactNode;
}

export function RecipeSearchPanel({category, subcategoryContent}: RecipeSearchPanelProps) {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [scope, setScope] = useState<'category' | 'global'>('category');
  const [quickFilterId, setQuickFilterId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<RecipeSortOption>('relevance');
  const [prepTime, setPrepTime] = useState<PrepTimeFilter>('all');
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setRawQuery('');
    setDebouncedQuery('');
    setScope('category');
    setQuickFilterId(null);
    setSortBy('relevance');
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setDropdownOpen(false);
    setHighlightedIdx(-1);
    setVisibleCount(6);
  }, [category.slug]);

  useEffect(() => {
    if (rawQuery === debouncedQuery) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawQuery);
      setIsSearching(false);
      setVisibleCount(6);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [rawQuery, debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickFilters = useMemo(() => getCategoryQuickFilters(category.slug), [category.slug]);
  const activeCategoryScope = scope === 'category' ? category.slug : null;
  const shortCatLabel = category.name.replace(/ Recipes$/i, '');

  const suggestions = useMemo(() => {
    if (!rawQuery.trim()) return [];
    return getRecipeSuggestions(rawQuery, {
      categorySlug: activeCategoryScope,
      limit: 6,
    });
  }, [rawQuery, activeCategoryScope]);

  const results = useMemo(() => {
    return searchRecipes({
      query: debouncedQuery,
      categorySlug: activeCategoryScope,
      quickFilterId: scope === 'category' ? quickFilterId : null,
      prepTime,
      dietary,
      difficulty,
      sortBy,
    });
  }, [debouncedQuery, activeCategoryScope, scope, quickFilterId, prepTime, dietary, difficulty, sortBy]);

  const relatedSuggestions = useMemo(() => {
    if (results.length > 0) return [];
    // When a category itself has zero recipes, show only the clean empty state (no unrelated fallback cards)
    if (scope === 'category' && !debouncedQuery.trim() && !quickFilterId && prepTime === 'all' && dietary === 'all' && difficulty === 'all') {
      return [];
    }
    if (scope === 'category') {
      const inCategory = searchRecipes({
        query: '',
        categorySlug: category.slug,
        sortBy: 'newest',
      });
      return inCategory.slice(0, 3);
    }
    return getRelatedRecipeSuggestions(null, [], 3);
  }, [results.length, scope, category.slug, debouncedQuery, quickFilterId, prepTime, dietary, difficulty]);

  const hasSubcategories = Boolean(subcategoryContent);
  const hasActiveFilters =
    Boolean(quickFilterId) ||
    prepTime !== 'all' ||
    dietary !== 'all' ||
    difficulty !== 'all' ||
    sortBy !== 'relevance';
  const isSearchOrFilterActive =
    Boolean(debouncedQuery.trim()) ||
    isSearching ||
    scope === 'global' ||
    hasActiveFilters;
  const shouldShowRecipeResults = !hasSubcategories || isSearchOrFilterActive;

  const clearSearch = () => {
    setRawQuery('');
    setDebouncedQuery('');
    setDropdownOpen(false);
    setHighlightedIdx(-1);
    inputRef.current?.focus();
  };

  const resetAll = () => {
    setRawQuery('');
    setDebouncedQuery('');
    if (hasSubcategories) {
      setScope('category');
    }
    setQuickFilterId(null);
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setSortBy('relevance');
    setDropdownOpen(false);
    setHighlightedIdx(-1);
    setVisibleCount(6);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (highlightedIdx >= 0 && suggestions[highlightedIdx]) {
      setDropdownOpen(false);
      navigate(`/recipes/${suggestions[highlightedIdx].slug}`);
      return;
    }
    setDebouncedQuery(rawQuery);
    setIsSearching(false);
    setDropdownOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
      setHighlightedIdx(-1);
    }
  };

  const visibleResults = results.slice(0, visibleCount);
  const activeFilterCount =
    (prepTime !== 'all' ? 1 : 0) +
    (dietary !== 'all' ? 1 : 0) +
    (difficulty !== 'all' ? 1 : 0);

  return (
    <div className="w-full min-w-0 mb-12">
      <div
        ref={containerRef}
        className="w-full min-w-0 rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/14 dark:border-[#5E286D] shadow-cc-card p-4 sm:p-6 mb-8"
      >
        {/* Scope Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div
            role="tablist"
            aria-label="Search scope"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F5E8F7] dark:bg-[#260E2E] border border-[#76127F]/12 dark:border-[#5E286D]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'category'}
              onClick={() => {
                setScope('category');
                setHighlightedIdx(-1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                scope === 'category'
                  ? 'bg-cc-purple-btn text-white shadow-sm'
                  : 'text-[#795D7B] dark:text-[#D9BEDF] hover:text-[#4D075B] dark:hover:text-white'
              }`}
            >
              In {shortCatLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'global'}
              onClick={() => {
                setScope('global');
                setQuickFilterId(null);
                setHighlightedIdx(-1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                scope === 'global'
                  ? 'bg-cc-purple-btn text-white shadow-sm'
                  : 'text-[#795D7B] dark:text-[#D9BEDF] hover:text-[#4D075B] dark:hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              All Recipes
            </button>
          </div>

          <span className="text-xs font-mono-tabular font-semibold text-[#76127F] dark:text-[#F9A8D4]">
            {isSearching
              ? 'Searching...'
              : `${results.length} ${results.length === 1 ? 'recipe' : 'recipes'} found`}
          </span>
        </div>

        {/* Main Search Bar */}
        <div className="relative w-full min-w-0">
          <form onSubmit={handleSubmit} className="flex items-stretch gap-2.5 min-w-0">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#76127F] dark:text-[#F9A8D4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={rawQuery}
                onFocus={() => {
                  if (rawQuery.trim()) setDropdownOpen(true);
                }}
                onChange={(e) => {
                  const val = e.target.value;
                  setRawQuery(val);
                  setHighlightedIdx(-1);
                  setDropdownOpen(Boolean(val.trim()));
                }}
                onKeyDown={handleKeyDown}
                placeholder={
                  scope === 'category'
                    ? `Search ${shortCatLabel.toLowerCase()} recipes...`
                    : 'Search dishes, recipes or ingredients...'
                }
                aria-label={`Search ${scope === 'category' ? category.name : 'all recipes'}`}
                aria-expanded={dropdownOpen && suggestions.length > 0}
                aria-autocomplete="list"
                className="w-full min-w-0 pl-11 pr-10 py-3 sm:py-3.5 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-sm text-[#241426] dark:text-[#FDF4FA] placeholder:text-[#795D7B] dark:placeholder:text-[#D9BEDF]/70 focus:outline-none focus:ring-2 focus:ring-[#EC278F] focus:border-[#EC278F] transition-all"
              />
              {rawQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#795D7B] dark:text-[#D9BEDF] hover:bg-[#F9DDF2] dark:hover:bg-[#3D164A] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="bg-cc-cta px-5 sm:px-6 py-3 rounded-full text-white text-sm font-bold hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              Search
            </button>
          </form>

          {dropdownOpen && rawQuery.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Recipe suggestions"
              className="absolute left-0 right-0 top-full mt-2 z-30 rounded-[22px] bg-white dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] shadow-2xl overflow-hidden max-h-[340px] overflow-y-auto"
            >
              {suggestions.length > 0 ? (
                <div className="p-2">
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-bold text-[#795D7B] dark:text-[#D9BEDF]">
                    {scope === 'category'
                      ? `Suggestions in ${category.name}`
                      : 'Global Recipe Suggestions'}
                  </p>
                  {suggestions.map((sug, idx) => (
                    <Link
                      key={sug.slug}
                      to={`/recipes/${sug.slug}`}
                      role="option"
                      aria-selected={idx === highlightedIdx}
                      onClick={() => setDropdownOpen(false)}
                      className={`flex items-center gap-3 px-2.5 py-2 rounded-2xl transition-colors ${
                        idx === highlightedIdx
                          ? 'bg-[#F9DDF2] dark:bg-[#3D164A]'
                          : 'hover:bg-[#F5E8F7] dark:hover:bg-[#31123B]'
                      }`}
                    >
                      <img
                        src={sug.image}
                        alt={sug.imageAlt}
                        className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-[#F9DDF2] dark:border-[#5E286D]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#241426] dark:text-[#FDF4FA] truncate">
                          {sug.title}
                        </p>
                        <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] truncate flex items-center gap-1.5">
                          <span>{sug.cuisine}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-0.5 font-mono-tabular">
                            <Clock className="w-3 h-3 text-[#EC278F]" aria-hidden="true" />
                            {sug.prepMinutes + sug.cookMinutes}m
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{sug.difficulty}</span>
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#76127F] dark:text-[#F9A8D4] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-5 text-center">
                  <p className="text-sm font-bold text-[#241426] dark:text-[#FDF4FA] mb-1">
                    No matching dishes in {scope === 'category' ? category.name : 'all recipes'}.
                  </p>
                  {scope === 'category' && (
                    <button
                      type="button"
                      onClick={() => {
                        setScope('global');
                        setQuickFilterId(null);
                      }}
                      className="text-xs font-bold text-[#EC278F] underline cursor-pointer"
                    >
                      Search across all CRAVE &amp; COOK recipes instead
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Category Quick Filters */}
        {scope === 'category' && quickFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <button
              type="button"
              onClick={() => setQuickFilterId(null)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                quickFilterId === null
                  ? 'bg-[#EC278F] text-white border-[#EC278F] shadow-sm'
                  : 'bg-[#F5E8F7] dark:bg-[#260E2E] text-[#4D075B] dark:text-[#FDF4FA] border-[#76127F]/18 dark:border-[#5E286D] hover:border-[#EC278F]'
              }`}
            >
              All {shortCatLabel}
            </button>
            {quickFilters.map((filter) => {
              const active = quickFilterId === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setQuickFilterId(active ? null : filter.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#EC278F] text-white border-[#EC278F] shadow-sm'
                      : 'bg-[#F5E8F7] dark:bg-[#260E2E] text-[#4D075B] dark:text-[#FDF4FA] border-[#76127F]/18 dark:border-[#5E286D] hover:border-[#EC278F]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Controls Bar */}
        <div className="mt-4 pt-4 border-t border-[#76127F]/12 dark:border-[#5E286D] flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className="md:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F5E8F7] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-xs font-bold text-[#4D075B] dark:text-[#FDF4FA] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#EC278F]" aria-hidden="true" />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>

            <div className="hidden md:flex flex-wrap items-center gap-2.5">
              <select
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value as PrepTimeFilter)}
                aria-label="Filter by preparation time"
                className="px-3.5 py-2 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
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
                className="px-3.5 py-2 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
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
                className="px-3.5 py-2 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
              >
                <option value="all">Difficulty: Any</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Refined">Refined</option>
              </select>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as RecipeSortOption)}
                aria-label="Sort recipes"
                className="px-3.5 py-2 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
              >
                <option value="relevance">Sort: Best Match</option>
                <option value="newest">Sort: Newest</option>
                <option value="cookTime">Sort: Cooking Time</option>
                <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
              </select>

              {(hasActiveFilters || rawQuery || (hasSubcategories && scope === 'global')) && (
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Reset search and filters"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold text-[#EC278F] hover:bg-[#F9DDF2] dark:hover:bg-[#3D164A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 md:hidden pt-1">
              <select
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value as PrepTimeFilter)}
                aria-label="Filter by preparation time (mobile)"
                className="w-full min-w-0 px-3 py-2.5 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
              >
                <option value="all">Prep: Any</option>
                <option value="10">Prep: ≤ 10m</option>
                <option value="20">Prep: ≤ 20m</option>
                <option value="30">Prep: ≤ 30m</option>
                <option value="over30">Prep: &gt; 30m</option>
              </select>

              <select
                value={dietary}
                onChange={(e) => setDietary(e.target.value as DietaryFilter)}
                aria-label="Filter by dietary preference (mobile)"
                className="w-full min-w-0 px-3 py-2.5 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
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
                aria-label="Filter by difficulty (mobile)"
                className="w-full min-w-0 px-3 py-2.5 rounded-full bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
              >
                <option value="all">Difficulty: Any</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Refined">Refined</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Results Grid or Empty State (hidden in default subcategory-only view until user searches/filters/sorts) */}
      {shouldShowRecipeResults && (
        <div className={hasSubcategories ? 'mb-10' : ''}>
          {isSearching ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] overflow-hidden animate-pulse"
                >
                  <div className="aspect-[16/10] bg-[#F9DDF2]/60 dark:bg-[#260E2E]" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-28 rounded bg-[#F9DDF2] dark:bg-[#260E2E]" />
                    <div className="h-5 w-3/4 rounded bg-[#F9DDF2] dark:bg-[#260E2E]" />
                    <div className="h-3 w-full rounded bg-[#F9DDF2]/70 dark:bg-[#260E2E]" />
                  </div>
                </div>
              ))}
            </div>
          ) : visibleResults.length === 0 ? (
            <div className="space-y-8">
              <div className="rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/14 dark:border-[#5E286D] shadow-cc-card p-8 sm:p-12 text-center">
                <Search
                  className="w-9 h-9 text-[#EC278F] mx-auto mb-3 opacity-85"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-2">
                  No recipes found.
                </h2>
                <p className="text-sm sm:text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-md mx-auto mb-6">
                  Try another dish name, ingredient or keyword.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAll}
                    className="bg-cc-cta px-6 py-2.5 rounded-full text-white text-xs font-bold cursor-pointer shadow-sm hover:brightness-105"
                  >
                    Clear Search
                  </button>
                  <Link
                    to="/recipes"
                    className="px-6 py-2.5 rounded-full bg-[#F5E8F7] dark:bg-[#260E2E] border border-[#76127F]/20 dark:border-[#5E286D] text-[#4D075B] dark:text-[#FDF4FA] text-xs font-bold hover:border-[#EC278F] transition-colors"
                  >
                    Browse All Recipes
                  </Link>
                  {scope === 'category' && rawQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        setScope('global');
                        setQuickFilterId(null);
                      }}
                      className="px-6 py-2.5 rounded-full border border-[#EC278F]/60 text-[#EC278F] text-xs font-bold cursor-pointer hover:bg-[#F9DDF2]/50"
                    >
                      Search All Categories
                    </button>
                  )}
                </div>
              </div>

              {relatedSuggestions.length > 0 && (
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-5">
                    {scope === 'category'
                      ? `Popular in ${category.name}`
                      : 'You May Also Like'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {relatedSuggestions.map((recipe) => (
                      <RecipeCard key={recipe.slug} recipe={recipe} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleResults.map((recipe) => (
                  <RecipeCard key={recipe.slug} recipe={recipe} />
                ))}
              </div>

              {visibleCount < results.length && (
                <div className="text-center mt-10">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + 6)}
                    className="bg-cc-purple-btn px-7 py-3 rounded-full text-sm font-bold text-white shadow-cc-nav hover:brightness-110 transition-all cursor-pointer"
                  >
                    Load More Recipes ({results.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Circular Subcategory Cards immediately below Search & Filter panel */}
      {subcategoryContent}
    </div>
  );
}
