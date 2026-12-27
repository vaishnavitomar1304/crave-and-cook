import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Search} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {FoodImage} from '../components/FoodImage';
import {COOKING_GUIDES} from '../data/guides';

export function GuidesPage() {
  const [query, setQuery] = useState('');

  const filtered = COOKING_GUIDES.filter((g) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.subcategory.toLowerCase().includes(q) ||
      g.intro.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title={`Cooking Guides — ${COOKING_GUIDES.length} Culinary Technique & Kitchen Foundations`}
        description={`Explore ${COOKING_GUIDES.length} detailed cooking guides on CRAVE & COOK covering ingredient substitutions, healthy eating, nutrition, kitchen equipment, food safety, and meal prep.`}
        canonicalPath="/guides"
      />

      <Breadcrumbs items={[{label: 'Cooking Guides'}]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs tracking-[0.16em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium mb-2">
            {COOKING_GUIDES.length} Essential Handbooks
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3">
            Cooking Guides
          </h1>
          <p className="text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl leading-relaxed">
            Step-by-step culinary knowledge designed to build everyday confidence in the kitchen—from knife safety and heat control to baking precision.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#795D7B] dark:text-[#D9BEDF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cooking guides..."
            aria-label="Search cooking guides"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/20 dark:border-[#5E286D]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((guide) => (
          <Link
            key={guide.slug}
            to={`/guides/${guide.slug}`}
            className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <FoodImage src={guide.image} alt={guide.imageAlt} />
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-2">
                  {guide.subcategory} &middot; {guide.readTime}
                </div>
                <h2 className="font-display text-xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-2 group-hover:text-[#795D7B] dark:group-hover:text-[#EC278F] transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-3 leading-relaxed mb-4">
                  {guide.intro}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#241426] dark:text-[#EC278F]">
                Read Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
