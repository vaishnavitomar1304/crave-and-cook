import {Link} from 'react-router-dom';
import {Heart} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RecipeCard} from '../components/RecipeCard';
import {useFavourites} from '../context/FavouritesContext';
import {RECIPES} from '../data/recipes';

export function FavouritesPage() {
  const {favouriteIds, clearFavourites} = useFavourites();
  const savedRecipes = RECIPES.filter((r) => favouriteIds.includes(r.slug));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <SeoHead
        title="Saved Favourite Recipes"
        description="Your personally bookmarked recipes saved locally on CRAVE & COOK."
        canonicalPath="/favourites"
        noIndex
      />

      <Breadcrumbs items={[{label: 'Favourites'}]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
            Personal Cookbook
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
            Favourite Recipes
          </h1>
        </div>
        {savedRecipes.length > 0 && (
          <button
            type="button"
            onClick={clearFavourites}
            className="px-4 py-2 rounded-xl border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-xs font-semibold text-[#79543D] dark:text-[#C8C5B9] cursor-pointer"
          >
            Clear All Saved
          </button>
        )}
      </div>

      {savedRecipes.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-12 text-center max-w-xl mx-auto">
          <Heart className="w-8 h-8 text-[#F4A261] mx-auto mb-3" />
          <h2 className="font-serif-display text-2xl font-semibold mb-2">
            No saved recipes yet
          </h2>
          <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] mb-6 leading-relaxed">
            Tap the heart icon on any CRAVE &amp; COOK recipe to save it here for quick kitchen reference.
          </p>
          <Link
            to="/recipes"
            className="px-6 py-3 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-sm font-semibold inline-block"
          >
            Explore Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedRecipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
