import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {ArrowRight, Clock, Search, X} from 'lucide-react';
import {CATEGORIES} from '../data/categories';
import {getRecipeSuggestions, normalizeText} from '../utils/recipeSearch';

export function GlobalRecipeSearchBar() {
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const recipeSuggestions = useMemo(
    () => getRecipeSuggestions(query, {categorySlug: null, limit: 5}),
    [query],
  );

  const categorySuggestions = useMemo(() => {
    const norm = normalizeText(query);
    if (!norm) return [];
    return CATEGORIES.filter((cat) =>
      normalizeText(`${cat.name} ${cat.slug.replace(/-/g, ' ')} ${cat.shortDesc}`).includes(norm),
    ).slice(0, 3);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const hasDropdown = open && query.trim().length > 0;

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl min-w-0 mb-8">
      <form onSubmit={handleSubmit} className="flex items-stretch gap-2 min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-[#79543D] dark:text-[#C8C5B9] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => {
              if (query.trim()) setOpen(true);
            }}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              setOpen(Boolean(val.trim()));
            }}
            placeholder="Search dishes, recipes or ingredients..."
            aria-label="Global recipe search"
            className="w-full min-w-0 pl-10 pr-9 py-3 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-sm text-[#354B3C] dark:text-[#FFF7EB] placeholder:text-[#79543D]/70 dark:placeholder:text-[#C8C5B9]/65 focus:outline-none focus:ring-2 focus:ring-[#F4A261] focus:border-[#F4A261] shadow-xs transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOpen(false);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#79543D] dark:text-[#C8C5B9] hover:bg-[#F9DFCC]/60 dark:hover:bg-[#151A17] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="px-4 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      {hasDropdown && (
        <div
          role="listbox"
          aria-label="Global search suggestions"
          className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl bg-[#FFFFFF] dark:bg-[#1D251F] border border-[#79543D]/20 dark:border-[#A9B99A]/25 shadow-xl overflow-hidden max-h-[360px] overflow-y-auto"
        >
          {recipeSuggestions.length === 0 && categorySuggestions.length === 0 ? (
            <div className="p-4 text-center">
              <p className="text-sm font-medium text-[#354B3C] dark:text-[#FFF7EB] mb-1">
                No recipes found.
              </p>
              <p className="text-xs text-[#79543D] dark:text-[#C8C5B9]">
                Try another dish name, ingredient or keyword.
              </p>
            </div>
          ) : (
            <div className="p-1.5">
              {recipeSuggestions.length > 0 && (
                <>
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-medium text-[#79543D] dark:text-[#C8C5B9]">
                    Matching Recipes
                  </p>
                  {recipeSuggestions.map((recipe) => (
                    <Link
                      key={recipe.slug}
                      to={`/recipes/${recipe.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-[#FFF8EF] dark:hover:bg-[#242E27] transition-colors"
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.imageAlt}
                        className="w-10 h-10 rounded-lg object-cover shrink-0 bg-[#F9DFCC]/40"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#354B3C] dark:text-[#FFF7EB] truncate">
                          {recipe.title}
                        </p>
                        <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] truncate flex items-center gap-1.5">
                          <span>{recipe.cuisine}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-0.5 font-mono-tabular">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {recipe.prepMinutes + recipe.cookMinutes}m
                          </span>
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#79543D] dark:text-[#F4A261] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </>
              )}

              {categorySuggestions.length > 0 && (
                <div className="mt-1 pt-1 border-t border-[#79543D]/10 dark:border-[#A9B99A]/15">
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-medium text-[#79543D] dark:text-[#C8C5B9]">
                    Matching Categories
                  </p>
                  {categorySuggestions.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/recipes/category/${cat.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-[#FFF8EF] dark:hover:bg-[#242E27] transition-colors text-sm"
                    >
                      <span className="font-medium text-[#354B3C] dark:text-[#FFF7EB] truncate">
                        {cat.name}
                      </span>
                      <span className="text-xs text-[#79543D] dark:text-[#F4A261] shrink-0">
                        Category
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              <Link
                to={`/search?q=${encodeURIComponent(query.trim())}`}
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#242E27] text-xs font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline"
              >
                View all search results for &ldquo;{query.trim()}&rdquo;
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
