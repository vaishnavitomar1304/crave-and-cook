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
        <SeoHead title="Calculator Not Found" description="Requested food calculator was not found." noIndex />
        <h1 className="font-display text-3xl font-semibold mb-3">Calculator Not Found</h1>
        <Link
          to="/calculators"
          className="px-6 py-3 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold inline-block"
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
        <div className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-2">
          {calc.category} &middot; Tool #{String(calc.number).padStart(2, '0')} of 30
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3 text-balance">
          {calc.name}
        </h1>
        <p className="text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl leading-relaxed">
          {calc.shortDesc}
        </p>
      </header>

      {/* Interactive Calculator Surface */}
      <section className="rounded-3xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-5 sm:p-8 mb-10 min-w-0">
        <CalculatorEngine slug={calc.slug} />
      </section>

      {/* Formula, Assumptions, Sample & Disclaimer */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold">Formula &amp; Methodology</h2>
          <p className="text-xs font-mono-tabular bg-[#FDF6FE] dark:bg-[#190920] p-3 rounded-xl border border-[#76127F]/10 dark:border-[#5E286D]/15 text-[#241426] dark:text-[#FDF4FA] break-words">
            {calc.formulaSummary}
          </p>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
            <strong className="text-[#241426] dark:text-[#FDF4FA]">Assumptions:</strong>{' '}
            {calc.assumptions}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold">Sample Calculation &amp; Note</h2>
          <p className="text-sm text-[#241426] dark:text-[#FDF4FA] leading-relaxed">
            <strong>Example:</strong> {calc.sampleCalculation}
          </p>
          <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] pt-2 border-t border-[#76127F]/10 dark:border-[#5E286D]/15 leading-relaxed">
            <strong>Disclaimer:</strong> {calc.disclaimer}
          </p>
        </div>
      </section>

      {/* Related Calculators */}
      {related.length > 0 && (
        <section className="pt-8 border-t border-[#76127F]/12 dark:border-[#5E286D]/15">
          <h2 className="font-display text-2xl font-semibold mb-4">
            Related {calc.category} Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/calculators/${rel.slug}`}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-5 hover:border-[#EC278F] transition-colors"
              >
                <div className="text-xs font-mono-tabular text-[#795D7B] dark:text-[#EC278F] mb-1">
                  #{String(rel.number).padStart(2, '0')}
                </div>
                <h3 className="font-display text-lg font-semibold mb-1">{rel.name}</h3>
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2">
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
