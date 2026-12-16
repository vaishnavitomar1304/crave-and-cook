import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {CATEGORIES} from '../data/categories';
import {RECIPES} from '../data/recipes';

export function CategoriesPage() {
  const getCount = (slug: string) =>
    RECIPES.filter((r) => r.categories.includes(slug)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="25 Recipe Categories — Global Cuisines, Meals & Dietary Collections"
        description="Browse all 25 curated recipe categories on CRAVE & COOK including Indian, Breakfast, Vegan, Italian, Desserts, High Protein, and Quick Meals."
        canonicalPath="/categories"
      />

      <Breadcrumbs items={[{label: 'Categories'}]} />

      <div className="mb-10">
        <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
          Complete Directory
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-3">
          25 Recipe Categories
        </h1>
        <p className="text-base text-[#79543D] dark:text-[#C8C5B9] max-w-2xl leading-relaxed">
          Explore dishes organised by meal time, world cuisine, dietary preference, budget, and cooking speed.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => {
          const count = getCount(cat.slug);
          return (
            <Link
              key={cat.slug}
              to={`/recipes/category/${cat.slug}`}
              className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <FoodImage src={cat.image} alt={cat.name} aspectClass="aspect-[16/10]" />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h2 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                      {cat.name}
                    </h2>
                    {count > 0 && (
                      <span className="text-xs font-mono-tabular text-[#79543D] dark:text-[#A9B99A] shrink-0">
                        {count} {count === 1 ? 'recipe' : 'recipes'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed mb-4">
                    {cat.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261]">
                  Explore Category
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
