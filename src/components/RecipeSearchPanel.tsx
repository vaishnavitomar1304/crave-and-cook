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
}

export function RecipeSearchPanel({category}: RecipeSearchPanelProps) {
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
  const [visibleCount, setVisibleCount] = useState(9);

  // Reset search state cleanly whenever switching categories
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
    setVisibleCount(9);
  }, [category.slug]);

  // Debounce input for fast, smooth typing experience
  useEffect(() => {
    if (rawQuery === debouncedQuery) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawQuery);
      setIsSearching(false);
      setVisibleCount(9);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [rawQuery, debouncedQuery]);

  // Close suggestions dropdown on outside click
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
    return getRelatedRecipeSuggestions(
      scope === 'category' ? category.slug : null,
      [],
      3,
    );
  }, [results.length, scope, category.slug]);

  const hasActiveFilters =
    Boolean(quickFilterId) ||
    prepTime !== 'all' ||
    dietary !== 'all' ||
    difficulty !== 'all' ||
    sortBy !== 'relevance';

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
    setQuickFilterId(null);
    setPrepTime('all');
    setDietary('all');
    setDifficulty('all');
    setSortBy('relevance');
    setDropdownOpen(false);
    setHighlightedIdx(-1);
    setVisibleCount(9);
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
      {/* Premium Search Card Container */}
      <div
        ref={containerRef}
        className="w-full min-w-0 rounded-2xl sm:rounded-3xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/20 p-4 sm:p-6 mb-8 shadow-sm"
      >
        {/* Scope Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div
            role="tablist"
            aria-label="Search scope"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/12 dark:border-[#A9B99A]/15"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'category'}
              onClick={() => {
                setScope('category');
                setHighlightedIdx(-1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                scope === 'category'
                  ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]'
                  : 'text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#FFF7EB]'
              }`}
            >
              In {category.name}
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
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                scope === 'global'
                  ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]'
                  : 'text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#FFF7EB]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              All Recipes
            </button>
          </div>

          <span className="text-xs font-mono-tabular text-[#79543D] dark:text-[#C8C5B9]">
            {isSearching
              ? 'Searching...'
              : `${results.length} ${results.length === 1 ? 'recipe' : 'recipes'} found`}
          </span>
        </div>

        {/* Main Search Bar + Suggestions */}
        <div className="relative w-full min-w-0">
          <form onSubmit={handleSubmit} className="flex items-stretch gap-2 min-w-0">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#79543D] dark:text-[#C8C5B9] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 pointer-events-none"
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
                placeholder="Search dishes, recipes or ingredients..."
                aria-label={`Search ${scope === 'category' ? category.name : 'all recipes'}`}
                aria-expanded={dropdownOpen && suggestions.length > 0}
                aria-autocomplete="list"
                className="w-full min-w-0 pl-10 sm:pl-11 pr-10 py-3 sm:py-3.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-sm text-[#354B3C] dark:text-[#FFF7EB] placeholder:text-[#79543D]/70 dark:placeholder:text-[#C8C5B9]/65 focus:outline-none focus:ring-2 focus:ring-[#F4A261] focus:border-[#F4A261] transition-all"
              />
              {rawQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#79543D] dark:text-[#C8C5B9] hover:bg-[#F9DFCC]/60 dark:hover:bg-[#242E27] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="px-4 sm:px-5 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Dynamic Recipe Suggestions Dropdown */}
          {dropdownOpen && rawQuery.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Recipe suggestions"
              className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl bg-[#FFFFFF] dark:bg-[#1D251F] border border-[#79543D]/20 dark:border-[#A9B99A]/25 shadow-xl overflow-hidden max-h-[340px] overflow-y-auto"
            >
              {suggestions.length > 0 ? (
                <div className="p-1.5">
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-medium text-[#79543D] dark:text-[#C8C5B9]">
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
                      className={`flex items-center gap-3 px-2.5 py-2 rounded-xl transition-colors ${
                        idx === highlightedIdx
                          ? 'bg-[#F9DFCC]/60 dark:bg-[#242E27]'
                          : 'hover:bg-[#FFF8EF] dark:hover:bg-[#242E27]'
                      }`}
                    >
                      <img
                        src={sug.image}
                        alt={sug.imageAlt}
                        className="w-11 h-11 rounded-lg object-cover shrink-0 bg-[#F9DFCC]/40"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#354B3C] dark:text-[#FFF7EB] truncate">
                          {sug.title}
                        </p>
                        <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] truncate flex items-center gap-1.5">
                          <span>{sug.cuisine}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-0.5 font-mono-tabular">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {sug.prepMinutes + sug.cookMinutes}m
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{sug.difficulty}</span>
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#79543D] dark:text-[#F4A261] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center">
                  <p className="text-sm font-medium text-[#354B3C] dark:text-[#FFF7EB] mb-1">
                    No matching dishes in {scope === 'category' ? category.name : 'all recipes'}.
                  </p>
                  {scope === 'category' && (
                    <button
                      type="button"
                      onClick={() => {
                        setScope('global');
                        setQuickFilterId(null);
                      }}
                      className="text-xs font-semibold text-[#79543D] dark:text-[#F4A261] underline cursor-pointer"
                    >
                      Search across all CRAVE &amp; COOK recipes instead
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Independent Category Quick Filters */}
        {scope === 'category' && quickFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <button
              type="button"
              onClick={() => setQuickFilterId(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                quickFilterId === null
                  ? 'bg-[#354B3C] text-[#FFF8EF] border-[#354B3C] dark:bg-[#F4A261] dark:text-[#151A17] dark:border-[#F4A261]'
                  : 'bg-[#FFF8EF] dark:bg-[#151A17] text-[#79543D] dark:text-[#C8C5B9] border-[#79543D]/20 dark:border-[#A9B99A]/20 hover:border-[#F4A261]'
              }`}
            >
              All {category.name.replace(/ Recipes$/i, '')}
            </button>
            {quickFilters.map((filter) => {
              const active = quickFilterId === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setQuickFilterId(active ? null : filter.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#354B3C] text-[#FFF8EF] border-[#354B3C] dark:bg-[#F4A261] dark:text-[#151A17] dark:border-[#F4A261]'
                      : 'bg-[#FFF8EF] dark:bg-[#151A17] text-[#79543D] dark:text-[#C8C5B9] border-[#79543D]/20 dark:border-[#A9B99A]/20 hover:border-[#F4A261]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Controls Bar: Mobile Toggle + Sort + Advanced Filters */}
        <div className="mt-4 pt-4 border-t border-[#79543D]/12 dark:border-[#A9B99A]/15 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className="md:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-semibold text-[#354B3C] dark:text-[#FFF7EB] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>

            <div className="hidden md:flex flex-wrap items-center gap-2.5">
              <select
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value as PrepTimeFilter)}
                aria-label="Filter by preparation time"
                className="px-3 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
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
                className="px-3 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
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
                className="px-3 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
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
                className="px-3 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
              >
                <option value="relevance">Sort: Best Match</option>
                <option value="newest">Sort: Newest</option>
                <option value="cookTime">Sort: Cooking Time</option>
                <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
              </select>

              {(hasActiveFilters || rawQuery) && (
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Reset search and filters"
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#79543D] dark:text-[#F4A261] hover:bg-[#F9DFCC]/40 dark:hover:bg-[#151A17] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Expanded Filter Selects */}
          {showFilters && (
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 md:hidden pt-1">
              <select
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value as PrepTimeFilter)}
                aria-label="Filter by preparation time (mobile)"
                className="w-full min-w-0 px-3 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB]"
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
                className="w-full min-w-0 px-3 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB]"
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
                className="w-full min-w-0 px-3 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB]"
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

      {/* Results Grid or Empty State */}
      {isSearching ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden animate-pulse"
            >
              <div className="aspect-[16/10] bg-[#F9DFCC]/45 dark:bg-[#1D251F]" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-28 rounded bg-[#F9DFCC]/50 dark:bg-[#1D251F]" />
                <div className="h-5 w-3/4 rounded bg-[#F9DFCC]/60 dark:bg-[#1D251F]" />
                <div className="h-3 w-full rounded bg-[#F9DFCC]/40 dark:bg-[#1D251F]" />
              </div>
            </div>
          ))}
        </div>
      ) : visibleResults.length === 0 ? (
        <div className="space-y-8">
          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/20 p-8 sm:p-12 text-center">
            <Search
              className="w-8 h-8 text-[#F4A261] mx-auto mb-3 opacity-85"
              aria-hidden="true"
            />
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2">
              No recipes found.
            </h2>
            <p className="text-sm sm:text-base text-[#79543D] dark:text-[#C8C5B9] max-w-md mx-auto mb-6">
              Try another dish name, ingredient or keyword.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="px-5 py-2.5 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold cursor-pointer hover:opacity-92 transition-opacity"
              >
                Clear Search
              </button>
              <Link
                to="/recipes"
                className="px-5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-[#354B3C] dark:text-[#FFF7EB] text-xs font-semibold hover:border-[#F4A261] transition-colors"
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
                  className="px-5 py-2.5 rounded-xl border border-[#F4A261]/60 text-[#79543D] dark:text-[#F4A261] text-xs font-semibold cursor-pointer hover:bg-[#F9DFCC]/30 dark:hover:bg-[#151A17]"
                >
                  Search All Categories
                </button>
              )}
            </div>
          </div>

          {relatedSuggestions.length > 0 && (
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-5">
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
                onClick={() => setVisibleCount((n) => n + 9)}
                className="px-6 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-sm font-semibold text-[#354B3C] dark:text-[#FFF7EB] hover:border-[#F4A261] transition-colors cursor-pointer"
              >
                Load More Recipes ({results.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
