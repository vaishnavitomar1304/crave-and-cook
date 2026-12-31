import {createContext, useCallback, useContext, useMemo, useState, type ReactNode} from 'react';
import type {LiveAggregateRating} from '../utils/recipeSchema';

interface RecipeRatingContextValue {
  getSummary: (recipeId: string) => LiveAggregateRating | null;
  setSummary: (recipeId: string, summary: LiveAggregateRating) => void;
}

const RecipeRatingContext = createContext<RecipeRatingContextValue>({
  getSummary: () => null,
  setSummary: () => {},
});

export function RecipeRatingProvider({children}: {children: ReactNode}) {
  const [summaries, setSummaries] = useState<Record<string, LiveAggregateRating>>({});

  const setSummary = useCallback((recipeId: string, summary: LiveAggregateRating) => {
    if (!recipeId) return;
    setSummaries((prev) => {
      const existing = prev[recipeId];
      if (
        existing &&
        existing.averageRating === summary.averageRating &&
        existing.ratingCount === summary.ratingCount &&
        existing.reviewCount === summary.reviewCount
      ) {
        return prev;
      }
      return {...prev, [recipeId]: summary};
    });
  }, []);

  const getSummary = useCallback(
    (recipeId: string): LiveAggregateRating | null => {
      if (!recipeId) return null;
      return summaries[recipeId] ?? null;
    },
    [summaries],
  );

  const value = useMemo(() => ({getSummary, setSummary}), [getSummary, setSummary]);

  return <RecipeRatingContext.Provider value={value}>{children}</RecipeRatingContext.Provider>;
}

export function useRecipeRatingContext() {
  return useContext(RecipeRatingContext);
}
