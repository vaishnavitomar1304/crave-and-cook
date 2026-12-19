import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {ARTICLES} from '../data/articles';

export function ArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Food Magazine Articles — Ideas, Spices & Meal Strategy"
        description="Read original long-form food magazine articles on CRAVE & COOK covering healthy breakfast ideas, Indian spices, weekly meal planning, and 20 quick dinners."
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
          Thoughtful culinary features covering wholesome breakfast habits, Indian spice mastery, sustainable weekly planning, and 20-minute weeknight cooking.
        </p>
      </div>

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
    </div>
  );
}
