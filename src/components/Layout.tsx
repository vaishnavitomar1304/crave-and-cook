import React, {useState, useEffect, useRef} from 'react';
import {Link, NavLink, useLocation, useNavigate} from 'react-router-dom';
import {Heart, Menu, Moon, Search, Sun, X, Mail} from 'lucide-react';
import {BrandLogo} from './BrandLogo';
import {useTheme} from '../context/ThemeContext';
import {useFavourites} from '../context/FavouritesContext';

const NAV_ITEMS = [
  {label: 'Home', to: '/'},
  {label: 'Recipes', to: '/recipes'},
  {label: 'Categories', to: '/categories'},
  {label: 'Cooking Guides', to: '/guides'},
  {label: 'Food Calculators', to: '/calculators'},
  {label: 'Meal Planner', to: '/meal-planner'},
  {label: 'Food Knowledge', to: '/knowledge'},
  {label: 'About Us', to: '/about'},
  {label: 'Contact Us', to: '/contact'},
];

const MOBILE_MENU_GROUPS = [
  {
    heading: 'FOOD DISCOVERY',
    links: [
      {label: 'Home', to: '/'},
      {label: 'Recipes', to: '/recipes'},
      {label: 'Categories', to: '/categories'},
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
      {label: 'About Us', to: '/about'},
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
    <div className="w-full max-w-full min-w-0 min-h-screen flex flex-col bg-[#FFF8EF] text-[#354B3C] dark:bg-[#151A17] dark:text-[#FFF7EB] transition-colors duration-200">
      {/* Section 1: Announcement Bar */}
      <div className="w-full max-w-full min-w-0 bg-[#354B3C] dark:bg-[#1D251F] text-[#FFF8EF] text-[11px] sm:text-xs py-2 px-3 sm:px-4 text-center border-b border-[#F4A261]/20 no-print">
        <p className="max-w-7xl mx-auto tracking-wide break-words">
          Welcome to <span className="font-semibold">CRAVE &amp; COOK</span> — Discover Something Delicious Today.
        </p>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full max-w-full min-w-0 bg-[#FFF8EF]/95 dark:bg-[#151A17]/95 backdrop-blur-md border-b border-[#79543D]/15 dark:border-[#A9B99A]/15 no-print">
        <div className="w-full max-w-[1360px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          {/* Logo */}
          <Link
            to="/"
            aria-label="CRAVE & COOK Home"
            className="min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A261] rounded-lg inline-flex items-center"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="horizontal" />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo variant="mobile" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[13px] font-medium min-w-0"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({isActive}) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-[#F4A261] text-[#354B3C] dark:text-[#FFF7EB] font-semibold'
                      : 'border-transparent text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] dark:hover:text-[#FFF7EB] hover:border-[#A9B99A]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setQuickSearchOpen((v) => !v)}
              aria-label="Open global search"
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-xl text-[#354B3C] dark:text-[#FFF7EB] hover:bg-[#F9DFCC]/60 dark:hover:bg-[#242E27] transition-colors cursor-pointer"
            >
              <Search className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
            </button>

            <Link
              to="/favourites"
              aria-label={`Favourite recipes (${favouriteIds.length})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-xl text-[#354B3C] dark:text-[#FFF7EB] hover:bg-[#F9DFCC]/60 dark:hover:bg-[#242E27] transition-colors"
            >
              <Heart className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              {favouriteIds.length > 0 && (
                <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F4A261] text-[#151A17] text-[10px] font-bold flex items-center justify-center font-mono-tabular">
                  {favouriteIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-xl text-[#354B3C] dark:text-[#FFF7EB] hover:bg-[#F9DFCC]/60 dark:hover:bg-[#242E27] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] text-[#F5D77A]" />
              ) : (
                <Moon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-xl text-[#354B3C] dark:text-[#FFF7EB] hover:bg-[#F9DFCC]/60 dark:hover:bg-[#242E27] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Quick Search Dropdown Bar */}
        {quickSearchOpen && (
          <div className="w-full max-w-full border-t border-[#79543D]/15 dark:border-[#A9B99A]/15 bg-[#FFFFFF] dark:bg-[#1D251F] px-3 sm:px-4 py-3">
            <form
              onSubmit={handleQuickSearchSubmit}
              className="w-full max-w-3xl mx-auto flex items-center gap-2 min-w-0"
            >
              <Search className="w-4 h-4 text-[#79543D] dark:text-[#C8C5B9] shrink-0" />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search recipes, spices, calculators, or guides..."
                autoFocus
                className="flex-1 min-w-0 bg-transparent text-sm text-[#354B3C] dark:text-[#FFF7EB] placeholder:text-[#79543D]/60 dark:placeholder:text-[#C8C5B9]/60 focus:outline-none py-1.5"
              />
              <button
                type="submit"
                className="px-3.5 sm:px-4 py-2 rounded-lg bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setQuickSearchOpen(false)}
                aria-label="Close search bar"
                className="p-1.5 sm:p-2 text-[#79543D] dark:text-[#C8C5B9] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Full-Viewport Dark Green Mobile / Tablet Navigation Menu */}
      <div
        aria-hidden={!mobileOpen}
        className={`xl:hidden fixed inset-0 left-0 right-0 w-full max-w-full z-50 bg-[#354B3C] dark:bg-[#1D251F] text-[#FFF8EF] flex flex-col box-border transition-all duration-300 ease-out no-print ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-3 pointer-events-none invisible'
        }`}
      >
        {/* Top Bar Inside Mobile Menu */}
        <div className="w-full max-w-full px-4 sm:px-6 h-16 shrink-0 flex items-center justify-between gap-3 border-b border-[#FFF8EF]/15">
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
            className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-[#FFF8EF] hover:bg-[#FFF8EF]/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Menu Content */}
        <nav
          ref={mobileMenuScrollRef}
          aria-label="Mobile navigation"
          className="flex-1 w-full max-w-full overflow-y-auto overscroll-contain px-5 sm:px-8 py-6 space-y-8"
        >
          {MOBILE_MENU_GROUPS.map((group) => (
            <section key={group.heading} className="space-y-2.5">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F4A261] px-2">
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
                        `block w-full px-3 py-2.5 rounded-xl text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F4A261] text-[#151A17] font-semibold'
                            : 'text-[#FFF8EF]/92 hover:bg-[#FFF8EF]/10 hover:text-[#FFF8EF]'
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

          <div className="pt-5 border-t border-[#FFF8EF]/15 px-2 pb-6 space-y-2">
            <p className="font-serif-display text-sm text-[#FFF8EF]/90">
              Discover Flavours. Create Cravings.
            </p>
            <a
              href="mailto:vaishnavitomar1304@gmail.com"
              className="inline-flex items-center gap-2 text-xs text-[#F4A261] hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              vaishnavitomar1304@gmail.com
            </a>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-full min-w-0">{children}</main>

      {/* Footer */}
      <footer className="w-full max-w-full min-w-0 bg-[#1D251F] text-[#FFF7EB] border-t border-[#A9B99A]/20 mt-20 no-print">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-[#A9B99A]/15">
            {/* Brand Column */}
            <div className="space-y-4 min-w-0">
              <BrandLogo variant="dark" />
              <p className="text-sm text-[#C8C5B9] leading-relaxed max-w-xs">
                Discover Flavours. Create Cravings. An international food magazine, recipe archive, and practical kitchen calculator hub.
              </p>
              <div className="pt-1">
                <a
                  href="mailto:vaishnavitomar1304@gmail.com"
                  className="inline-flex items-center gap-2 text-xs text-[#F4A261] hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  vaishnavitomar1304@gmail.com
                </a>
              </div>
            </div>

            {/* Explore */}
            <div className="min-w-0">
              <h3 className="font-serif-display text-base font-semibold text-[#FFF7EB] mb-4">
                Culinary Discovery
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C8C5B9]">
                <li><Link to="/recipes" className="hover:text-[#F4A261] transition-colors">All Recipes</Link></li>
                <li><Link to="/categories" className="hover:text-[#F4A261] transition-colors">25 Recipe Categories</Link></li>
                <li><Link to="/articles" className="hover:text-[#F4A261] transition-colors">Food Magazine Articles</Link></li>
                <li><Link to="/guides" className="hover:text-[#F4A261] transition-colors">Cooking Guides</Link></li>
                <li><Link to="/knowledge" className="hover:text-[#F4A261] transition-colors">Food Knowledge Hub</Link></li>
              </ul>
            </div>

            {/* Smart Kitchen Tools */}
            <div className="min-w-0">
              <h3 className="font-serif-display text-base font-semibold text-[#FFF7EB] mb-4">
                Smart Kitchen Tools
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C8C5B9]">
                <li><Link to="/calculators" className="hover:text-[#F4A261] transition-colors">All 30 Food Calculators</Link></li>
                <li><Link to="/calculators/grams-to-cups-converter" className="hover:text-[#F4A261] transition-colors">Grams to Cups Converter</Link></li>
                <li><Link to="/calculators/daily-calorie-needs-calculator" className="hover:text-[#F4A261] transition-colors">Daily Calorie Needs</Link></li>
                <li><Link to="/meal-planner" className="hover:text-[#F4A261] transition-colors">Weekly Meal Planner</Link></li>
                <li><Link to="/search" className="hover:text-[#F4A261] transition-colors">Global Search</Link></li>
              </ul>
            </div>

            {/* About & Legal */}
            <div className="min-w-0">
              <h3 className="font-serif-display text-base font-semibold text-[#FFF7EB] mb-4">
                Publication &amp; Trust
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C8C5B9]">
                <li><Link to="/about" className="hover:text-[#F4A261] transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-[#F4A261] transition-colors">Contact Us</Link></li>
                <li><Link to="/favourites" className="hover:text-[#F4A261] transition-colors">Saved Recipes</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#F4A261] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-[#F4A261] transition-colors">Terms &amp; Conditions</Link></li>
                <li><Link to="/disclaimer" className="hover:text-[#F4A261] transition-colors">Nutrition &amp; Recipe Disclaimer</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C8C5B9]">
            <p className="break-words">
              &copy; {new Date().getFullYear()} CRAVE &amp; COOK. Founded by Vaishnavi Tomar. All rights reserved.
            </p>
            <p>
              Your Kitchen. Your Creativity. Your Cravings.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
