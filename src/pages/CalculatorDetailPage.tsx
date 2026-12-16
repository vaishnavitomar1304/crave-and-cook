import {Link, useParams} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CALCULATORS} from '../data/calculators';
import {CalculatorEngine} from '../components/calculators/CalculatorEngine';

export function CalculatorDetailPage({overrideSlug}: {overrideSlug?: string}) {
  const params = useParams();
  const rawSlug = overrideSlug ?? params.slug ?? '';
  // Support clean alias /calculators/calorie-calculator -> calories-calculator
  const resolvedSlug = rawSlug === 'calorie-calculator' ? 'calories-calculator' : rawSlug;
  const calc = CALCULATORS.find((c) => c.slug === resolvedSlug);

  if (!calc) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead title="Calculator Not Found" description="Requested food calculator was not found." />
        <h1 className="font-serif-display text-3xl font-semibold mb-3">Calculator Not Found</h1>
        <Link
          to="/calculators"
          className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-block"
        >
          View All 30 Food Calculators
        </Link>
      </div>
    );
  }

  const related = CALCULATORS.filter(
    (c) => c.slug !== calc.slug && c.category === calc.category,
  ).slice(0, 3);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.name,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    description: calc.metaDescription,
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 min-w-0">
      <SeoHead
        title={calc.seoTitle}
        description={calc.metaDescription}
        canonicalPath={`/calculators/${calc.slug}`}
        schema={webAppSchema}
      />

      <Breadcrumbs
        items={[
          {label: 'Food Calculators', to: '/calculators'},
          {label: calc.name},
        ]}
      />

      <header className="mb-8 min-w-0">
        <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
          {calc.category} &middot; Tool #{String(calc.number).padStart(2, '0')} of 30
        </div>
        <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-3 text-balance">
          {calc.name}
        </h1>
        <p className="text-base text-[#79543D] dark:text-[#C8C5B9] max-w-2xl leading-relaxed">
          {calc.shortDesc}
        </p>
      </header>

      {/* Interactive Calculator Surface */}
      <section className="rounded-3xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-5 sm:p-8 mb-10 min-w-0">
        <CalculatorEngine slug={calc.slug} />
      </section>

      {/* Formula, Assumptions, Sample & Disclaimer */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5 sm:p-6 space-y-3">
          <h2 className="font-serif-display text-xl font-semibold">Formula &amp; Methodology</h2>
          <p className="text-xs font-mono-tabular bg-[#FFF8EF] dark:bg-[#151A17] p-3 rounded-xl border border-[#79543D]/10 dark:border-[#A9B99A]/15 text-[#354B3C] dark:text-[#FFF7EB] break-words">
            {calc.formulaSummary}
          </p>
          <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
            <strong className="text-[#354B3C] dark:text-[#FFF7EB]">Assumptions:</strong>{' '}
            {calc.assumptions}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5 sm:p-6 space-y-3">
          <h2 className="font-serif-display text-xl font-semibold">Sample Calculation &amp; Note</h2>
          <p className="text-sm text-[#354B3C] dark:text-[#FFF7EB] leading-relaxed">
            <strong>Example:</strong> {calc.sampleCalculation}
          </p>
          <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] pt-2 border-t border-[#79543D]/10 dark:border-[#A9B99A]/15 leading-relaxed">
            <strong>Disclaimer:</strong> {calc.disclaimer}
          </p>
        </div>
      </section>

      {/* Related Calculators */}
      {related.length > 0 && (
        <section className="pt-8 border-t border-[#79543D]/12 dark:border-[#A9B99A]/15">
          <h2 className="font-serif-display text-2xl font-semibold mb-4">
            Related {calc.category} Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/calculators/${rel.slug}`}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5 hover:border-[#F4A261] transition-colors"
              >
                <div className="text-xs font-mono-tabular text-[#79543D] dark:text-[#F4A261] mb-1">
                  #{String(rel.number).padStart(2, '0')}
                </div>
                <h3 className="font-serif-display text-lg font-semibold mb-1">{rel.name}</h3>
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
