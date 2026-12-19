import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {Search} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RecipeCard} from '../components/RecipeCard';
import {RECIPES} from '../data/recipes';
import {CATEGORIES} from '../data/categories';

export function RecipesPage() {
  const [query, setQuery] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [dietFilter, setDietFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'quickest'>('newest');
  const [visibleCount, setVisibleCount] = useState(9);

  const cuisines = useMemo(
    () => ['All', ...Array.from(new Set(RECIPES.map((r) => r.cuisine)))],
    [],
  );

  const dietaryOptions = ['All', 'Vegan', 'Vegetarian', 'Gluten-Free', 'High Protein'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECIPES.filter((r) => {
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.ingredients.some((ing) => ing.item.toLowerCase().includes(q));
      const matchesCuisine = cuisineFilter === 'All' || r.cuisine === cuisineFilter;
      const matchesDiet = dietFilter === 'All' || r.dietary.includes(dietFilter);
      return matchesQuery && matchesCuisine && matchesDiet;
    }).sort((a, b) => {
      if (sortBy === 'quickest') {
        return a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes);
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [query, cuisineFilter, dietFilter, sortBy]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Recipes — International Home Cooking & Wholesome Classics"
        description="Browse CRAVE & COOK recipes with dynamic serving scalers, ingredient checklists, cooking tips, and estimated nutrition."
        canonicalPath="/recipes"
      />

      <Breadcrumbs items={[{label: 'Recipes'}]} />

      <div className="mb-10">
        <p className="text-xs tracking-[0.16em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium mb-2">
          Recipe Archive
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Discover Recipes
        </h1>
        <p className="text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl leading-relaxed">
          Every recipe includes dynamic serving adjustments, interactive ingredient checklists, substitutions, and transparent preparation details.
        </p>
      </div>

      {/* Quick Category Ribbon */}
      <div className="flex flex-wrap items-center gap-2 pb-6 mb-6 border-b border-[#76127F]/12 dark:border-[#5E286D]/15">
        <span className="text-xs font-medium text-[#795D7B] dark:text-[#D9BEDF] mr-1">
          Popular collections:
        </span>
        {CATEGORIES.slice(0, 8).map((cat) => (
          <Link
            key={cat.slug}
            to={`/recipes/category/${cat.slug}`}
            className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 text-xs font-medium text-[#241426] dark:text-[#FDF4FA] hover:border-[#EC278F] transition-colors whitespace-nowrap"
          >
            {cat.name}
          </Link>
        ))}
        <Link
          to="/categories"
          className="px-3 py-1.5 text-xs font-semibold text-[#795D7B] dark:text-[#EC278F] hover:underline whitespace-nowrap"
        >
          All {CATEGORIES.length} Categories &rarr;
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-4 sm:p-5 mb-8 grid grid-cols-1 md:grid-cols-12 gap-3 items-center min-w-0">
        <div className="md:col-span-5 relative min-w-0">
          <Search className="w-4 h-4 text-[#795D7B] dark:text-[#D9BEDF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by dish or ingredient..."
            aria-label="Filter recipes by dish or ingredient"
            className="w-full min-w-0 pl-10 pr-4 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm text-[#241426] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          />
        </div>

        <div className="md:col-span-3 min-w-0">
          <select
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            aria-label="Filter by cuisine"
            className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm text-[#241426] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          >
            {cuisines.map((c) => (
              <option key={c} value={c}>
                Cuisine: {c}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 min-w-0">
          <select
            value={dietFilter}
            onChange={(e) => setDietFilter(e.target.value)}
            aria-label="Filter by dietary preference"
            className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm text-[#241426] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          >
            {dietaryOptions.map((d) => (
              <option key={d} value={d}>
                Diet: {d}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 min-w-0">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'quickest')}
            aria-label="Sort recipes"
            className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm text-[#241426] dark:text-[#FDF4FA] focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          >
            <option value="newest">Sort: Newest</option>
            <option value="quickest">Sort: Fastest Time</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {visible.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-2">
            No matching recipes found
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-5">
            Try clearing one of your filters or searching a broader ingredient.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCuisineFilter('All');
              setDietFilter('All');
            }}
            className="px-5 py-2.5 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 6)}
                className="px-6 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/25 dark:border-[#5E286D]/25 text-sm font-semibold text-[#241426] dark:text-[#FDF4FA] hover:bg-[#F9DDF2]/40 transition-colors cursor-pointer"
              >
                Load More Recipes
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
