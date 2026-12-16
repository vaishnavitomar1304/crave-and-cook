import {Link, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {COOKING_GUIDES} from '../data/guides';

export function GuideDetailPage() {
  const {slug} = useParams();
  const guide = COOKING_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead title="Guide Not Found" description="Requested cooking guide was not found." />
        <h1 className="font-serif-display text-3xl font-semibold mb-3">Guide Not Found</h1>
        <Link
          to="/guides"
          className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-block"
        >
          Browse All 15 Cooking Guides
        </Link>
      </div>
    );
  }

  const related = COOKING_GUIDES.filter((g) => guide.relatedSlugs.includes(g.slug));

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: guide.title,
    description: guide.metaDescription,
    step: guide.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text: s,
    })),
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title={guide.seoTitle}
        description={guide.metaDescription}
        canonicalPath={`/guides/${guide.slug}`}
        ogType="article"
        schema={howToSchema}
      />

      <Breadcrumbs
        items={[
          {label: 'Cooking Guides', to: '/guides'},
          {label: guide.subcategory},
        ]}
      />

      <header className="mb-10">
        <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
          {guide.subcategory} &middot; {guide.readTime}
        </div>
        <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] leading-tight mb-4 text-balance">
          {guide.title}
        </h1>
        <p className="text-base sm:text-lg text-[#79543D] dark:text-[#C8C5B9] leading-relaxed max-w-3xl mb-6">
          {guide.intro}
        </p>
        <div className="rounded-2xl overflow-hidden border border-[#79543D]/15 dark:border-[#A9B99A]/15">
          <FoodImage
            src={guide.image}
            alt={guide.imageAlt}
            aspectClass="aspect-[16/9]"
            priority
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
        {/* Table of Contents Sidebar */}
        <aside className="lg:col-span-4 min-w-0">
          <div className="lg:sticky lg:top-24 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-5">
            <h2 className="font-serif-display text-lg font-semibold mb-3">Table of Contents</h2>
            <ul className="space-y-2 text-sm">
              {guide.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#F4A261] transition-colors"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#step-by-step"
                  className="text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#F4A261] transition-colors"
                >
                  Step-by-Step Checklist
                </a>
              </li>
              <li>
                <a
                  href="#guide-tips"
                  className="text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#F4A261] transition-colors"
                >
                  Useful Tips
                </a>
              </li>
              <li>
                <a
                  href="#guide-faqs"
                  className="text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#F4A261] transition-colors"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>
        </aside>

        {/* Guide Main Body */}
        <div className="lg:col-span-8 min-w-0 space-y-10">
          {guide.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-3">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                {sec.heading}
              </h2>
              {sec.body.map((para, i) => (
                <p
                  key={i}
                  className="text-base text-[#79543D] dark:text-[#C8C5B9] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}

          <section id="step-by-step" className="scroll-mt-24">
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold mb-4">
              Step-by-Step Checklist
            </h2>
            <ol className="space-y-4">
              {guide.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex gap-4 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-4"
                >
                  <span className="w-7 h-7 rounded-full bg-[#F9DFCC] dark:bg-[#1D251F] text-[#354B3C] dark:text-[#F4A261] font-mono-tabular text-xs font-semibold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[#354B3C] dark:text-[#FFF7EB] leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="guide-tips"
            className="scroll-mt-24 rounded-2xl bg-[#A9B99A]/18 dark:bg-[#1D251F] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6"
          >
            <h2 className="font-serif-display text-xl font-semibold mb-3">Useful Tips</h2>
            <ul className="space-y-2 text-sm text-[#354B3C] dark:text-[#FFF7EB] list-disc pl-5 leading-relaxed">
              {guide.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </section>

          <section
            id="guide-faqs"
            className="scroll-mt-24 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6"
          >
            <h2 className="font-serif-display text-xl font-semibold mb-4">FAQs</h2>
            <div className="space-y-4">
              {guide.faqs.map((faq) => (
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
        </div>
      </div>

      {/* Related Guides */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#79543D]/12 dark:border-[#A9B99A]/15">
          <h2 className="font-serif-display text-2xl font-semibold mb-5">Related Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/guides/${rel.slug}`}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5 hover:border-[#F4A261] transition-colors"
              >
                <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-1.5">
                  {rel.subcategory}
                </div>
                <h3 className="font-serif-display text-lg font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-1">
                  {rel.title}
                </h3>
                <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] line-clamp-2">
                  {rel.intro}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
