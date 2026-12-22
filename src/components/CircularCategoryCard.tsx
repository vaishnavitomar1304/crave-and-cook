import React from 'react';
import type {CategoryItem} from '../data/categories';
import {CategoryIcon} from './CategoryIcon';

interface CircularCategoryCardProps {
  category: CategoryItem;
  recipeCount: number;
  onClick: () => void;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  showDescription?: boolean;
  hideCount?: boolean;
  className?: string;
}

export const CircularCategoryCard: React.FC<CircularCategoryCardProps> = ({
  category,
  recipeCount,
  onClick,
  size = 'md',
  active = false,
  showDescription = false,
  hideCount = false,
  className = '',
}) => {
  const imageSizeClass =
    size === 'sm'
      ? 'h-20 w-20 sm:h-24 sm:w-24'
      : size === 'lg'
        ? 'h-28 w-28 sm:h-36 sm:w-36'
        : 'h-24 w-24 sm:h-28 sm:w-28';

  const countLabel = `${recipeCount} ${recipeCount === 1 ? 'Recipe' : 'Recipes'}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-center rounded-[26px] border p-3 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC278F] sm:p-4 ${
        active
          ? 'scale-[1.05] border-[#EC278F]/50 bg-gradient-to-b from-white to-[#F9DDF2]/85 shadow-[0_18px_36px_-12px_rgba(118,18,127,0.34)] dark:border-[#EC278F]/60 dark:from-[#3D164A] dark:to-[#290C33]'
          : 'border-[#76127F]/12 bg-white/95 shadow-cc-card hover:-translate-y-1 hover:border-[#EC278F]/40 hover:shadow-[0_16px_32px_-12px_rgba(118,18,127,0.28)] dark:border-[#5E286D] dark:bg-[#31123B]'
      } ${className}`}
    >
      <div className="relative mb-3">
        {/* Outer purple-pink gradient ring + white inner border + circular crop */}
        <div
          className={`ring-cc-category rounded-full p-[3px] shadow-[0_10px_24px_-6px_rgba(118,18,127,0.38)] transition-transform duration-300 group-hover:scale-[1.04] ${
            active ? 'ring-2 ring-[#EC278F]/40 ring-offset-2 ring-offset-white dark:ring-offset-[#31123B]' : ''
          }`}
        >
          <div className={`${imageSizeClass} overflow-hidden rounded-full border-[3px] border-white bg-[#F9DDF2] dark:border-[#260E2E] dark:bg-[#380744]`}>
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              decoding="async"
              className={`h-full w-full rounded-full object-cover object-center transition-transform duration-500 ${
                category.trimBorder
                  ? 'scale-[1.10] group-hover:scale-[1.18]'
                  : 'group-hover:scale-110'
              }`}
            />
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -right-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-md dark:border-[#31123B]"
        >
          <CategoryIcon iconKey={category.iconKey} className="h-3.5 w-3.5" />
        </span>
      </div>

      <h3 className="font-display line-clamp-2 min-h-[2.4em] text-[13px] font-bold leading-snug text-[#241426] group-hover:text-[#76127F] dark:text-[#FDF4FA] dark:group-hover:text-[#F9A8D4] sm:text-sm">
        {category.name}
      </h3>

      {!hideCount && (
        <p className="mt-1 text-[11px] font-semibold text-[#76127F] dark:text-[#F9A8D4]">
          {countLabel}
        </p>
      )}

      {showDescription && (
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#795D7B] dark:text-[#D9BEDF]">
          {category.shortDesc}
        </p>
      )}
    </button>
  );
};
