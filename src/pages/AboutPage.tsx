import {Link} from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Cake,
  Calculator,
  ChefHat,
  Globe,
  Heart,
  Lightbulb,
  Mail,
  Scale,
  Sparkles,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {BrandLogo} from '../components/BrandLogo';
import {OFFICIAL_AUTHOR} from '../data/author';
import {SITE_URL, toAbsoluteImageUrl, toCanonicalUrl} from '../utils/siteConfig';

const DISCOVER_ITEMS = [
  {
    title: 'Homemade Recipes',
    description: 'Everyday comfort dishes and kitchen-tested favourites written with clear steps.',
    to: '/recipes',
    icon: Utensils,
  },
  {
    title: 'Baking & Cake Recipes',
    description: 'Soft sponges, eggless bakes, chocolate cakes, fruit cakes, and classic treats.',
    to: '/recipes/category/cakes-baking',
    icon: Cake,
  },
  {
    title: 'Breakfast, Lunch & Dinner Ideas',
    description: 'Balanced meal inspiration organised by time of day and cooking style.',
    to: '/categories',
    icon: UtensilsCrossed,
  },
  {
    title: 'Desserts & Sweet Treats',
    description: 'Indulgent bakes, simple sweets, and celebration-worthy desserts made at home.',
    to: '/recipes/category/desserts',
    icon: Heart,
  },
  {
    title: 'Cooking Guides',
    description: 'Step-by-step kitchen technique walkthroughs to build confidence at the stove.',
    to: '/guides',
    icon: BookOpen,
  },
  {
    title: 'Kitchen Tips',
    description: 'Ingredient fundamentals, storage habits, and practical cooking know-how.',
    to: '/knowledge',
    icon: Lightbulb,
  },
  {
    title: 'Food Calculators',
    description: 'Interactive kitchen tools for scaling recipes, baking pans, and everyday prep.',
    to: '/calculators',
    icon: Calculator,
  },
  {
    title: 'Grams to Cups Converter',
    description: 'Ingredient-specific weight-to-volume conversions for reliable baking accuracy.',
    to: '/calculators/grams-to-cups-converter',
    icon: Scale,
  },
  {
    title: 'Nutrition & Calorie Tools',
    description: 'Helpful daily nutrition, calorie, and meal-planning utilities in one place.',
    to: '/calculators/daily-calorie-needs-calculator',
    icon: ChefHat,
  },
] as const;

export function AboutPage() {
  const aboutCanonicalUrl = toCanonicalUrl(OFFICIAL_AUTHOR.aboutPath);
  const authorPhotoUrl = toAbsoluteImageUrl(OFFICIAL_AUTHOR.photoPath);

  const aboutSchemas: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: OFFICIAL_AUTHOR.websiteName,
      url: OFFICIAL_AUTHOR.websiteUrl,
      email: OFFICIAL_AUTHOR.email,
      description:
        'Discover Flavours. Create Cravings. Homemade recipes, baking inspiration, cooking guides, kitchen tips, and practical food calculators.',
      founder: {
        '@id': `${aboutCanonicalUrl}#author`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${aboutCanonicalUrl}#author`,
      name: OFFICIAL_AUTHOR.name,
      jobTitle: 'Founder, Creator & Editor',
      url: aboutCanonicalUrl,
      email: OFFICIAL_AUTHOR.mailto,
      ...(authorPhotoUrl ? {image: authorPhotoUrl} : {}),
      description:
        "Hi, I'm Vaishnavi Tomar. Sharing my love for food, one recipe at a time! Homemade Recipes, Baking, and Kitchen Tips at CRAVE & COOK.",
      worksFor: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: toCanonicalUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About Us',
          item: aboutCanonicalUrl,
        },
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10 sm:space-y-12">
      <SeoHead
        title="About Us — CRAVE & COOK | Vaishnavi Tomar"
        description="Meet Vaishnavi Tomar, Founder, Creator & Editor of CRAVE & COOK. Discover homemade recipes, baking guides, kitchen tips, and food calculators."
        canonicalPath={OFFICIAL_AUTHOR.aboutPath}
        ogImage={authorPhotoUrl ?? undefined}
        schema={aboutSchemas}
      />

      <Breadcrumbs items={[{label: 'About Us'}]} />

      {/* A. Hero Section */}
      <header className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#380744] via-[#4D075B] to-[#76127F] text-white p-7 sm:p-11 shadow-cc-card border border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EC278F]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#F9A8D4]/15 blur-3xl"
        />

        <div className="relative max-w-3xl space-y-4">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#F9A8D4]">
            About Us
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight text-balance">
            Welcome to CRAVE &amp; COOK
          </h1>
          <p className="font-display text-lg sm:text-xl italic text-[#F9DDF2]">
            {OFFICIAL_AUTHOR.websiteTagline}
          </p>
          <p className="text-base sm:text-lg text-[#F3E1F7] leading-relaxed pt-1">
            Welcome to CRAVE &amp; COOK, a place where delicious recipes, creative cooking and the joy of food come together.
          </p>
        </div>
      </header>

      {/* B. Meet the Founder & Author */}
      <section
        id="author"
        aria-labelledby="meet-founder-heading"
        className="rounded-[32px] bg-white dark:bg-[#31123B] border border-[#76127F]/18 dark:border-[#5E286D]/35 shadow-cc-card overflow-hidden"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#4D075B] via-[#76127F] to-[#EC278F]" />
        <div className="p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Official Author Photograph */}
          <div className="md:col-span-4 flex flex-col items-center">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden ring-4 ring-[#F9DDF2] dark:ring-[#5E286D] shadow-lg bg-[#FDF6FE] dark:bg-[#190920]">
              <img
                src={OFFICIAL_AUTHOR.photoPath}
                alt={OFFICIAL_AUTHOR.photoAlt}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </div>
          </div>

          {/* Author Identity & Verbatim Bio */}
          <div className="md:col-span-8 text-center md:text-left space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC278F] mb-1.5">
                Meet the Founder &amp; Author
              </p>
              <h2
                id="meet-founder-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
              >
                {OFFICIAL_AUTHOR.name}
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#76127F] dark:text-[#F9A8D4] mt-1">
                {OFFICIAL_AUTHOR.role}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/14 dark:border-[#5E286D]/35 p-5 sm:p-6 space-y-1.5 text-sm sm:text-base text-[#241426] dark:text-[#FDF4FA] leading-relaxed">
              {OFFICIAL_AUTHOR.bioLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-1.5">
                <Link
                  to="/recipes"
                  className="font-semibold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors"
                >
                  {OFFICIAL_AUTHOR.bioExploreLine}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. My Story */}
      <section
        aria-labelledby="my-story-heading"
        className="rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/30 p-7 sm:p-10 space-y-5 shadow-cc-card"
      >
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC278F]">
            Behind the Kitchen
          </p>
          <h2
            id="my-story-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
          >
            My Story
          </h2>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-[#3F2A44] dark:text-[#E9D1EE] leading-relaxed">
          <p>
            CRAVE &amp; COOK started from a simple love for cooking at home and the happiness that comes from sharing a warm, homemade meal with the people around you. Whether it is whipping up a soft cake from pantry staples, preparing an everyday Indian breakfast, or trying a comforting baked dish for lunch, I believe great food belongs in every home kitchen.
          </p>
          <p>
            I created this website to bring together dependable homemade recipes, approachable baking ideas, clear step-by-step guides, and practical kitchen tools in one welcoming space. Every recipe and guide shared here is written with real home cooks in mind—focused on honest ingredients, straightforward methods, and helpful kitchen tips you can actually use while cooking.
          </p>
          <p>
            My hope is that whenever you visit CRAVE &amp; COOK, you leave inspired to try something new, feel confident in your kitchen, and enjoy every moment from prepping ingredients to serving the final dish.
          </p>
        </div>
      </section>

      {/* D. What You'll Discover Here */}
      <section aria-labelledby="discover-heading" className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC278F]">
            Explore CRAVE &amp; COOK
          </p>
          <h2
            id="discover-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
          >
            What You&apos;ll Discover Here
          </h2>
          <p className="text-sm sm:text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl">
            From everyday meals and baking favourites to smart kitchen calculators, everything on CRAVE &amp; COOK is organised to help you cook with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {DISCOVER_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-2xl bg-white dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/30 p-5 sm:p-6 hover:border-[#EC278F] hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F9DDF2] dark:bg-[#4D075B] text-[#76127F] dark:text-[#F9A8D4] flex items-center justify-center group-hover:bg-[#EC278F] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#4D075B] dark:text-[#FDF4FA] group-hover:text-[#EC278F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#76127F] dark:text-[#F9A8D4] group-hover:text-[#EC278F] transition-colors pt-1">
                  Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* E. Our Mission */}
      <section
        aria-labelledby="mission-heading"
        className="rounded-[28px] bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/18 dark:border-[#5E286D]/35 p-7 sm:p-10 space-y-4"
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EC278F]">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          Our Purpose
        </div>
        <h2
          id="mission-heading"
          className="font-display text-2xl sm:text-3xl font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
        >
          Our Mission
        </h2>
        <p className="text-sm sm:text-base text-[#3F2A44] dark:text-[#E9D1EE] leading-relaxed">
          Our mission at CRAVE &amp; COOK is to make cooking enjoyable, understandable, and accessible for everyone. Through clearly written recipes, honest ingredient explanations, practical cooking guides, and helpful kitchen calculators, we aim to take the guesswork out of everyday cooking and baking so anyone can create delicious meals at home.
        </p>
      </section>

      {/* F. Contact & Connect */}
      <section
        aria-labelledby="connect-heading"
        className="rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/15 dark:border-[#5E286D]/30 p-7 sm:p-10 shadow-cc-card space-y-6"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC278F]">
            Get in Touch
          </p>
          <h2
            id="connect-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#4D075B] dark:text-[#FDF4FA]"
          >
            Contact &amp; Connect
          </h2>
          <p className="text-sm sm:text-base text-[#795D7B] dark:text-[#D9BEDF] max-w-2xl">
            Have a recipe question, feedback, or suggestion for CRAVE &amp; COOK? Reach out directly by email or through our contact page.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/14 dark:border-[#5E286D]/30 p-5 space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              Official Email
            </p>
            <a
              href={OFFICIAL_AUTHOR.mailto}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#4D075B] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#EC278F] shrink-0" aria-hidden="true" />
              {OFFICIAL_AUTHOR.email}
            </a>
          </div>

          <div className="rounded-2xl bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/14 dark:border-[#5E286D]/30 p-5 space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              Official Website
            </p>
            <a
              href={OFFICIAL_AUTHOR.websiteUrl}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#4D075B] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors break-all"
            >
              <Globe className="w-4 h-4 text-[#EC278F] shrink-0" aria-hidden="true" />
              {OFFICIAL_AUTHOR.websiteUrl}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cc-purple-btn dark:bg-[#EC278F] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FDF6FE] dark:bg-[#260E2E] border border-[#76127F]/25 dark:border-[#5E286D]/40 text-[#4D075B] dark:text-[#FDF4FA] text-sm font-semibold hover:border-[#EC278F] transition-colors"
          >
            Browse All Recipes
          </Link>
        </div>
      </section>

      {/* G. Final Brand Message */}
      <section className="rounded-[32px] bg-gradient-to-r from-[#380744] via-[#4D075B] to-[#76127F] text-white p-8 sm:p-10 text-center flex flex-col items-center gap-4 shadow-cc-card border border-white/15">
        <BrandLogo variant="dark" />
        <p className="font-display text-2xl sm:text-3xl font-semibold text-white">
          {OFFICIAL_AUTHOR.websiteTagline}
        </p>
        <p className="text-xs font-bold tracking-[0.26em] uppercase text-[#F9A8D4]">
          {OFFICIAL_AUTHOR.websiteName}
        </p>
      </section>
    </div>
  );
}
