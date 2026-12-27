import {Link} from 'react-router-dom';
import {ArrowRight, Clock} from 'lucide-react';
import {
  CAKE_CATALOG,
  getRelatedCakeRecipesForPath,
  type CakeCatalogEntry,
} from '../data/cakeCatalog';

interface RelatedCakeRecipesSectionProps {
  currentPath: string;
  browseTo?: string;
  browseLabel?: string;
  preferredPaths?: string[];
  limit?: number;
}

export function RelatedCakeRecipesSection({
  currentPath,
  browseTo = '/recipes/category/cakes-baking',
  browseLabel = 'Browse All Cake Recipes',
  preferredPaths = [],
  limit = 6,
}: RelatedCakeRecipesSectionProps) {
  const seen = new Set<string>([currentPath]);
  const selected: CakeCatalogEntry[] = [];

  for (const p of preferredPaths) {
    if (seen.has(p)) continue;
    const match = CAKE_CATALOG.find((c) => c.path === p);
    if (match) {
      seen.add(match.path);
      selected.push(match);
    }
    if (selected.length >= limit) break;
  }

  if (selected.length < limit) {
    const scored = getRelatedCakeRecipesForPath(currentPath, CAKE_CATALOG.length);
    for (const candidate of scored) {
      if (seen.has(candidate.path)) continue;
      seen.add(candidate.path);
      selected.push(candidate);
      if (selected.length >= limit) break;
    }
  }

  return (
    <section id="related-recipes" className="scroll-mt-24 no-print">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EC278F] mb-1">
            More From CRAVE &amp; COOK
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Related Cake Recipes
          </h2>
        </div>
        <Link
          to={browseTo}
          className="text-sm font-bold text-[#76127F] hover:text-[#EC278F] dark:text-[#F9A8D4]"
        >
          {browseLabel} &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {selected.map((cake) => (
          <article
            key={cake.path}
            className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/35"
          >
            <Link to={cake.path} className="block overflow-hidden">
              <img
                src={cake.image}
                alt={cake.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="p-5 flex-1 flex flex-col min-w-0">
              <p className="text-xs font-medium text-[#76127F] dark:text-[#F9A8D4] mb-1.5">
                {cake.subcategoryName}
              </p>
              <h3 className="font-display text-lg font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug mb-2 line-clamp-2">
                <Link
                  to={cake.path}
                  className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors"
                >
                  {cake.title}
                </Link>
              </h3>
              <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2 mb-4 flex-1 leading-relaxed">
                {cake.summary}
              </p>
              <div className="pt-3 border-t border-[#76127F]/10 dark:border-[#5E286D] flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF]">
                  <Clock className="w-3.5 h-3.5 text-[#EC278F]" aria-hidden="true" />
                  {cake.totalMinutes} mins
                </span>
                <Link
                  to={cake.path}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F] dark:text-[#F9A8D4] hover:text-[#76127F] whitespace-nowrap"
                >
                  View Recipe
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
