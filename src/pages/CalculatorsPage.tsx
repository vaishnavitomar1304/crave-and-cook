import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Search} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CALCULATORS, CalculatorCategory} from '../data/calculators';

const CATEGORIES: ('All' | CalculatorCategory)[] = [
  'All',
  'Recipe & Scaling',
  'Kitchen Conversions',
  'Nutrition & Health',
  'Baking & Ratios',
  'Budget & Planning',
];

export function CalculatorsPage() {
  const [selectedCat, setSelectedCat] = useState<'All' | CalculatorCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CALCULATORS.filter((c) => {
      const matchCat = selectedCat === 'All' || c.category === selectedCat;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.shortDesc.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCat, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="30 Food Calculators — Kitchen Conversions, Scaling & Nutrition"
        description="Use 30 functional kitchen and nutrition calculators on CRAVE & COOK: recipe scaling, density-based grams to cups, baker's percentages, macros, and meal budgets."
        canonicalPath="/calculators"
      />

      <Breadcrumbs items={[{label: 'Food Calculators'}]} />

      <div className="mb-8">
        <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
          30 Precision Culinary &amp; Nutrition Tools
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-3">
          Food Calculators
        </h1>
        <p className="text-base text-[#79543D] dark:text-[#C8C5B9] max-w-2xl leading-relaxed">
          Transparent formulas for recipe scaling, ingredient-specific density conversions, baking ratios, nutrition estimates, and grocery budgeting.
        </p>
      </div>

      {/* Category Filter Tabs & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 min-w-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]'
                  : 'text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#FFF7EB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 min-w-0">
          <Search className="w-4 h-4 text-[#79543D] dark:text-[#C8C5B9] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a calculator..."
            aria-label="Find a food calculator"
            className="w-full min-w-0 pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((calc) => (
          <Link
            key={calc.slug}
            to={`/calculators/${calc.slug}`}
            className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2.5">
                <span>{calc.category}</span>
                <span className="font-mono-tabular">#{String(calc.number).padStart(2, '0')}</span>
              </div>
              <h2 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2 group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                {calc.name}
              </h2>
              <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed mb-5">
                {calc.shortDesc}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261]">
              Open Tool
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
