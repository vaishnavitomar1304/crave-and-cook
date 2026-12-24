import {Link, useNavigate, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CategoryIcon} from '../components/CategoryIcon';
import {CircularCategoryCard} from '../components/CircularCategoryCard';
import {RecipeSearchPanel} from '../components/RecipeSearchPanel';
import {CakeSubcategoryBrowser} from '../components/CakeSubcategoryBrowser';
import {CATEGORIES} from '../data/categories';
import {CAKE_SUBCATEGORIES} from '../data/cakeSubcategories';
import {RECIPES} from '../data/recipes';
import {
  RV_CHEESECAKE_IMAGES,
  RV_CHEESECAKE_META,
  RV_CHEESECAKE_PATH,
} from '../data/redVelvetCheesecakeArticle';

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
  const related = CATEGORIES.filter((c) => category.relatedSlugs.includes(c.slug));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-w-0">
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

      {/* Category Content: 18 circular subcategories for Cake Recipes, standard search panel for all other categories */}
      {category.slug === 'cakes-baking' ? (
        <CakeSubcategoryBrowser />
      ) : (
        <>
          {category.slug === 'cheesecakes' && (
            <section className="mb-8 rounded-[26px] border border-[#76127F]/14 bg-white/95 shadow-cc-card overflow-hidden dark:border-[#5E286D] dark:bg-[#31123B]">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <Link to={RV_CHEESECAKE_PATH} className="md:col-span-5 block overflow-hidden">
                  <img
                    src={RV_CHEESECAKE_IMAGES.hero}
                    alt="Easy Red Velvet Cheesecake with Oreo crust, smooth white cream cheese topping, and red velvet crumbs"
                    referrerPolicy="no-referrer"
                    className="h-full w-full min-h-[220px] object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EC278F] dark:text-[#F9A8D4] mb-1.5">
                    Featured Cheesecake Article
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA] leading-tight mb-2">
                    <Link
                      to={RV_CHEESECAKE_PATH}
                      className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors"
                    >
                      {RV_CHEESECAKE_META.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-4">
                    {RV_CHEESECAKE_META.shortSummary}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF] mb-5">
                    <span>Prep {RV_CHEESECAKE_META.prepMinutes} min</span>
                    <span>Bake {RV_CHEESECAKE_META.cookMinutes} min</span>
                    <span>Chill 6+ hrs</span>
                    <span>Serves {RV_CHEESECAKE_META.baseServings} (1–20)</span>
                  </div>
                  <div>
                    <Link
                      to={RV_CHEESECAKE_PATH}
                      className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition"
                    >
                      View Full Recipe &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}
          <RecipeSearchPanel category={category} />
        </>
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
