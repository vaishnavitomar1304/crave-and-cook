import {Link, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {RecipeSearchPanel} from '../components/RecipeSearchPanel';
import {CATEGORIES} from '../data/categories';
import {RECIPES} from '../data/recipes';

export function CategoryDetailPage({overrideSlug}: {overrideSlug?: string}) {
  const params = useParams();
  const slug = overrideSlug ?? params.slug ?? '';
  const category = CATEGORIES.find((c) => c.slug === slug);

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

  const totalCategoryCount = RECIPES.filter((r) => r.categories.includes(category.slug)).length;
  const related = CATEGORIES.filter((c) => category.relatedSlugs.includes(c.slug));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 min-w-0">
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
      <div className="rounded-3xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
        <div className="lg:col-span-7 min-w-0 p-6 sm:p-10 flex flex-col justify-center">
          <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
            CRAVE &amp; COOK Category &middot;{' '}
            <span className="font-mono-tabular">
              {totalCategoryCount} {totalCategoryCount === 1 ? 'recipe' : 'recipes'}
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

      {/* Advanced Category-Wise Dish Search & Filters */}
      <RecipeSearchPanel category={category} />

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
