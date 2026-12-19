import {Link} from 'react-router-dom';
import {Heart, Clock, Users, ArrowRight} from 'lucide-react';
import {Recipe} from '../data/recipes';
import {FoodImage} from './FoodImage';
import {useFavourites} from '../context/FavouritesContext';

export function RecipeCard({recipe}: {recipe: Recipe}) {
  const {isFavourite, toggleFavourite} = useFavourites();
  const fav = isFavourite(recipe.slug);
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;

  return (
    <article className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md">
      <div className="relative">
        <Link to={`/recipes/${recipe.slug}`} className="block">
          <FoodImage src={recipe.image} alt={recipe.imageAlt} />
        </Link>
        <button
          type="button"
          onClick={() => toggleFavourite(recipe.slug)}
          aria-label={fav ? `Remove ${recipe.title} from favourites` : `Save ${recipe.title} to favourites`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
            fav
              ? 'bg-[#F4A261] text-[#151A17]'
              : 'bg-[#FFF8EF]/90 dark:bg-[#151A17]/85 text-[#354B3C] dark:text-[#FFF7EB] hover:bg-[#F9DFCC]'
          }`}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col min-w-0">
        {/* Clean unboxed metadata */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#79543D] dark:text-[#C8C5B9] mb-2">
          <span>{recipe.cuisine}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{recipe.difficulty}</span>
          {recipe.dietary.length > 0 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="text-[#354B3C] dark:text-[#A9B99A] font-medium">
                {recipe.dietary[0]}
              </span>
            </>
          )}
        </div>

        <h3 className="font-serif-display text-lg font-semibold text-[#354B3C] dark:text-[#FFF7EB] leading-snug mb-2">
          <Link
            to={`/recipes/${recipe.slug}`}
            className="hover:text-[#79543D] dark:hover:text-[#F4A261] transition-colors"
          >
            {recipe.title}
          </Link>
        </h3>

        <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] line-clamp-2 mb-4 flex-1 leading-relaxed">
          {recipe.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#79543D] dark:text-[#C8C5B9] font-mono-tabular mb-3">
          <span>Prep {recipe.prepMinutes}m</span>
          <span aria-hidden="true">&middot;</span>
          <span>Cook {recipe.cookMinutes}m</span>
          {recipe.dietary.length > 1 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="font-sans">{recipe.dietary.slice(1, 3).join(' · ')}</span>
            </>
          )}
        </div>

        <div className="pt-3 border-t border-[#79543D]/10 dark:border-[#A9B99A]/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-[#79543D] dark:text-[#C8C5B9] font-mono-tabular">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {totalMinutes}m
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              {recipe.servings}
            </span>
          </div>

          <Link
            to={`/recipes/${recipe.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline whitespace-nowrap shrink-0"
          >
            View Recipe
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
