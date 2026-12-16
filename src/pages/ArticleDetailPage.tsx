import {Link, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {ARTICLES} from '../data/articles';

export function ArticleDetailPage() {
  const {slug} = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead title="Article Not Found" description="Requested article was not found." />
        <h1 className="font-serif-display text-3xl font-semibold mb-3">Article Not Found</h1>
        <Link
          to="/articles"
          className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-block"
        >
          View All Articles
        </Link>
      </div>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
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
        <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-3">
          {article.category} &middot; {article.readTime} &middot; By {article.author} &middot; {article.publishedAt}
        </div>
        <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] leading-tight mb-4 text-balance">
          {article.title}
        </h1>
        <p className="text-lg text-[#79543D] dark:text-[#C8C5B9] leading-relaxed mb-6">
          {article.subtitle}
        </p>
        <div className="rounded-2xl overflow-hidden border border-[#79543D]/15 dark:border-[#A9B99A]/15">
          <FoodImage
            src={article.image}
            alt={article.imageAlt}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>
      </header>

      {/* Editorial Introduction with Drop Cap */}
      <section className="space-y-4 mb-10 text-base leading-[1.8] text-[#354B3C] dark:text-[#FFF7EB] max-w-3xl">
        {article.introduction.map((para, i) => (
          <p
            key={i}
            className={
              i === 0
                ? 'first-letter:text-5xl first-letter:font-serif-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#F4A261]'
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
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h2 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                  {String(idea.number).padStart(2, '0')}. {idea.title}
                </h2>
                <span className="text-xs font-mono-tabular text-[#79543D] dark:text-[#F4A261]">
                  {idea.cookTime}
                </span>
              </div>
              <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-3 font-mono-tabular">
                {idea.nutritionEstimate}
              </p>
              <p className="text-sm text-[#354B3C] dark:text-[#FFF7EB] leading-relaxed mb-3">
                <strong className="font-semibold">Ingredients:</strong>{' '}
                {idea.ingredients.join(', ')}
              </p>
              <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
                <strong className="text-[#354B3C] dark:text-[#FFF7EB] font-semibold">
                  Preparation:
                </strong>{' '}
                {idea.prep}
              </p>
              {idea.tipOrAlternative && (
                <p className="mt-2.5 text-xs text-[#79543D] dark:text-[#A9B99A] italic">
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
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold mb-5">
              Essential Indian Spices &amp; Flavour Profiles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {article.spices.map((sp) => (
                <div
                  key={sp.name}
                  className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                      {sp.name}
                    </h3>
                    <span className="text-xs text-[#79543D] dark:text-[#F4A261] font-medium">
                      {sp.hindiName}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#79543D] dark:text-[#A9B99A] mb-2">
                    {sp.flavourProfile}
                  </p>
                  <p className="text-sm text-[#354B3C] dark:text-[#FFF7EB] leading-relaxed mb-2">
                    {sp.uses}
                  </p>
                  <p className="text-xs text-[#79543D] dark:text-[#C8C5B9]">
                    <strong>Classic pairings:</strong> {sp.pairings}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {article.spiceBlends && (
            <div>
              <h2 className="font-serif-display text-2xl font-semibold mb-4">
                Signature Spice Combinations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {article.spiceBlends.map((blend) => (
                  <div
                    key={blend.name}
                    className="rounded-2xl bg-[#F9DFCC]/45 dark:bg-[#1D251F] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-5"
                  >
                    <h3 className="font-serif-display text-lg font-semibold mb-2">{blend.name}</h3>
                    <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
                      {blend.composition}
                    </p>
                    <p className="text-xs font-medium text-[#354B3C] dark:text-[#FFF7EB]">
                      Best for: {blend.bestFor}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {article.buyingAndStorage && (
            <div>
              <h2 className="font-serif-display text-2xl font-semibold mb-4">
                Buying &amp; Storage Wisdom
              </h2>
              <div className="space-y-4">
                {article.buyingAndStorage.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5"
                  >
                    <h3 className="font-serif-display text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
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
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}

          {article.sampleWeek && (
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold">
                  Sample Balanced Vegetarian Weekly Plan
                </h2>
                <Link
                  to="/meal-planner"
                  className="text-xs font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline"
                >
                  Open Interactive Meal Planner &rarr;
                </Link>
              </div>
              <div className="w-full max-w-full overflow-x-auto rounded-2xl border border-[#79543D]/15 dark:border-[#A9B99A]/15 bg-[#FFFFFF] dark:bg-[#242E27]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F9DFCC]/50 dark:bg-[#1D251F] text-xs uppercase tracking-wider text-[#79543D] dark:text-[#C8C5B9]">
                    <tr>
                      <th className="p-3.5 font-semibold">Day</th>
                      <th className="p-3.5 font-semibold">Breakfast</th>
                      <th className="p-3.5 font-semibold">Lunch</th>
                      <th className="p-3.5 font-semibold">Evening Snack</th>
                      <th className="p-3.5 font-semibold">Dinner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#79543D]/10 dark:divide-[#A9B99A]/10">
                    {article.sampleWeek.map((row) => (
                      <tr key={row.day}>
                        <td className="p-3.5 font-semibold text-[#354B3C] dark:text-[#FFF7EB] whitespace-nowrap">
                          {row.day}
                        </td>
                        <td className="p-3.5 text-[#79543D] dark:text-[#C8C5B9]">{row.breakfast}</td>
                        <td className="p-3.5 text-[#79543D] dark:text-[#C8C5B9]">{row.lunch}</td>
                        <td className="p-3.5 text-[#79543D] dark:text-[#C8C5B9]">{row.snack}</td>
                        <td className="p-3.5 text-[#79543D] dark:text-[#C8C5B9]">{row.dinner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Practical Tips */}
      <section className="rounded-2xl bg-[#A9B99A]/18 dark:bg-[#1D251F] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6 mb-10">
        <h2 className="font-serif-display text-2xl font-semibold mb-3">Practical Kitchen Tips</h2>
        <ul className="space-y-2 text-sm text-[#354B3C] dark:text-[#FFF7EB] leading-relaxed list-disc pl-5">
          {article.practicalTips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6 mb-10">
        <h2 className="font-serif-display text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {article.faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-sm font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-1">
                {faq.question}
              </h3>
              <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
