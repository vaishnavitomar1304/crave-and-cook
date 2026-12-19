import {Link} from 'react-router-dom';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {BrandLogo} from '../components/BrandLogo';
import {CATEGORIES} from '../data/categories';

export function AboutPage() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Vaishnavi Tomar',
    description: 'Founder of CRAVE & COOK; BA Honours in Philosophy (Final Year).',
    email: 'vaishnavitomar1304@gmail.com',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="About Us — CRAVE & COOK"
        description="Meet Vaishnavi Tomar (BA Honours in Philosophy, Final Year), founder of CRAVE & COOK, and learn the mission, vision, and approach behind the platform."
        canonicalPath="/about"
        schema={personSchema}
      />

      <Breadcrumbs items={[{label: 'About Us'}]} />

      <header className="mb-12">
        <p className="text-xs tracking-[0.16em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium mb-2">
          Our Story &amp; Philosophy
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241426] dark:text-[#FDF4FA] mb-4">
          Welcome to CRAVE &amp; COOK.
        </h1>
        <p className="text-lg text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed max-w-3xl">
          Discover Flavours. Create Cravings. CRAVE &amp; COOK brings together approachable international recipes, thoughtful culinary writing, and practical kitchen tools in one calm, welcoming space.
        </p>
      </header>

      {/* Founder Card */}
      <section className="rounded-3xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-7 sm:p-10 mb-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="shrink-0">
            <BrandLogo variant="social" />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#795D7B] dark:text-[#EC278F] font-medium">
                Founder &amp; Creator
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241426] dark:text-[#FDF4FA]">
                Vaishnavi Tomar
              </h2>
              <p className="text-sm text-[#795D7B] dark:text-[#F9A8D4] font-medium">
                BA Honours in Philosophy — Final Year
              </p>
            </div>
            <p className="text-base text-[#241426] dark:text-[#FDF4FA] leading-relaxed">
              As a final-year BA Honours in Philosophy student, Vaishnavi Tomar founded CRAVE &amp; COOK from a deep curiosity about how everyday rituals—chopping herbs, tempering spices, sharing warm meals, and understanding what nourishes us—bring clarity and joy to daily life.
            </p>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
              Rather than presenting cooking as intimidating or reserved for restaurant kitchens, CRAVE &amp; COOK approaches food with thoughtful inquiry, clear explanations, and practical structure tailored for students, beginners, home cooks, and curious food lovers worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-semibold">Why CRAVE &amp; COOK Exists</h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
            Too many food websites bury simple instructions beneath clutter or scatter conversion tools across dozens of tabs. CRAVE &amp; COOK unites editorial inspiration, ingredient education, weekly planning, and accurate kitchen calculators under one roof.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-semibold">Our Vision</h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
            To create a beautiful global destination where people can discover delicious recipes, learn cooking techniques, explore food knowledge, and use smart kitchen calculators with confidence.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-semibold">Our Approach to Food Information</h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
            We believe in honesty and transparency: ingredient conversions clearly separate weight from volume using real ingredient densities, and nutrition figures are always presented as helpful culinary estimates rather than clinical prescriptions.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D]/15 p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-semibold">What You Can Discover</h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
            Browse {CATEGORIES.length} recipe categories, 15 step-by-step cooking guides, 12 food knowledge encyclopedias, 30 dedicated calculators, and a browser-saved weekly meal planner with automated grocery checklists.
          </p>
        </div>
      </section>

      {/* Brand Identity & Logo Suite */}
      <section className="rounded-3xl bg-[#F9DDF2]/40 dark:bg-[#260E2E] border border-[#76127F]/15 dark:border-[#5E286D]/15 p-7 sm:p-10 mb-10">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-2">
          Brand Identity &amp; Logo Suite
        </h2>
        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mb-6 max-w-2xl leading-relaxed">
          The CRAVE &amp; COOK mark centres on a bespoke sculptural ampersand (&amp;) concealing a subtle stemmed wine-glass silhouette—uniting hospitality, craft, and warmth.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="min-w-0 rounded-2xl bg-[#FDF6FE] p-5 border border-[#76127F]/15 flex flex-col items-center justify-center gap-2">
            <BrandLogo variant="light" />
            <span className="text-[11px] text-[#795D7B]">Light Theme Horizontal</span>
          </div>
          <div className="min-w-0 rounded-2xl bg-[#380744] p-5 border border-[#5E286D]/40 flex flex-col items-center justify-center gap-2">
            <BrandLogo variant="dark" />
            <span className="text-[11px] text-[#D9BEDF]">Dark Theme Horizontal</span>
          </div>
          <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#31123B] p-5 border border-[#76127F]/15 flex flex-wrap items-center justify-around gap-3">
            <div className="flex flex-col items-center gap-1.5">
              <BrandLogo variant="compact" />
              <span className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">Compact</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <BrandLogo variant="favicon" />
              <span className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">Favicon</span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/recipes"
          className="px-6 py-3 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white dark:text-white text-sm font-semibold"
        >
          Explore Recipes
        </Link>
        <Link
          to="/contact"
          className="px-6 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#31123B] border border-[#76127F]/25 dark:border-[#5E286D]/25 text-sm font-semibold"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
