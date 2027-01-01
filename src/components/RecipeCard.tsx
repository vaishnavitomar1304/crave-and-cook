import {Link} from 'react-router-dom';
import {Heart, Clock, Users, ArrowRight} from 'lucide-react';
import {Recipe} from '../data/recipes';
import {FoodImage} from './FoodImage';
import {useFavourites} from '../context/FavouritesContext';

export function RecipeCard({recipe}: {recipe: Recipe}) {
  const {isFavourite, toggleFavourite} = useFavourites();
  const fav = isFavourite(recipe.slug);
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
  const recipePath = recipe.customPath || `/recipes/${recipe.slug}`;

  return (
    <article className="group rounded-[24px] bg-white dark:bg-[#31123B] border border-[#76127F]/12 dark:border-[#5E286D] shadow-cc-card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#EC278F]/35 hover:shadow-[0_18px_36px_-14px_rgba(118,18,127,0.28)]">
      <div className="relative">
        <Link to={recipePath} className="block">
          <FoodImage src={recipe.image} alt={recipe.imageAlt} />
        </Link>
        <button
          type="button"
          onClick={() => toggleFavourite(recipe.slug)}
          aria-label={fav ? `Remove ${recipe.title} from favourites` : `Save ${recipe.title} to favourites`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-sm ${
            fav
              ? 'bg-[#EC278F] text-white'
              : 'bg-white/90 dark:bg-[#260E2E]/85 text-[#4D075B] dark:text-[#FDF4FA] hover:bg-[#F9DDF2] hover:text-[#EC278F]'
          }`}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#795D7B] dark:text-[#D9BEDF] mb-2">
          <span className="font-medium text-[#76127F] dark:text-[#F9A8D4]">{recipe.cuisine}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{recipe.difficulty}</span>
          {recipe.dietary.length > 0 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="text-[#4D075B] dark:text-[#FDF4FA] font-medium">
                {recipe.dietary[0]}
              </span>
            </>
          )}
        </div>

        <h3 className="font-display text-lg font-bold text-[#241426] dark:text-[#FDF4FA] leading-snug mb-2">
          <Link
            to={recipePath}
            className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors"
          >
            {recipe.title}
          </Link>
        </h3>

        <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] line-clamp-2 mb-4 flex-1 leading-relaxed">
          {recipe.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#795D7B] dark:text-[#D9BEDF] font-mono-tabular mb-3">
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

        <div className="pt-3 border-t border-[#76127F]/10 dark:border-[#5E286D] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-[#795D7B] dark:text-[#D9BEDF] font-mono-tabular">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#EC278F]" aria-hidden="true" />
              {totalMinutes}m
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
              {recipe.servings}
            </span>
          </div>

          <Link
            to={recipePath}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EC278F] dark:text-[#F9A8D4] hover:text-[#76127F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            View Recipe
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
