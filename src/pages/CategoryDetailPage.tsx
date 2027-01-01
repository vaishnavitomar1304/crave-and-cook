import {Link, useNavigate, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CategoryIcon} from '../components/CategoryIcon';
import {CircularCategoryCard} from '../components/CircularCategoryCard';
import {RecipeSearchPanel} from '../components/RecipeSearchPanel';
import {CakeSubcategoryBrowser} from '../components/CakeSubcategoryBrowser';
import {CATEGORIES} from '../data/categories';
import {CAKE_SUBCATEGORIES} from '../data/cakeSubcategories';
import {
  getSubcategoriesByParent,
  getSubcategoryRecipes,
} from '../data/categorySubcategories';
import {RECIPES} from '../data/recipes';
import {SITE_URL} from '../utils/siteConfig';

export function CategoryDetailPage({overrideSlug}: {overrideSlug?: string}) {
  const params = useParams();
  const navigate = useNavigate();
  const slug = overrideSlug ?? params.slug ?? '';
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead
          title="Category Not Found"
          description="The requested recipe category could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Category Not Found
        </h1>
        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6">
          Browse all {CATEGORIES.length} CRAVE &amp; COOK categories to discover recipes by cuisine, meal time, or dietary style.
        </p>
        <Link
          to="/categories"
          className="bg-cc-cta px-6 py-3 rounded-full text-white text-sm font-bold inline-block shadow-sm"
        >
          View All {CATEGORIES.length} Categories
        </Link>
      </div>
    );
  }

  const totalCategoryCount = RECIPES.filter((r) => r.categories.includes(category.slug)).length;
  const subcategories = getSubcategoriesByParent(category.slug);
  const related = CATEGORIES.filter((c) => category.relatedSlugs.includes(c.slug));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-w-0">
      <SeoHead
        title={category.seoTitle}
        description={category.metaDescription}
        canonicalPath={`/recipes/category/${category.slug}`}
        ogImage={category.image}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: category.name,
            description: category.metaDescription,
            url: `${SITE_URL}/recipes/category/${category.slug}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${SITE_URL}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Categories',
                item: `${SITE_URL}/categories`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: category.name,
                item: `${SITE_URL}/recipes/category/${category.slug}`,
              },
            ],
          },
        ]}
      />

      <Breadcrumbs
        items={[
          {label: 'Categories', to: '/categories'},
          {label: category.name},
        ]}
      />

      {/* Category Banner with Circular Food Thumbnail */}
      <div className="bg-cc-hero shadow-cc-nav rounded-[30px] border border-white/15 overflow-hidden p-6 sm:p-10 mb-8 text-white">
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
          <div className="relative shrink-0">
            <div className="ring-cc-category rounded-full p-[4px] shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)]">
              <div className="h-28 w-28 sm:h-36 sm:w-36 overflow-hidden rounded-full border-4 border-white bg-[#F9DDF2]">
                <img
                  src={category.image}
                  alt={category.name}
                  className={`h-full w-full rounded-full object-cover object-center ${
                    category.trimBorder ? 'scale-[1.10]' : ''
                  }`}
                />
              </div>
            </div>
            <span
              aria-hidden="true"
              className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-md"
            >
              <CategoryIcon iconKey={category.iconKey} className="h-4 w-4" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs tracking-[0.18em] uppercase text-[#F9DDF2] font-bold mb-2">
              CRAVE &amp; COOK Category &middot;{' '}
              <span className="font-mono-tabular">
                {category.slug === 'cakes-baking'
                  ? `${CAKE_SUBCATEGORIES.length} subcategories`
                  : subcategories.length > 0
                    ? `${subcategories.length} subcategories · ${totalCategoryCount} ${totalCategoryCount === 1 ? 'recipe' : 'recipes'}`
                    : `${totalCategoryCount} ${totalCategoryCount === 1 ? 'recipe' : 'recipes'}`}
              </span>
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#F9DDF2]/92 leading-relaxed max-w-2xl">
              {category.intro}
            </p>
          </div>
        </div>
      </div>

      {/* Category Content: 18 circular subcategories for Cake Recipes, Search & Filter panel (with circular subcategories below when defined) for all other categories */}
      {category.slug === 'cakes-baking' ? (
        <CakeSubcategoryBrowser />
      ) : (
        <RecipeSearchPanel
          category={category}
          subcategoryContent={
            subcategories.length > 0 ? (
              <section aria-label={`${category.name} subcategories`}>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#76127F] dark:text-[#F9A8D4] mb-1">
                      Browse Collections
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
                      {category.name} Subcategories
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
                    <span className="font-mono-tabular">{subcategories.length}</span> subcategories
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {subcategories.map((sub) => (
                    <CircularCategoryCard
                      key={sub.slug}
                      category={sub}
                      recipeCount={getSubcategoryRecipes(sub).length}
                      onClick={() => navigate(`/recipes/category/${category.slug}/${sub.slug}`)}
                      size="md"
                      showDescription
                      className="h-full w-full"
                    />
                  ))}
                </div>
              </section>
            ) : undefined
          }
        />
      )}

      {/* Related Categories with Circular Thumbnails */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#76127F]/14 dark:border-[#5E286D]">
          <h2 className="font-display text-2xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-6">
            Related Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {related.map((rel) => (
              <CircularCategoryCard
                key={rel.slug}
                category={rel}
                recipeCount={RECIPES.filter((r) => r.categories.includes(rel.slug)).length}
                onClick={() => navigate(`/categories/${rel.slug}`)}
                size="sm"
                className="h-full w-full"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
