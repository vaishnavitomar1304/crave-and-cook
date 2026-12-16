import React, {createContext, useContext, useEffect, useState} from 'react';

interface FavouritesContextValue {
  favouriteIds: string[];
  isFavourite: (id: string) => boolean;
  toggleFavourite: (id: string) => void;
  clearFavourites: () => void;
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);

const STORAGE_KEY = 'crave_and_cook_favourites';

export function FavouritesProvider({children}: {children: React.ReactNode}) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favouriteIds]);

  const isFavourite = (id: string) => favouriteIds.includes(id);

  const toggleFavourite = (id: string) => {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const clearFavourites = () => setFavouriteIds([]);

  return (
    <FavouritesContext.Provider
      value={{favouriteIds, isFavourite, toggleFavourite, clearFavourites}}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within FavouritesProvider');
  return ctx;
}
