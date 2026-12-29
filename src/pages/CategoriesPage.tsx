import {useMemo, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Search, X} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CircularCategoryCard} from '../components/CircularCategoryCard';
import {CATEGORIES} from '../data/categories';
import {RECIPES} from '../data/recipes';

export function CategoriesPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('');

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const cat of CATEGORIES) {
      map.set(cat.slug, RECIPES.filter((r) => r.categories.includes(cat.slug)).length);
    }
    return map;
  }, []);

  const visibleCategories = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortDesc.toLowerCase().includes(q) ||
        cat.slug.replace(/-/g, ' ').includes(q),
    );
  }, [filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <SeoHead
        title={`${CATEGORIES.length} Recipe Categories — Global Cuisines, Bakery, Meals & Drinks`}
        description={`Browse all ${CATEGORIES.length} curated recipe categories on CRAVE & COOK including Breakfast, Lunch, Dinner, International Recipes, Indian Sweets, Cakes, No-Bake Treats, and Drinks & Smoothies.`}
        canonicalPath="/categories"
      />

      <Breadcrumbs items={[{label: 'Categories'}]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#EC278F] font-bold mb-2">
            Complete Directory
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
            {CATEGORIES.length} Recipe Categories
          </h1>
          <p className="text-sm sm:text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl leading-relaxed">
            Explore every collection with circular previews and live recipe counts — from everyday breakfasts and international cuisines to Indian sweets, bakery cakes, no-bake treats, and refreshing drinks.
          </p>
        </div>

        {/* Category quick filter */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-[#76127F] dark:text-[#F9A8D4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter recipe categories"
            className="w-full rounded-full bg-white dark:bg-[#31123B] border border-[#76127F]/18 dark:border-[#5E286D] shadow-cc-card pl-11 pr-10 py-3 text-sm text-[#241426] dark:text-[#FDF4FA] placeholder:text-[#795D7B] dark:placeholder:text-[#D9BEDF]/70 focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          />
          {filter && (
            <button
              type="button"
              onClick={() => setFilter('')}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#795D7B] hover:bg-[#F9DDF2] dark:text-[#D9BEDF] dark:hover:bg-[#3D164A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {visibleCategories.length === 0 ? (
        <div className="rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/14 dark:border-[#5E286D] shadow-cc-card p-10 text-center">
          <p className="font-display text-xl font-bold text-[#241426] dark:text-[#FDF4FA] mb-2">
            No matching categories found.
          </p>
          <button
            type="button"
            onClick={() => setFilter('')}
            className="bg-cc-cta mt-2 px-6 py-2.5 rounded-full text-xs font-bold text-white cursor-pointer"
          >
            Show All {CATEGORIES.length} Categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {visibleCategories.map((cat) => (
            <CircularCategoryCard
              key={cat.slug}
              category={cat}
              recipeCount={counts.get(cat.slug) ?? 0}
              onClick={() => navigate(`/categories/${cat.slug}`)}
              size="md"
              showDescription
              className="h-full w-full"
            />
          ))}
        </div>
      )}
    </div>
  );
}
