import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {KNOWLEDGE_TOPICS} from '../data/knowledge';

export function KnowledgePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Food Knowledge Hub — Ingredients, Oils, Spices & Culinary Science"
        description="Explore 12 Food Knowledge topics on CRAVE & COOK covering fruits, vegetables, grains, pulses, herbs, spices, nuts, dairy, plant-based staples, oils, nutrition, and global cuisines."
        canonicalPath="/knowledge"
      />

      <Breadcrumbs items={[{label: 'Food Knowledge'}]} />

      <div className="mb-10">
        <p className="text-xs tracking-[0.16em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium mb-2">
          Culinary Encyclopedia
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-3">
          Food Knowledge Hub
        </h1>
        <p className="text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl leading-relaxed">
          Understand what goes into your cooking pot—explore flavour chemistry, storage longevity, and pairings across 12 foundational food categories.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {KNOWLEDGE_TOPICS.map((topic, index) => (
          <Link
            key={topic.slug}
            to={`/knowledge/${topic.slug}`}
            className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <div className="text-xs font-mono-tabular text-[#795D7B] dark:text-[#EC278F] mb-2">
                {String(index + 1).padStart(2, '0')}. Ingredient Study
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-2 group-hover:text-[#795D7B] dark:group-hover:text-[#EC278F] transition-colors">
                {topic.title}
              </h2>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed mb-5">
                {topic.tagline}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#241426] dark:text-[#EC278F]">
              Explore Topic
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
