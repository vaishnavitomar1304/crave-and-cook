import React from 'react';
import {Home, ChefHat, LayoutGrid, Calculator, Bookmark} from 'lucide-react';

interface BottomNavigationProps {
  currentPath: string;
  navigate: (to: string) => void;
  favouritesCount: number;
}

const NAV_ITEMS = [
  {label: 'Home', to: '/', icon: Home},
  {label: 'Recipes', to: '/recipes', icon: ChefHat},
  {label: 'Categories', to: '/categories', icon: LayoutGrid},
  {label: 'Tools', to: '/calculators', icon: Calculator},
  {label: 'Saved', to: '/favourites', icon: Bookmark},
] as const;

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentPath,
  navigate,
  favouritesCount,
}) => {
  const isItemActive = (to: string) => {
    if (to === '/') return currentPath === '/';
    return currentPath === to || currentPath.startsWith(`${to}/`);
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-lg lg:hidden"
    >
      <div className="bg-cc-bottom-nav shadow-cc-nav grid grid-cols-5 items-center gap-1 rounded-[28px] border border-white/15 px-2 py-2 backdrop-blur-md">
        {NAV_ITEMS.map(({label, to, icon: Icon}) => {
          const active = isItemActive(to);
          return (
            <button
              key={to}
              type="button"
              onClick={() => navigate(to)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-[22px] px-1 py-2 text-[11px] font-semibold transition-all duration-200 ${
                active
                  ? 'bg-gradient-to-br from-[#EC278F] to-[#A61B89] text-white shadow-[0_8px_18px_-4px_rgba(236,39,143,0.65)]'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="relative flex items-center justify-center">
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                {to === '/favourites' && favouritesCount > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#EC278F] px-1 text-[9px] font-bold text-white ring-2 ring-[#4D075B]">
                    {favouritesCount}
                  </span>
                )}
              </span>
              <span className="truncate leading-none">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
