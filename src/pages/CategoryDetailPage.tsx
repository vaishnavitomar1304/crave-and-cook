import {useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {Search} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {RecipeCard} from '../components/RecipeCard';
import {CATEGORIES} from '../data/categories';
import {RECIPES} from '../data/recipes';

export function CategoryDetailPage({overrideSlug}: {overrideSlug?: string}) {
  const params = useParams();
  const slug = overrideSlug ?? params.slug ?? '';
  const category = CATEGORIES.find((c) => c.slug === slug);

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'quickest'>('newest');
  const [visibleCount, setVisibleCount] = useState(6);

  const categoryRecipes = useMemo(() => {
    if (!category) return [];
    const q = query.trim().toLowerCase();
    return RECIPES.filter(
      (r) =>
        r.categories.includes(category.slug) &&
        (!q ||
          r.title.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.item.toLowerCase().includes(q))),
    ).sort((a, b) => {
      if (sortBy === 'quickest') {
        return a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes);
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [category, query, sortBy]);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead
          title="Category Not Found"
          description="The requested recipe category could not be found."
        />
        <h1 className="font-serif-display text-3xl font-semibold mb-3">Category Not Found</h1>
        <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] mb-6">
          Browse all 25 CRAVE &amp; COOK categories to discover recipes by cuisine, meal time, or dietary style.
        </p>
        <Link
          to="/categories"
          className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-block"
        >
          View All 25 Categories
        </Link>
      </div>
    );
  }

  const related = CATEGORIES.filter((c) => category.relatedSlugs.includes(c.slug));
  const visible = categoryRecipes.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title={category.seoTitle}
        description={category.metaDescription}
        canonicalPath={`/recipes/category/${category.slug}`}
      />

      <Breadcrumbs
        items={[
          {label: 'Categories', to: '/categories'},
          {label: category.name},
        ]}
      />

      {/* Category Editorial Banner */}
      <div className="rounded-3xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-10">
        <div className="lg:col-span-7 min-w-0 p-6 sm:p-10 flex flex-col justify-center">
          <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
            CRAVE &amp; COOK Category &middot;{' '}
            <span className="font-mono-tabular">
              {categoryRecipes.length} {categoryRecipes.length === 1 ? 'recipe' : 'recipes'}
            </span>
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-4">
            {category.name}
          </h1>
          <p className="text-base text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
            {category.intro}
          </p>
        </div>
        <div className="lg:col-span-5 min-w-0">
          <FoodImage
            src={category.image}
            alt={category.name}
            aspectClass="aspect-[4/3] lg:h-full"
            priority
          />
        </div>
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8">
        <div className="relative flex-1 min-w-0 max-w-md">
          <Search className="w-4 h-4 text-[#79543D] dark:text-[#C8C5B9] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search within ${category.name}...`}
            aria-label={`Search within ${category.name}`}
            className="w-full min-w-0 pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
          />
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'newest' | 'quickest')}
          aria-label="Sort category recipes"
          className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
        >
          <option value="newest">Sort: Newest</option>
          <option value="quickest">Sort: Fastest Cooking Time</option>
        </select>
      </div>

      {/* Recipe Cards */}
      {visible.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-10 text-center mb-12">
          <p className="text-base font-medium text-[#354B3C] dark:text-[#FFF7EB] mb-2">
            No recipes matched "{query}" in {category.name}.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-2 px-4 py-2 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold cursor-pointer"
          >
            Show All in Category
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {visible.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      )}

      {visibleCount < categoryRecipes.length && (
        <div className="text-center mb-12">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + 6)}
            className="px-6 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-sm font-semibold cursor-pointer"
          >
            Load More
          </button>
        </div>
      )}

      {/* Related Categories */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#79543D]/12 dark:border-[#A9B99A]/15">
          <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-5">
            Related Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/recipes/category/${rel.slug}`}
                className="rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-4 hover:border-[#F4A261] transition-colors"
              >
                <h3 className="font-serif-display text-lg font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-1">
                  {rel.name}
                </h3>
                <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] line-clamp-2">
                  {rel.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
