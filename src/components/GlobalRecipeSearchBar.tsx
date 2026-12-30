import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {ArrowRight, Clock, History, Search, SlidersHorizontal, TrendingUp, X} from 'lucide-react';
import {CATEGORIES} from '../data/categories';
import {CATEGORY_SUBCATEGORIES} from '../data/categorySubcategories';
import {getRecipeSuggestions, normalizeText} from '../utils/recipeSearch';

const RECENT_STORAGE_KEY = 'crave-and-cook-recent-searches';
const POPULAR_SEARCHES = [
  'Chocolate Cake',
  'Cupcakes',
  'Poha',
  'Paneer Butter Masala',
  'Virgin Mojito',
  'Strawberry Cheesecake',
  'Garlic Bread',
  'Mango Smoothie',
];

function readRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5).map(String) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string) {
  const cleaned = term.trim();
  if (!cleaned) return;
  try {
    const existing = readRecentSearches().filter(
      (item) => item.toLowerCase() !== cleaned.toLowerCase(),
    );
    localStorage.setItem(
      RECENT_STORAGE_KEY,
      JSON.stringify([cleaned, ...existing].slice(0, 5)),
    );
  } catch {
    // ignore storage quota errors
  }
}

export function GlobalRecipeSearchBar({className = ''}: {className?: string}) {
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    setRecent(readRecentSearches());
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setFiltersOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const recipeSuggestions = useMemo(
    () => getRecipeSuggestions(query, {categorySlug: null, limit: 6}),
    [query],
  );

  const categorySuggestions = useMemo(() => {
    const norm = normalizeText(query);
    if (!norm) return [];
    const mainMatches = CATEGORIES.filter((cat) =>
      normalizeText(`${cat.name} ${cat.slug.replace(/-/g, ' ')} ${cat.shortDesc}`).includes(norm),
    ).map((cat) => ({
      slug: cat.slug,
      name: cat.name,
      image: cat.image,
      trimBorder: cat.trimBorder,
      to: `/categories/${cat.slug}`,
      badge: 'Category',
    }));
    const subMatches = CATEGORY_SUBCATEGORIES.filter((sub) =>
      normalizeText(`${sub.name} ${sub.slug.replace(/-/g, ' ')} ${sub.shortDesc}`).includes(norm),
    ).map((sub) => ({
      slug: `${sub.parentSlug}-${sub.slug}`,
      name: sub.name,
      image: sub.image,
      trimBorder: sub.trimBorder,
      to: `/recipes/category/${sub.parentSlug}/${sub.slug}`,
      badge: 'Subcategory',
    }));
    return [...mainMatches, ...subMatches].slice(0, 4);
  }, [query]);

  const executeSearch = (value: string) => {
    const trimmed = value.trim();
    if (trimmed) {
      saveRecentSearch(trimmed);
      setRecent(readRecentSearches());
    }
    setOpen(false);
    setFiltersOpen(false);
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query);
  };

  const showSuggestionsPanel = open;
  const hasQuery = query.trim().length > 0;

  return (
    <div ref={wrapperRef} className={`relative w-full min-w-0 ${className}`}>
      <form onSubmit={handleSubmit} className="flex items-stretch gap-2.5 sm:gap-3 min-w-0">
        {/* Large Rounded White/Plum Search Field */}
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-5 h-5 text-[#76127F] dark:text-[#F9A8D4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => {
              setOpen(true);
              setFiltersOpen(false);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder="Search dishes, recipes or ingredients..."
            aria-label="Global recipe search"
            className="w-full min-w-0 pl-12 pr-11 py-3.5 sm:py-4 rounded-full bg-white dark:bg-[#31123B] border border-[#76127F]/14 dark:border-[#5E286D] shadow-cc-card text-sm sm:text-[15px] text-[#241426] dark:text-[#FDF4FA] placeholder:text-[#795D7B] dark:placeholder:text-[#D9BEDF]/70 focus:outline-none focus:ring-2 focus:ring-[#EC278F] focus:border-[#EC278F] transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#795D7B] dark:text-[#D9BEDF] hover:bg-[#F9DDF2] dark:hover:bg-[#3D164A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Separate Purple Sliders Filter Button (matching reference screenshot) */}
        <button
          type="button"
          onClick={() => {
            setFiltersOpen((v) => !v);
            setOpen(false);
          }}
          aria-label="Quick filters and categories"
          aria-expanded={filtersOpen}
          className="bg-cc-purple-btn shadow-cc-nav w-12 h-12 sm:w-[54px] sm:h-[54px] shrink-0 rounded-[18px] text-white inline-flex items-center justify-center hover:brightness-110 transition-all cursor-pointer border border-white/15"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </form>

      {/* Quick Filter Sheet */}
      {filtersOpen && (
        <div className="absolute right-0 top-full mt-2.5 z-40 w-full sm:w-[420px] rounded-[24px] bg-white dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D] shadow-2xl p-4 sm:p-5 animate-fade-up">
          <div className="flex items-center justify-between mb-3">
            <p className="font-display text-sm font-bold text-[#241426] dark:text-[#FDF4FA]">
              Quick Filters &amp; Shortcuts
            </p>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4] hover:underline cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {[
              {label: 'International Recipes', to: '/categories/international'},
              {label: 'Indian Sweets', to: '/categories/indian-sweets'},
              {label: 'Healthy Recipes', to: '/categories/healthy'},
              {label: 'Cake Recipes', to: '/categories/cakes-baking'},
              {label: 'No-Bake Treats', to: '/categories/no-bake'},
              {label: 'Soup Recipes', to: '/categories/soup'},
              {label: 'Pizza Recipe', to: '/categories/pizza'},
              {label: 'Breakfast Recipes', to: '/categories/breakfast'},
              {label: 'Casserole Recipe', to: '/categories/casserole'},
              {label: 'Air Fryer Recipe', to: '/categories/air-fryer'},
              {label: 'Drinks & Smoothies', to: '/categories/smoothies-juices'},
              {label: `All ${CATEGORIES.length} Categories`, to: '/categories'},
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setFiltersOpen(false)}
                className="flex items-center justify-between rounded-xl border border-[#76127F]/14 dark:border-[#5E286D] bg-[#F5E8F7]/60 dark:bg-[#31123B] px-3 py-2 text-xs font-semibold text-[#4D075B] dark:text-[#FDF4FA] hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
              >
                <span className="truncate">{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
              </Link>
            ))}
          </div>
          <Link
            to="/search"
            onClick={() => setFiltersOpen(false)}
            className="bg-cc-cta w-full flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95"
          >
            Open Full Search &amp; Filters
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Live Suggestions / Recent / Popular Dropdown */}
      {showSuggestionsPanel && (
        <div
          role="listbox"
          aria-label="Global search suggestions"
          className="absolute left-0 right-0 top-full mt-2.5 z-40 rounded-[24px] bg-white dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D] shadow-2xl overflow-hidden max-h-[390px] overflow-y-auto animate-fade-up"
        >
          {!hasQuery ? (
            <div className="p-4 space-y-4">
              {recent.length > 0 && (
                <div>
                  <p className="flex items-center gap-1.5 px-1 text-[11px] uppercase tracking-wider font-bold text-[#795D7B] dark:text-[#D9BEDF] mb-2">
                    <History className="w-3.5 h-3.5 text-[#76127F] dark:text-[#F9A8D4]" />
                    Recent Searches
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {recent.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => executeSearch(term)}
                        className="rounded-full bg-[#F5E8F7] dark:bg-[#31123B] px-3 py-1.5 text-xs font-medium text-[#4D075B] dark:text-[#FDF4FA] hover:bg-[#F9DDF2] hover:text-[#EC278F] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="flex items-center gap-1.5 px-1 text-[11px] uppercase tracking-wider font-bold text-[#795D7B] dark:text-[#D9BEDF] mb-2">
                  <TrendingUp className="w-3.5 h-3.5 text-[#EC278F]" />
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => executeSearch(term)}
                      className="rounded-full border border-[#76127F]/18 dark:border-[#5E286D] bg-white dark:bg-[#31123B] px-3 py-1.5 text-xs font-medium text-[#4D075B] dark:text-[#FDF4FA] hover:border-[#EC278F] hover:text-[#EC278F] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : recipeSuggestions.length === 0 && categorySuggestions.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-sm font-bold text-[#241426] dark:text-[#FDF4FA] mb-1">
                No recipes found for &ldquo;{query.trim()}&rdquo;.
              </p>
              <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-3">
                Try searching for cake, poha, pasta, smoothie, or browse all categories.
              </p>
              <Link
                to="/categories"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F] hover:underline"
              >
                Explore all {CATEGORIES.length} categories
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="p-2">
              {recipeSuggestions.length > 0 && (
                <>
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-bold text-[#795D7B] dark:text-[#D9BEDF]">
                    Matching Recipes
                  </p>
                  {recipeSuggestions.map((recipe) => (
                    <Link
                      key={recipe.slug}
                      to={`/recipes/${recipe.slug}`}
                      onClick={() => {
                        saveRecentSearch(query);
                        setOpen(false);
                      }}
                      className="flex items-center gap-3 px-2.5 py-2 rounded-2xl hover:bg-[#F5E8F7] dark:hover:bg-[#31123B] transition-colors"
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.imageAlt}
                        className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-[#F9DDF2] dark:border-[#5E286D]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#241426] dark:text-[#FDF4FA] truncate">
                          {recipe.title}
                        </p>
                        <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] truncate flex items-center gap-1.5">
                          <span>{recipe.cuisine}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-0.5 font-mono-tabular">
                            <Clock className="w-3 h-3 text-[#EC278F]" aria-hidden="true" />
                            {recipe.prepMinutes + recipe.cookMinutes}m
                          </span>
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#76127F] dark:text-[#F9A8D4] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </>
              )}

              {categorySuggestions.length > 0 && (
                <div className="mt-1 pt-1 border-t border-[#76127F]/12 dark:border-[#5E286D]">
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-bold text-[#795D7B] dark:text-[#D9BEDF]">
                    Matching Categories
                  </p>
                  {categorySuggestions.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={cat.to}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-2.5 py-2 rounded-2xl hover:bg-[#F5E8F7] dark:hover:bg-[#31123B] transition-colors text-sm"
                    >
                      <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border-2 border-[#EC278F]/50 bg-[#F9DDF2]">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className={`w-full h-full object-cover object-center ${
                            cat.trimBorder ? 'scale-[1.10]' : ''
                          }`}
                        />
                      </div>
                      <span className="flex-1 font-semibold text-[#241426] dark:text-[#FDF4FA] truncate">
                        {cat.name}
                      </span>
                      <span className="text-xs font-bold text-[#EC278F] shrink-0">
                        {cat.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => executeSearch(query)}
                className="mt-1.5 w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F5E8F7] dark:bg-[#31123B] text-xs font-bold text-[#76127F] dark:text-[#F9A8D4] hover:bg-[#F9DDF2] transition-colors cursor-pointer"
              >
                View all search results for &ldquo;{query.trim()}&rdquo;
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
