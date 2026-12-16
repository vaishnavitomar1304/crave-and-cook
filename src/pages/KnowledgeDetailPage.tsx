import {Link, useParams} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RecipeCard} from '../components/RecipeCard';
import {KNOWLEDGE_TOPICS} from '../data/knowledge';
import {COOKING_GUIDES} from '../data/guides';
import {RECIPES} from '../data/recipes';

export function KnowledgeDetailPage() {
  const {slug} = useParams();
  const topic = KNOWLEDGE_TOPICS.find((t) => t.slug === slug);

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead title="Topic Not Found" description="Requested food knowledge topic was not found." />
        <h1 className="font-serif-display text-3xl font-semibold mb-3">Topic Not Found</h1>
        <Link
          to="/knowledge"
          className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-block"
        >
          Back to Food Knowledge Hub
        </Link>
      </div>
    );
  }

  const relatedGuide = COOKING_GUIDES.find((g) => g.slug === topic.relatedGuideSlug);
  const relatedRecipes = RECIPES.filter((r) => topic.relatedRecipeSlugs.includes(r.slug));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title={`${topic.title} — Food Knowledge & Culinary Profiles`}
        description={topic.overview}
        canonicalPath={`/knowledge/${topic.slug}`}
      />

      <Breadcrumbs
        items={[
          {label: 'Food Knowledge', to: '/knowledge'},
          {label: topic.title},
        ]}
      />

      <header className="mb-10 max-w-3xl">
        <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
          Food Knowledge Hub
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-3">
          {topic.title}
        </h1>
        <p className="text-lg text-[#79543D] dark:text-[#C8C5B9] leading-relaxed mb-4">
          {topic.tagline}
        </p>
        <p className="text-base text-[#354B3C] dark:text-[#FFF7EB] leading-relaxed">
          {topic.overview}
        </p>
      </header>

      {/* Key Takeaways */}
      <section className="rounded-2xl bg-[#F9DFCC]/45 dark:bg-[#1D251F] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6 mb-10">
        <h2 className="font-serif-display text-2xl font-semibold mb-3">Key Kitchen Takeaways</h2>
        <ul className="space-y-2 text-sm text-[#354B3C] dark:text-[#FFF7EB] list-disc pl-5 leading-relaxed">
          {topic.keyTakeaways.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </section>

      {/* Profiles Grid */}
      <section className="mb-12">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold mb-5">
          Core {topic.title} Profiles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {topic.profiles.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6 space-y-3"
            >
              <div>
                <p className="text-xs text-[#79543D] dark:text-[#F4A261] font-medium mb-1">
                  {p.originOrType}
                </p>
                <h3 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                  {p.name}
                </h3>
              </div>
              <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
                <strong className="text-[#354B3C] dark:text-[#FFF7EB]">Profile:</strong>{' '}
                {p.flavourAndNutrition}
              </p>
              <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] leading-relaxed">
                <strong className="text-[#354B3C] dark:text-[#FFF7EB]">Culinary Uses:</strong>{' '}
                {p.culinaryUses}
              </p>
              <p className="text-xs text-[#79543D] dark:text-[#A9B99A] pt-2 border-t border-[#79543D]/10 dark:border-[#A9B99A]/15">
                <strong>Storage:</strong> {p.storageTip}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Guide Banner */}
      {relatedGuide && (
        <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-6 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#79543D] dark:text-[#F4A261] font-medium mb-1">
              Recommended Technique Guide
            </p>
            <h3 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
              {relatedGuide.title}
            </h3>
          </div>
          <Link
            to={`/guides/${relatedGuide.slug}`}
            className="px-5 py-2.5 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            Open Guide
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </section>
      )}

      {/* Related Recipes */}
      {relatedRecipes.length > 0 && (
        <section>
          <h2 className="font-serif-display text-2xl font-semibold mb-5">
            Recipes Featuring {topic.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedRecipes.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
