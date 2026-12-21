import {Link, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {AdsterraBanner} from '../components/AdsterraBanner';
import {ARTICLES} from '../data/articles';
import {toAbsoluteImageUrl, toCanonicalUrl} from '../utils/siteConfig';

export function ArticleDetailPage() {
  const {slug} = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead title="Article Not Found" description="Requested article was not found." noIndex />
        <h1 className="font-display text-3xl font-semibold mb-3">Article Not Found</h1>
        <Link
          to="/articles"
          className="px-6 py-3 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold inline-block"
        >
          View All Articles
        </Link>
      </div>
    );
  }

  const articleUrl = toCanonicalUrl(`/articles/${article.slug}`);
  const articleImageUrl = toAbsoluteImageUrl(article.image);

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: article.title,
    description: article.metaDescription,
    ...(articleImageUrl ? {image: [articleImageUrl]} : {}),
    author: {
      '@type': 'Person',
      name: article.author,
    },
    datePublished: article.publishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'CRAVE & COOK',
    },
  };

  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 min-w-0">
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        canonicalPath={`/articles/${article.slug}`}
        ogType="article"
        schema={articleSchema}
      />

      <Breadcrumbs
        items={[
          {label: 'Articles', to: '/articles'},
          {label: article.title},
        ]}
      />

      <header className="mb-8">
        <div className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-3">
          {article.category} &middot; {article.readTime} &middot; By {article.author} &middot; {article.publishedAt}
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] leading-tight mb-4 text-balance">
          {article.title}
        </h1>
        <p className="text-lg text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-6">
          {article.subtitle}
        </p>
        <div className="rounded-2xl overflow-hidden border border-[#76127F]/15 dark:border-[#5E286D]/15">
          <FoodImage
            src={article.image}
            alt={article.imageAlt}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>
      </header>

      {/* Editorial Introduction with Drop Cap */}
      <section className="space-y-4 mb-10 text-base leading-[1.8] text-[#241426] dark:text-[#FDF4FA] max-w-3xl">
        {article.introduction.map((para, i) => (
          <p
            key={i}
            className={
              i === 0
                ? 'first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#EC278F]'
                : ''
            }
          >
            {para}
          </p>
        ))}
      </section>

      {/* Structured Ideas List (Articles 1 & 4) */}
      {article.ideas && (
        <section className="space-y-5 mb-12">
          {article.ideas.map((idea) => (
            <div
              key={idea.number}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#241426] dark:text-[#FDF4FA]">
                  {String(idea.number).padStart(2, '0')}. {idea.title}
                </h2>
                <span className="text-xs font-mono-tabular text-[#795D7B] dark:text-[#EC278F]">
                  {idea.cookTime}
                </span>
              </div>
              <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-3 font-mono-tabular">
                {idea.nutritionEstimate}
              </p>
              <p className="text-sm text-[#241426] dark:text-[#FDF4FA] leading-relaxed mb-3">
                <strong className="font-semibold">Ingredients:</strong>{' '}
                {idea.ingredients.join(', ')}
              </p>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                <strong className="text-[#241426] dark:text-[#FDF4FA] font-semibold">
                  Preparation:
                </strong>{' '}
                {idea.prep}
              </p>
              {idea.tipOrAlternative && (
                <p className="mt-2.5 text-xs text-[#795D7B] dark:text-[#F9A8D4] italic">
                  {idea.tipOrAlternative}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Indian Spices Structured Reference (Article 2) */}
      {article.spices && (
        <section className="space-y-8 mb-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-5">
              Essential Indian Spices &amp; Flavour Profiles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {article.spices.map((sp) => (
                <div
                  key={sp.name}
                  className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-5"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-xl font-semibold text-[#241426] dark:text-[#FDF4FA]">
                      {sp.name}
                    </h3>
                    <span className="text-xs text-[#795D7B] dark:text-[#EC278F] font-medium">
                      {sp.hindiName}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#795D7B] dark:text-[#F9A8D4] mb-2">
                    {sp.flavourProfile}
                  </p>
                  <p className="text-sm text-[#241426] dark:text-[#FDF4FA] leading-relaxed mb-2">
                    {sp.uses}
                  </p>
                  <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
                    <strong>Classic pairings:</strong> {sp.pairings}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {article.spiceBlends && (
            <div>
              <h2 className="font-display text-2xl font-semibold mb-4">
                Signature Spice Combinations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {article.spiceBlends.map((blend) => (
                  <div
                    key={blend.name}
                    className="rounded-2xl bg-[#F9DDF2]/45 dark:bg-[#260E2E] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5"
                  >
                    <h3 className="font-display text-lg font-semibold mb-2">{blend.name}</h3>
                    <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-2">
                      {blend.composition}
                    </p>
                    <p className="text-xs font-medium text-[#241426] dark:text-[#FDF4FA]">
                      Best for: {blend.bestFor}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {article.buyingAndStorage && (
            <div>
              <h2 className="font-display text-2xl font-semibold mb-4">
                Buying &amp; Storage Wisdom
              </h2>
              <div className="space-y-4">
                {article.buyingAndStorage.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-5"
                  >
                    <h3 className="font-display text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Weekly Meal Plan Structured Guide (Article 3) */}
      {article.weeklyGuideSections && (
        <section className="space-y-8 mb-12">
          {article.weeklyGuideSections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241426] dark:text-[#FDF4FA]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}

          {article.sampleWeek && (
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Sample Balanced Vegetarian Weekly Plan
                </h2>
                <Link
                  to="/meal-planner"
                  className="text-xs font-semibold text-[#241426] dark:text-[#EC278F] hover:underline"
                >
                  Open Interactive Meal Planner &rarr;
                </Link>
              </div>
              <div className="w-full max-w-full overflow-x-auto rounded-2xl border border-[#76127F]/15 dark:border-[#5E286D]/15 bg-[#FFFFFF] dark:bg-[#31123B]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F9DDF2]/50 dark:bg-[#260E2E] text-xs uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
                    <tr>
                      <th className="p-3.5 font-semibold">Day</th>
                      <th className="p-3.5 font-semibold">Breakfast</th>
                      <th className="p-3.5 font-semibold">Lunch</th>
                      <th className="p-3.5 font-semibold">Evening Snack</th>
                      <th className="p-3.5 font-semibold">Dinner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#76127F]/12 dark:divide-[#5E286D]/60">
                    {article.sampleWeek.map((row) => (
                      <tr key={row.day}>
                        <td className="p-3.5 font-semibold text-[#241426] dark:text-[#FDF4FA] whitespace-nowrap">
                          {row.day}
                        </td>
                        <td className="p-3.5 text-[#795D7B] dark:text-[#D9BEDF]">{row.breakfast}</td>
                        <td className="p-3.5 text-[#795D7B] dark:text-[#D9BEDF]">{row.lunch}</td>
                        <td className="p-3.5 text-[#795D7B] dark:text-[#D9BEDF]">{row.snack}</td>
                        <td className="p-3.5 text-[#795D7B] dark:text-[#D9BEDF]">{row.dinner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Mid-article Adsterra 300x250 placement (after intro and main article sections) */}
      <AdsterraBanner unit="300x250" placementKey={article.slug} className="my-10" />

      {/* Practical Tips */}
      <section className="rounded-2xl bg-[#D9BEDF]/18 dark:bg-[#260E2E] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-6 mb-10">
        <h2 className="font-display text-2xl font-semibold mb-3">Practical Kitchen Tips</h2>
        <ul className="space-y-2 text-sm text-[#241426] dark:text-[#FDF4FA] leading-relaxed list-disc pl-5">
          {article.practicalTips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-6 mb-10">
        <h2 className="font-display text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {article.faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-sm font-semibold text-[#241426] dark:text-[#FDF4FA] mb-1">
                {faq.question}
              </h3>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Lower-article Adsterra 320x50 placement (near bottom of article) */}
      <AdsterraBanner unit="320x50" placementKey={article.slug} className="mt-8 mb-2" />
    </article>
  );
}
