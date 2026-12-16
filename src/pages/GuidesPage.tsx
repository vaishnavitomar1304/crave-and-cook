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
        title="Cooking Guides — 15 Culinary Technique & Kitchen Foundations"
        description="Explore 15 detailed cooking guides on CRAVE & COOK covering cooking basics, baking, food storage, substitutions, food safety, and meal prep."
        canonicalPath="/guides"
      />

      <Breadcrumbs items={[{label: 'Cooking Guides'}]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
            15 Essential Handbooks
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-3">
            Cooking Guides
          </h1>
          <p className="text-base text-[#79543D] dark:text-[#C8C5B9] max-w-2xl leading-relaxed">
            Step-by-step culinary knowledge designed to build everyday confidence in the kitchen—from knife safety and heat control to baking precision.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#79543D] dark:text-[#C8C5B9] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cooking guides..."
            aria-label="Search cooking guides"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((guide) => (
          <Link
            key={guide.slug}
            to={`/guides/${guide.slug}`}
            className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <FoodImage src={guide.image} alt={guide.imageAlt} />
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
                  {guide.subcategory} &middot; {guide.readTime}
                </div>
                <h2 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2 group-hover:text-[#79543D] dark:group-hover:text-[#F4A261] transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] line-clamp-3 leading-relaxed mb-4">
                  {guide.intro}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261]">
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
