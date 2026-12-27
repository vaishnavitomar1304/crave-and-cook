import {Link} from 'react-router-dom';
import {ArrowRight, Clock} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {ARTICLES} from '../data/articles';
import {CAKE_CATALOG, FEATURED_ARTICLE_CAKE_SLUGS, TRENDING_CAKE_SLUGS} from '../data/cakeCatalog';

const FEATURED_MAGAZINE_CAKE_SLUGS = [
  ...FEATURED_ARTICLE_CAKE_SLUGS,
  ...TRENDING_CAKE_SLUGS.slice(0, 4),
];

export function ArticlesPage() {
  const featuredCakeArticles = FEATURED_MAGAZINE_CAKE_SLUGS.map((slug) =>
    CAKE_CATALOG.find((c) => c.slug === slug),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Food Magazine & Featured Baking Guides — CRAVE & COOK"
        description="Explore in-depth homemade cake recipe guides, baking science breakdowns, and step-by-step kitchen features on CRAVE & COOK."
        canonicalPath="/articles"
      />

      <Breadcrumbs items={[{label: 'Articles'}]} />

      <div className="mb-10">
        <p className="text-xs tracking-[0.16em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium mb-2">
          Editorial Journal
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3">
          CRAVE &amp; COOK Magazine
        </h1>
        <p className="text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl leading-relaxed">
          In-depth baking features, tested eggless and classic cake guides, and practical kitchen techniques crafted by Vaishnavi Tomar.
        </p>
      </div>

      {ARTICLES.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link to={`/articles/${article.slug}`}>
                <FoodImage src={article.image} alt={article.imageAlt} />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-2">
                    {article.category} &middot; {article.readTime} &middot; By {article.author}
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-2 leading-snug">
                    <Link
                      to={`/articles/${article.slug}`}
                      className="hover:text-[#795D7B] dark:hover:text-[#EC278F] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-5">
                    {article.subtitle}
                  </p>
                </div>
                <Link
                  to={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#241426] dark:text-[#EC278F] hover:underline"
                >
                  Read Full Feature
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredCakeArticles.map((cake) => (
            <article
              key={cake.slug}
              className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link to={cake.path}>
                <FoodImage src={cake.image} alt={cake.title} />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-2">
                    <span className="font-semibold text-[#76127F] dark:text-[#F9A8D4]">
                      {cake.subcategoryName}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {cake.totalMinutes} mins
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>By Vaishnavi Tomar</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-2 leading-snug">
                    <Link
                      to={cake.path}
                      className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors"
                    >
                      {cake.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-5 line-clamp-3">
                    {cake.summary}
                  </p>
                </div>
                <Link
                  to={cake.path}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC278F] hover:underline"
                >
                  Read Full Recipe Guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
