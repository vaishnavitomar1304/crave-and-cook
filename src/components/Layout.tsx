import React, {useState, useEffect, useRef} from 'react';
import {Link, NavLink, useLocation, useNavigate} from 'react-router-dom';
import {Heart, Menu, Moon, Search, Sun, X, Mail} from 'lucide-react';
import {BrandLogo} from './BrandLogo';
import {BottomNavigation} from './BottomNavigation';
import {useTheme} from '../context/ThemeContext';
import {useFavourites} from '../context/FavouritesContext';
import {CATEGORIES} from '../data/categories';
import {OFFICIAL_AUTHOR} from '../data/author';

const DESKTOP_NAV_ITEMS = [
  {label: 'Home', to: '/'},
  {label: 'Recipes', to: '/recipes'},
  {label: 'Categories', to: '/categories'},
  {label: 'Guides', to: '/guides'},
  {label: 'Tools', to: '/calculators'},
  {label: 'Meal Planner', to: '/meal-planner'},
  {label: 'Knowledge', to: '/knowledge'},
  {label: 'About Us', to: '/about-us'},
];

const MOBILE_MENU_GROUPS = [
  {
    heading: 'FOOD DISCOVERY',
    links: [
      {label: 'Home', to: '/'},
      {label: 'Recipes', to: '/recipes'},
      {label: `All ${CATEGORIES.length} Categories`, to: '/categories'},
      {label: 'Food Magazine Articles', to: '/articles'},
      {label: 'Cooking Guides', to: '/guides'},
      {label: 'Food Knowledge Hub', to: '/knowledge'},
    ],
  },
  {
    heading: 'SMART KITCHEN TOOLS',
    links: [
      {label: 'All 30 Food Calculators', to: '/calculators'},
      {label: 'Grams to Cups Converter', to: '/calculators/grams-to-cups-converter'},
      {label: 'Daily Calorie Needs', to: '/calculators/daily-calorie-needs-calculator'},
      {label: 'Weekly Meal Planner', to: '/meal-planner'},
      {label: 'Global Search', to: '/search'},
    ],
  },
  {
    heading: 'PUBLICATION & TRUST',
    links: [
      {label: 'About Us', to: '/about-us'},
      {label: 'Contact Us', to: '/contact'},
      {label: 'Saved Recipes', to: '/favourites'},
      {label: 'Privacy Policy', to: '/privacy-policy'},
      {label: 'Terms & Conditions', to: '/terms'},
      {label: 'Nutrition & Recipe Disclaimer', to: '/disclaimer'},
    ],
  },
];

export function Layout({children}: {children: React.ReactNode}) {
  const {theme, toggleTheme} = useTheme();
  const {favouriteIds} = useFavourites();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const mobileMenuScrollRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setQuickSearchOpen(false);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (mobileMenuScrollRef.current) {
      mobileMenuScrollRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    setQuickSearchOpen(false);
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <div className="w-full max-w-full min-w-0 min-h-screen flex flex-col bg-[#F5E8F7] text-[#241426] dark:bg-[#190920] dark:text-[#FDF4FA] transition-colors duration-200">
      {/* Floating Rounded Purple Gradient Sticky Header */}
      <header className="sticky top-0 z-40 w-full max-w-full min-w-0 px-3 pt-2.5 sm:px-5 sm:pt-3 no-print">
        <div className="bg-cc-header shadow-cc-nav mx-auto w-full max-w-[1360px] rounded-[24px] sm:rounded-[28px] border border-white/15 px-2.5 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2 min-w-0">
          {/* Left: Hamburger (mobile/tablet) + Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              aria-label="CRAVE & COOK Home"
              className="min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC278F] rounded-xl inline-flex items-center"
            >
              <span className="hidden sm:inline-flex">
                <BrandLogo variant="horizontal" />
              </span>
              <span className="inline-flex sm:hidden">
                <BrandLogo variant="mobile" />
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-1.5 2xl:gap-2 text-[13px] font-semibold min-w-0"
          >
            {DESKTOP_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({isActive}) =>
                  `whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full transition-all duration-150 ${
                    isActive
                      ? 'bg-[#EC278F] text-white shadow-[0_6px_14px_-4px_rgba(236,39,143,0.65)]'
                      : 'text-white/90 hover:bg-white/12 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Circular Utility Icons (Search, Favourites, Dark Mode) */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setQuickSearchOpen((v) => !v)}
              aria-label="Open global search"
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-white/12 hover:bg-white/22 text-white border border-white/15 transition-colors cursor-pointer"
            >
              <Search className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px]" />
            </button>

            <Link
              to="/favourites"
              aria-label={`Favourite recipes (${favouriteIds.length})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-white/12 hover:bg-white/22 text-white border border-white/15 transition-colors"
            >
              <Heart className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px]" />
              {favouriteIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#EC278F] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#4D075B] font-mono-tabular">
                  {favouriteIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-white/12 hover:bg-white/22 text-white border border-white/15 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px] text-[#F9DDF2]" />
              ) : (
                <Moon className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px]" />
              )}
            </button>
          </div>
        </div>

        {/* Quick Search Dropdown Bar */}
        {quickSearchOpen && (
          <div className="mx-auto mt-2 w-full max-w-[1360px] rounded-2xl border border-[#76127F]/20 bg-white dark:bg-[#260E2E] dark:border-[#5E286D] shadow-xl px-3 sm:px-4 py-3 animate-fade-up">
            <form
              onSubmit={handleQuickSearchSubmit}
              className="w-full max-w-3xl mx-auto flex items-center gap-2 min-w-0"
            >
              <Search className="w-4 h-4 text-[#76127F] dark:text-[#F9A8D4] shrink-0" />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search dishes, recipes, ingredients or calculators..."
                autoFocus
                className="flex-1 min-w-0 bg-transparent text-sm text-[#241426] dark:text-[#FDF4FA] placeholder:text-[#795D7B] dark:placeholder:text-[#D9BEDF]/70 focus:outline-none py-1.5"
              />
              <button
                type="submit"
                className="bg-cc-cta px-4 py-2 rounded-full text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer shadow-sm hover:opacity-95"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setQuickSearchOpen(false)}
                aria-label="Close search bar"
                className="p-1.5 sm:p-2 text-[#795D7B] dark:text-[#D9BEDF] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Full-Viewport Dark Plum Mobile / Tablet Slide-Out Menu */}
      <div
        aria-hidden={!mobileOpen}
        className={`xl:hidden fixed inset-0 left-0 right-0 w-full max-w-full z-50 bg-gradient-to-b from-[#380744] via-[#4D075B] to-[#260E2E] text-white flex flex-col box-border transition-all duration-300 ease-out no-print ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-3 pointer-events-none invisible'
        }`}
      >
        <div className="w-full max-w-full px-4 sm:px-6 h-16 shrink-0 flex items-center justify-between gap-3 border-b border-white/15">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label="CRAVE & COOK Home"
            className="min-w-0 shrink inline-flex items-center"
          >
            <BrandLogo variant="dark" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav
          ref={mobileMenuScrollRef}
          aria-label="Mobile navigation"
          className="flex-1 w-full max-w-full overflow-y-auto overscroll-contain px-5 sm:px-8 py-6 space-y-8"
        >
          {MOBILE_MENU_GROUPS.map((group) => (
            <section key={group.heading} className="space-y-2.5">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F9A8D4] px-2">
                {group.heading}
              </p>
              <ul className="space-y-1">
                {group.links.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({isActive}) =>
                        `block w-full px-3.5 py-2.5 rounded-2xl text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EC278F] text-white font-bold shadow-md'
                            : 'text-white/90 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className="pt-5 border-t border-white/15 px-2 pb-10 space-y-2">
            <p className="font-display text-sm font-semibold text-white">
              Discover Flavours. Create Cravings.
            </p>
            <a
              href={OFFICIAL_AUTHOR.mailto}
              className="inline-flex items-center gap-2 text-xs text-[#F9A8D4] hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              {OFFICIAL_AUTHOR.email}
            </a>
          </div>
        </nav>
      </div>

      {/* Main Content (includes bottom safe spacing for mobile bottom nav) */}
      <main className="flex-1 w-full max-w-full min-w-0 pb-24 lg:pb-0">{children}</main>

      {/* Footer */}
      <footer className="w-full max-w-full min-w-0 bg-gradient-to-br from-[#380744] via-[#4D075B] to-[#260E2E] text-[#FDF4FA] border-t border-[#EC278F]/25 mt-14 pb-24 lg:pb-0 no-print">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-white/15">
            <div className="space-y-4 min-w-0">
              <BrandLogo variant="dark" />
              <p className="text-sm text-[#E9D1EE] leading-relaxed max-w-xs">
                Discover Flavours. Create Cravings. An international food magazine, recipe discovery platform, and smart kitchen calculator hub.
              </p>
              <div className="pt-1 space-y-1">
                <p className="text-[11px] uppercase tracking-wider text-[#F9DDF2]/80 font-semibold">
                  Official Email
                </p>
                <a
                  href={OFFICIAL_AUTHOR.mailto}
                  className="inline-flex items-center gap-2 text-xs text-[#F9A8D4] hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  {OFFICIAL_AUTHOR.email}
                </a>
              </div>
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-white mb-4">
                Culinary Discovery
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E9D1EE]">
                <li><Link to="/recipes" className="hover:text-[#F9A8D4] transition-colors">All Recipes</Link></li>
                <li><Link to="/categories" className="hover:text-[#F9A8D4] transition-colors">{CATEGORIES.length} Recipe Categories</Link></li>
                <li><Link to="/articles" className="hover:text-[#F9A8D4] transition-colors">Food Magazine Articles</Link></li>
                <li><Link to="/guides" className="hover:text-[#F9A8D4] transition-colors">Cooking Guides</Link></li>
                <li><Link to="/knowledge" className="hover:text-[#F9A8D4] transition-colors">Food Knowledge Hub</Link></li>
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-white mb-4">
                Smart Kitchen Tools
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E9D1EE]">
                <li><Link to="/calculators" className="hover:text-[#F9A8D4] transition-colors">All 30 Food Calculators</Link></li>
                <li><Link to="/calculators/grams-to-cups-converter" className="hover:text-[#F9A8D4] transition-colors">Grams to Cups Converter</Link></li>
                <li><Link to="/calculators/daily-calorie-needs-calculator" className="hover:text-[#F9A8D4] transition-colors">Daily Calorie Needs</Link></li>
                <li><Link to="/meal-planner" className="hover:text-[#F9A8D4] transition-colors">Weekly Meal Planner</Link></li>
                <li><Link to="/search" className="hover:text-[#F9A8D4] transition-colors">Global Search</Link></li>
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-white mb-4">
                Publication &amp; Trust
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E9D1EE]">
                <li><Link to="/about-us" className="hover:text-[#F9A8D4] transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-[#F9A8D4] transition-colors">Contact Us</Link></li>
                <li><Link to="/favourites" className="hover:text-[#F9A8D4] transition-colors">Saved Recipes</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#F9A8D4] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-[#F9A8D4] transition-colors">Terms &amp; Conditions</Link></li>
                <li><Link to="/disclaimer" className="hover:text-[#F9A8D4] transition-colors">Nutrition &amp; Recipe Disclaimer</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9D1EE]">
            <p className="break-words">
              &copy; {new Date().getFullYear()} CRAVE &amp; COOK. Founded by Vaishnavi Tomar. All rights reserved.
            </p>
            <p>
              Your Kitchen. Your Creativity. Your Cravings.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile / Tablet Floating Purple Bottom Navigation */}
      <BottomNavigation
        currentPath={location.pathname}
        navigate={navigate}
        favouritesCount={favouriteIds.length}
      />
    </div>
  );
}
