import React, {useEffect, useMemo, useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {ArrowRight, Clock, Search, X} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RECIPES} from '../data/recipes';
import {CATEGORIES} from '../data/categories';
import {CATEGORY_SUBCATEGORIES} from '../data/categorySubcategories';
import {ARTICLES} from '../data/articles';
import {COOKING_GUIDES} from '../data/guides';
import {CALCULATORS} from '../data/calculators';
import {KNOWLEDGE_TOPICS} from '../data/knowledge';
import {
  getRelatedRecipeSuggestions,
  normalizeText,
  searchRecipes,
} from '../utils/recipeSearch';

type SearchEntityType =
  | 'All'
  | 'Recipe'
  | 'Category'
  | 'Article'
  | 'Guide'
  | 'Calculator'
  | 'Knowledge';

interface SearchEntry {
  id: string;
  type: Exclude<SearchEntityType, 'All'>;
  title: string;
  subtitle: string;
  to: string;
  searchableText: string;
  publishedAt?: string;
  cookTimeMinutes?: number;
}

const RECENT_KEY = 'crave_and_cook_recent_searches';
const POPULAR_SEARCHES = [
  'Indian Spices',
  'Pasta',
  'Chickpea',
  'Grams to Cups',
  'Breakfast',
  'Meal Plan',
  'Vegan',
  'Calories',
];

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);
  const [typeFilter, setTypeFilter] = useState<SearchEntityType>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'newest' | 'cookTime' | 'alphabetical'>('relevance');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(RECENT_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  const corpus: SearchEntry[] = useMemo(() => {
    const items: SearchEntry[] = [];

    RECIPES.forEach((r) => {
      items.push({
        id: `recipe-${r.slug}`,
        type: 'Recipe',
        title: r.title,
        subtitle: `${r.cuisine} · ${r.prepMinutes + r.cookMinutes} mins · ${r.summary}`,
        to: `/recipes/${r.slug}`,
        searchableText: normalizeText(
          `${r.title} ${r.summary} ${r.cuisine} ${r.foodType ?? ''} ${(r.keywords ?? []).join(' ')} ${r.dietary.join(' ')} ${r.ingredients.map((i) => i.item).join(' ')}`,
        ),
        publishedAt: r.publishedAt,
        cookTimeMinutes: r.prepMinutes + r.cookMinutes,
      });
    });

    CATEGORIES.forEach((c) => {
      items.push({
        id: `cat-${c.slug}`,
        type: 'Category',
        title: c.name,
        subtitle: c.shortDesc,
        to: `/recipes/category/${c.slug}`,
        searchableText: `${c.name} ${c.shortDesc} ${c.intro}`.toLowerCase(),
      });
    });

    CATEGORY_SUBCATEGORIES.forEach((sub) => {
      items.push({
        id: `subcat-${sub.parentSlug}-${sub.slug}`,
        type: 'Category',
        title: sub.name,
        subtitle: sub.shortDesc,
        to: `/recipes/category/${sub.parentSlug}/${sub.slug}`,
        searchableText: `${sub.name} ${sub.shortDesc} ${sub.intro}`.toLowerCase(),
      });
    });

    ARTICLES.forEach((a) => {
      items.push({
        id: `art-${a.slug}`,
        type: 'Article',
        title: a.title,
        subtitle: `${a.category} · ${a.readTime}`,
        to: `/articles/${a.slug}`,
        searchableText: `${a.title} ${a.subtitle} ${a.category} ${a.introduction.join(' ')}`.toLowerCase(),
        publishedAt: a.publishedAt,
      });
    });

    COOKING_GUIDES.forEach((g) => {
      items.push({
        id: `guide-${g.slug}`,
        type: 'Guide',
        title: g.title,
        subtitle: `${g.subcategory} · ${g.readTime}`,
        to: `/guides/${g.slug}`,
        searchableText: `${g.title} ${g.subcategory} ${g.intro}`.toLowerCase(),
      });
    });

    CALCULATORS.forEach((calc) => {
      items.push({
        id: `calc-${calc.slug}`,
        type: 'Calculator',
        title: calc.name,
        subtitle: `${calc.category} · ${calc.shortDesc}`,
        to: `/calculators/${calc.slug}`,
        searchableText: `${calc.name} ${calc.category} ${calc.shortDesc}`.toLowerCase(),
      });
    });

    KNOWLEDGE_TOPICS.forEach((k) => {
      items.push({
        id: `know-${k.slug}`,
        type: 'Knowledge',
        title: k.title,
        subtitle: k.tagline,
        to: `/knowledge/${k.slug}`,
        searchableText: `${k.title} ${k.tagline} ${k.overview} ${k.profiles.map((p) => p.name).join(' ')}`.toLowerCase(),
      });
    });

    return items;
  }, []);

  const commitSearch = (term: string) => {
    const clean = term.trim();
    setSearchParams(clean ? {q: clean} : {});
    if (clean) {
      setRecentSearches((prev) => {
        const next = [clean, ...prev.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
        try {
          window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    commitSearch(query);
  };

  const suggestions = useMemo(() => {
    const q = normalizeText(query);
    if (q.length < 2) return [];
    const recipeMatches = searchRecipes({query, sortBy: 'relevance'})
      .slice(0, 4)
      .map((r) => ({
        id: `recipe-${r.slug}`,
        type: 'Recipe' as const,
        title: r.title,
        to: `/recipes/${r.slug}`,
      }));
    const otherMatches = corpus
      .filter((item) => item.type !== 'Recipe' && normalizeText(item.title).includes(q))
      .slice(0, 2)
      .map((item) => ({
        id: item.id,
        type: item.type,
        title: item.title,
        to: item.to,
      }));
    return [...recipeMatches, ...otherMatches].slice(0, 6);
  }, [corpus, query]);

  const results = useMemo(() => {
    const normQ = normalizeText(query);

    const matchedRecipeSlugs = new Set(
      searchRecipes({query, sortBy: 'relevance'}).map((r) => r.slug),
    );
    const recipeRank = new Map<string, number>();
    searchRecipes({query, sortBy: 'relevance'}).forEach((r, idx) => {
      recipeRank.set(`recipe-${r.slug}`, idx);
    });

    const list = corpus.filter((item) => {
      const matchType = typeFilter === 'All' || item.type === typeFilter;
      if (!matchType) return false;
      if (!normQ) return true;
      if (item.type === 'Recipe') {
        return matchedRecipeSlugs.has(item.id.replace(/^recipe-/, ''));
      }
      return normalizeText(item.searchableText).includes(normQ);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') {
        return (b.publishedAt || '0000').localeCompare(a.publishedAt || '0000');
      }
      if (sortBy === 'cookTime') {
        return (a.cookTimeMinutes ?? 999) - (b.cookTimeMinutes ?? 999);
      }
      if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      const aRank = recipeRank.get(a.id);
      const bRank = recipeRank.get(b.id);
      if (aRank !== undefined && bRank !== undefined) return aRank - bRank;
      if (aRank !== undefined) return -1;
      if (bRank !== undefined) return 1;
      const aExact = normQ && normalizeText(a.title).includes(normQ) ? 0 : 1;
      const bExact = normQ && normalizeText(b.title).includes(normQ) ? 0 : 1;
      return aExact - bExact;
    });
  }, [corpus, query, typeFilter, sortBy]);

  const fallbackRecipes = useMemo(
    () => (results.length === 0 ? getRelatedRecipeSuggestions(null, [], 3) : []),
    [results.length],
  );

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 min-w-0">
      <SeoHead
        title="Search Recipes, Calculators, Guides & Ingredients"
        description={`Search across CRAVE & COOK recipes, ingredients, ${CATEGORIES.length} categories, 30 food calculators, 15 cooking guides, articles, and food knowledge.`}
        canonicalPath="/search"
        noIndex
      />

      <Breadcrumbs items={[{label: 'Search'}]} />

      <div className="mb-8">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Global Search
        </h1>
        <p className="text-base text-[#795D7B] dark:text-[#D9BEDF]">
          Search across recipes, ingredients, {CATEGORIES.length} categories, 4 magazine articles, 15 cooking guides, 30 calculators, and 12 food knowledge hubs.
        </p>
      </div>

      {/* Search Input & Live Suggestions */}
      <div className="relative mb-6 min-w-0">
        <form onSubmit={handleSubmit} className="flex gap-2 sm:gap-2.5 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#795D7B] dark:text-[#D9BEDF] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes, recipes or ingredients..."
              aria-label="Global search query"
              className="w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-3.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/25 dark:border-[#5E286D]/25 text-sm text-[#241426] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
            />
          </div>
          <button
            type="submit"
            className="px-4 sm:px-6 py-3.5 rounded-2xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Search
          </button>
        </form>

        {suggestions.length > 0 && (
          <div className="mt-2 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-2">
            <p className="px-3 py-1 text-[11px] uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              Quick Suggestions
            </p>
            {suggestions.map((sug) => (
              <Link
                key={sug.id}
                to={sug.to}
                className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FDF6FE] dark:hover:bg-[#260E2E] text-sm"
              >
                <span className="font-medium text-[#241426] dark:text-[#FDF4FA]">{sug.title}</span>
                <span className="text-xs text-[#795D7B] dark:text-[#EC278F]">{sug.type}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Popular & Recent Searches */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] mr-1">
          Popular:
        </span>
        {POPULAR_SEARCHES.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQuery(term);
              commitSearch(term);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 text-xs text-[#241426] dark:text-[#FDF4FA] hover:border-[#EC278F] cursor-pointer"
          >
            {term}
          </button>
        ))}

        {recentSearches.length > 0 && (
          <>
            <span className="text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] ml-3 mr-1">
              Recent:
            </span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  commitSearch(term);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#F9DDF2]/50 dark:bg-[#260E2E] text-xs text-[#241426] dark:text-[#FDF4FA] cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setRecentSearches([]);
                window.localStorage.removeItem(RECENT_KEY);
              }}
              aria-label="Clear recent searches"
              className="p-1 text-[#795D7B] dark:text-[#D9BEDF] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>

      {/* Filter Tabs & Sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#76127F]/12 dark:border-[#5E286D]/15">
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Recipe', 'Category', 'Article', 'Guide', 'Calculator', 'Knowledge'] as SearchEntityType[]).map(
            (t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  typeFilter === t
                    ? 'bg-[#76127F] text-white dark:bg-[#EC278F] dark:text-white'
                    : 'bg-[#FFFFFF] dark:bg-[#31123B] text-[#795D7B] dark:text-[#D9BEDF]'
                }`}
              >
                {t}
              </button>
            ),
          )}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'relevance' | 'newest' | 'cookTime' | 'alphabetical')}
          aria-label="Sort search results"
          className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-xs font-medium"
        >
          <option value="relevance">Sort: Best Match</option>
          <option value="newest">Sort: Newest</option>
          <option value="cookTime">Sort: Shortest Cook Time</option>
          <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
        </select>
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <div className="space-y-8">
          <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-10 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-2 text-[#241426] dark:text-[#FDF4FA]">
              No recipes found.
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
              Try another dish name, ingredient or keyword.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setTypeFilter('All');
                  setSearchParams({});
                }}
                className="px-5 py-2.5 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-xs font-semibold cursor-pointer"
              >
                Clear Search
              </button>
              <Link
                to="/recipes"
                className="px-5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/25 dark:border-[#5E286D]/25 text-[#241426] dark:text-[#FDF4FA] text-xs font-semibold"
              >
                Browse All Recipes
              </Link>
            </div>
          </div>

          {fallbackRecipes.length > 0 && (
            <div>
              <h3 className="font-display text-xl font-semibold mb-4 text-[#241426] dark:text-[#FDF4FA]">
                Popular Recipes to Explore
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {fallbackRecipes.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/recipes/${r.slug}`}
                    className="rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-4 hover:border-[#EC278F] transition-colors"
                  >
                    <p className="text-xs text-[#795D7B] dark:text-[#EC278F] mb-1">
                      {r.cuisine} &middot; {r.prepMinutes + r.cookMinutes}m
                    </p>
                    <p className="font-display text-base font-semibold text-[#241426] dark:text-[#FDF4FA]">
                      {r.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] font-mono-tabular mb-3">
            Showing {results.length} matching {results.length === 1 ? 'item' : 'items'}
          </p>
          {results.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group block rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-5 hover:border-[#EC278F] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#795D7B] dark:text-[#EC278F] mb-1">
                    <span className="font-semibold">{item.type}</span>
                    {item.cookTimeMinutes !== undefined && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span className="inline-flex items-center gap-1 font-mono-tabular">
                          <Clock className="w-3 h-3" /> {item.cookTimeMinutes} mins
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#241426] dark:text-[#FDF4FA] group-hover:text-[#795D7B] dark:group-hover:text-[#EC278F] transition-colors mb-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#795D7B] dark:text-[#EC278F] shrink-0 mt-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
