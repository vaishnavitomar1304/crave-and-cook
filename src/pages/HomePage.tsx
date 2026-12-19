import {Link} from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarDays,
  ChefHat,
  Compass,
  Utensils,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {FloatingFoodAtmosphere} from '../components/FloatingFoodAtmosphere';
import {FoodImage} from '../components/FoodImage';
import {RecipeCard} from '../components/RecipeCard';
import {GlobalRecipeSearchBar} from '../components/GlobalRecipeSearchBar';
import {NewsletterSection} from '../components/NewsletterSection';
import {HOME_FEATURED_CATEGORIES} from '../data/categories';
import {RECIPES} from '../data/recipes';
import {CALCULATORS} from '../data/calculators';
import {COOKING_GUIDES} from '../data/guides';
import {ARTICLES} from '../data/articles';

export function HomePage() {
  const trendingRecipes = RECIPES.filter((r) => r.trending).slice(0, 6);
  const featuredCalculators = CALCULATORS.slice(0, 6);
  const featuredGuides = COOKING_GUIDES.slice(0, 4);

  const getCategoryRecipeCount = (slug: string) =>
    RECIPES.filter((r) => r.categories.includes(slug)).length;

  return (
    <div className="w-full max-w-full min-w-0">
      <SeoHead
        title="CRAVE & COOK — Discover Flavours. Create Cravings."
        description="Explore international recipes, 30 food calculators, cooking guides, food knowledge, and a smart weekly meal planner on CRAVE & COOK."
        canonicalPath="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'CRAVE & COOK',
          description: 'Discover Flavours. Create Cravings.',
        }}
      />

      {/* SECTION 2 & 3: Editorial Hero + Animated Food Atmosphere */}
      <section className="relative w-full max-w-full overflow-hidden bg-gradient-to-b from-[#FFF8EF] via-[#FFF8EF] to-[#F9DFCC]/35 dark:from-[#151A17] dark:via-[#151A17] dark:to-[#1D251F] border-b border-[#79543D]/12 dark:border-[#A9B99A]/15">
        <FloatingFoodAtmosphere />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
              <p className="text-xs tracking-[0.18em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-4">
                Discover Flavours. Create Cravings.
              </p>

              <h1 className="font-serif-display text-3xl min-[360px]:text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#354B3C] dark:text-[#FFF7EB] leading-[1.1] tracking-tight mb-5 text-balance">
                Good Food. Great Mood. Endless Cravings.
              </h1>

              <p className="text-base sm:text-lg text-[#79543D] dark:text-[#C8C5B9] leading-relaxed max-w-xl mb-8">
                Explore delicious recipes, discover cooking secrets, plan smarter meals and make every kitchen moment special.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 mb-8">
                <Link
                  to="/recipes"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-flex items-center gap-2 hover:opacity-92 transition-opacity whitespace-nowrap shrink-0"
                >
                  Explore Recipes
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/calculators"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-[#354B3C] dark:text-[#FFF7EB] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#F9DFCC]/50 dark:hover:bg-[#1D251F] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Food Tools
                </Link>
              </div>

              {/* Global Recipe Search Bar */}
              <GlobalRecipeSearchBar />

              {/* Clean editorial summary strip */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-[#79543D]/15 dark:border-[#A9B99A]/15 max-w-lg min-w-0">
                <div className="min-w-0">
                  <p className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] font-mono-tabular">
                    25
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#79543D] dark:text-[#C8C5B9]">Recipe Categories</p>
                </div>
                <div className="min-w-0">
                  <p className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] font-mono-tabular">
                    30
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#79543D] dark:text-[#C8C5B9]">Kitchen Calculators</p>
                </div>
                <div className="min-w-0">
                  <p className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] font-mono-tabular">
                    15
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#79543D] dark:text-[#C8C5B9]">Cooking Guides</p>
                </div>
              </div>
            </div>

            {/* Hero Editorial Visual Mosaic */}
            <div className="lg:col-span-6 min-w-0 grid grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
              <div className="col-span-12 rounded-2xl overflow-hidden border border-[#79543D]/15 dark:border-[#A9B99A]/15">
                <FoodImage
                  src="/src/assets/images/hero_editorial_table_1797411767401.jpg"
                  alt="Editorial sunlit dining table with handmade pasta, citrus fruits, roasted vegetables, and salad bowls"
                  aspectClass="aspect-[16/9]"
                  priority
                />
              </div>
              <div className="col-span-4 rounded-2xl overflow-hidden border border-[#79543D]/15 dark:border-[#A9B99A]/15">
                <FoodImage
                  src="/src/assets/images/recipe_truffle_pasta_1797411767425.jpg"
                  alt="Artisanal pasta with basil and roasted garlic"
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
              <div className="col-span-4 rounded-2xl overflow-hidden border border-[#79543D]/15 dark:border-[#A9B99A]/15">
                <FoodImage
                  src="/src/assets/images/recipe_harvest_bowl_1797411768348.jpg"
                  alt="Colourful vegetable and quinoa harvest bowl"
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
              <div className="col-span-4 rounded-2xl overflow-hidden border border-[#79543D]/15 dark:border-[#A9B99A]/15">
                <FoodImage
                  src="/src/assets/images/recipe_artisan_tart_1797411767281.jpg"
                  alt="Baked blood orange pistachio almond tart"
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Featured Categories (16 Categories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-1.5">
              Curated Collections
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline whitespace-nowrap shrink-0"
          >
            View All 25 Categories
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_FEATURED_CATEGORIES.map((cat) => {
            const count = getCategoryRecipeCount(cat.slug);
            return (
              <Link
                key={cat.slug}
                to={`/recipes/category/${cat.slug}`}
                className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <FoodImage src={cat.image} alt={cat.name} aspectClass="aspect-[16/10]" />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-serif-display text-lg font-semibold text-[#354B3C] dark:text-[#FFF7EB] group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                        {cat.name}
                      </h3>
                      {count > 0 && (
                        <span className="text-xs font-mono-tabular text-[#79543D] dark:text-[#A9B99A] shrink-0">
                          {count} {count === 1 ? 'recipe' : 'recipes'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] line-clamp-2 leading-relaxed">
                      {cat.shortDesc}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Trending Recipes */}
      <section className="bg-[#F9DFCC]/30 dark:bg-[#1D251F] border-y border-[#79543D]/12 dark:border-[#A9B99A]/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-1.5">
                From the Kitchen
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                Trending Recipes
              </h2>
            </div>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline whitespace-nowrap shrink-0"
            >
              Browse All Recipes
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Explore Food Calculators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-1.5">
              Precision Kitchen &amp; Nutrition Tools
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
              Explore 30 Food Calculators
            </h2>
          </div>
          <Link
            to="/calculators"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline whitespace-nowrap shrink-0"
          >
            Open All 30 Calculators
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredCalculators.map((calc) => (
            <Link
              key={calc.slug}
              to={`/calculators/${calc.slug}`}
              className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#79543D] dark:text-[#C8C5B9] mb-3">
                  <span>{calc.category}</span>
                  <span className="font-mono-tabular">#{String(calc.number).padStart(2, '0')}</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2 group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                  {calc.name}
                </h3>
                <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed mb-5">
                  {calc.shortDesc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261]">
                Launch Calculator
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 7: Cooking Guides */}
      <section className="bg-[#A9B99A]/15 dark:bg-[#1D251F] border-y border-[#79543D]/12 dark:border-[#A9B99A]/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-1.5">
                Technique &amp; Foundation
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                Cooking Guides
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline whitespace-nowrap shrink-0"
            >
              Explore All 15 Guides
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <FoodImage src={guide.image} alt={guide.imageAlt} />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
                    {guide.subcategory} &middot; {guide.readTime}
                  </div>
                  <h3 className="font-serif-display text-lg font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2 group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] line-clamp-3 leading-relaxed">
                    {guide.intro}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Why CRAVE & COOK? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
            Your Kitchen. Your Creativity. Your Cravings.
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
            Why CRAVE &amp; COOK?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Utensils,
              title: 'Easy Recipes',
              desc: 'Clear measurements, flexible serving scalers, and interactive ingredient checklists built for home cooks.',
            },
            {
              icon: ChefHat,
              title: 'Practical Cooking Instructions',
              desc: 'Step-by-step guidance that explains visual and aromatic cues—not just vague timers.',
            },
            {
              icon: Calculator,
              title: 'Smart Food Calculators',
              desc: '30 functional kitchen, density, nutrition, and recipe cost calculators with transparent formulas.',
            },
            {
              icon: CalendarDays,
              title: 'Meal Planning',
              desc: 'Organise Monday to Sunday across four daily meals and compile a clean weekly grocery list.',
            },
            {
              icon: BookOpen,
              title: 'Cooking Knowledge',
              desc: '15 practical cooking guides covering heat control, storage, substitutions, and kitchen safety.',
            },
            {
              icon: Compass,
              title: 'Ingredient Guides',
              desc: '12 dedicated food knowledge hubs exploring spices, pulses, herbs, oils, and global staples.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F9DFCC]/70 dark:bg-[#1D251F] text-[#354B3C] dark:text-[#F4A261] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 9: Featured Food Articles (All 4 Complete Editorial Features) */}
      <section className="bg-[#F5D77A]/20 dark:bg-[#1D251F] border-y border-[#79543D]/12 dark:border-[#A9B99A]/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-1.5">
                Editorial Magazine
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                Featured Food Articles
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline whitespace-nowrap shrink-0"
            >
              Read All Features
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="sm:col-span-5 min-w-0">
                  <FoodImage
                    src={article.image}
                    alt={article.imageAlt}
                    aspectClass="aspect-[4/3] sm:h-full"
                  />
                </div>
                <div className="sm:col-span-7 min-w-0 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
                      {article.category} &middot; {article.readTime}
                    </div>
                    <h3 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] leading-snug mb-2 group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] line-clamp-2 leading-relaxed">
                      {article.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261]">
                    Read Full Article
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Newsletter */}
      <NewsletterSection />
    </div>
  );
}
