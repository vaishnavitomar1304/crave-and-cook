import {Link} from 'react-router-dom';
import {ArrowRight, CakeSlice, Search} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';

export function GonePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <SeoHead
        title="410 — Page Permanently Removed"
        description="This page has been permanently removed from CRAVE & COOK."
        noIndex
      />

      <div className="rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D] shadow-cc-card px-6 py-12 sm:px-10 sm:py-16">
        <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-[#F9DDF2] dark:bg-[#491956] text-[#76127F] dark:text-[#F9A8D4] flex items-center justify-center">
          <CakeSlice className="w-7 h-7" aria-hidden="true" />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EC278F] mb-2">
          HTTP 410 Gone
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mb-3">
          This Page Has Been Permanently Removed
        </h1>
        <p className="text-sm sm:text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-xl mx-auto leading-relaxed mb-8">
          The recipe, guide, or article you requested is no longer published on CRAVE &amp; COOK. Explore our original homemade cake recipes or search our full kitchen library below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/recipes/category/cakes-baking"
            className="bg-cc-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-sm hover:brightness-105 transition"
          >
            Explore Cake Recipes
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 rounded-full bg-[#FDF6FE] dark:bg-[#190920] border border-[#76127F]/25 dark:border-[#5E286D] px-6 py-3 text-sm font-bold text-[#241426] dark:text-[#FDF4FA] hover:border-[#EC278F] transition"
          >
            <Search className="w-4 h-4 text-[#EC278F]" aria-hidden="true" />
            Browse All Recipes
          </Link>
        </div>
      </div>
    </div>
  );
}
