import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import type {CategoryItem} from '../data/categories';
import {RECIPES} from '../data/recipes';
import {CircularCategoryCard} from './CircularCategoryCard';

interface CategoryCarouselProps {
  categories: CategoryItem[];
  onSelectCategory: (slug: string) => void;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  categories,
  onSelectCategory,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const countBySlug = useMemo(() => {
    const map = new Map<string, number>();
    for (const cat of categories) {
      map.set(
        cat.slug,
        RECIPES.filter((r) => r.categories.includes(cat.slug)).length,
      );
    }
    return map;
  }, [categories]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const container = trackRef.current;
      if (!container) return;
      const cards = container.querySelectorAll<HTMLElement>('[data-carousel-card]');
      if (!cards.length) return;
      const clamped = ((index % cards.length) + cards.length) % cards.length;
      const targetCard = cards[clamped];
      const left =
        targetCard.offsetLeft - container.clientWidth / 2 + targetCard.offsetWidth / 2;
      container.scrollTo({left: Math.max(0, left), behavior: 'smooth'});
      setActiveIndex(clamped);
    },
    [],
  );

  // Track active card while user swipes or scrolls manually
  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    const handleScroll = () => {
      const cards = Array.from(
        container.querySelectorAll<HTMLElement>('[data-carousel-card]'),
      );
      if (!cards.length) return;
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    container.addEventListener('scroll', handleScroll, {passive: true});
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Gentle auto-sliding carousel respecting hover/touch pause and prefers-reduced-motion
  useEffect(() => {
    if (isPaused || categories.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % categories.length;
        scrollToIndex(next);
        return next;
      });
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused, categories.length, scrollToIndex]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scrollToIndex(activeIndex - 1)}
        aria-label="Previous categories"
        className="absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#76127F]/15 bg-white text-[#4D075B] shadow-lg transition hover:scale-105 hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA] sm:-left-4 sm:h-11 sm:w-11"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Scrollable Track */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-4 sm:gap-5 sm:px-8"
      >
        {categories.map((cat, idx) => (
          <div
            key={cat.slug}
            data-carousel-card
            className="w-[31%] min-w-[132px] max-w-[196px] shrink-0 snap-center sm:w-[22%] md:w-[19%] lg:w-[17%]"
          >
            <CircularCategoryCard
              category={cat}
              recipeCount={countBySlug.get(cat.slug) ?? 0}
              active={idx === activeIndex}
              onClick={() => onSelectCategory(cat.slug)}
              size="md"
              className="h-full w-full"
            />
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollToIndex(activeIndex + 1)}
        aria-label="Next categories"
        className="absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#76127F]/15 bg-white text-[#4D075B] shadow-lg transition hover:scale-105 hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA] sm:-right-4 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Indicator dots */}
      <div className="mt-2 flex items-center justify-center gap-1.5">
        {categories.slice(0, Math.min(categories.length, 10)).map((cat, idx) => {
          const isCurrent = activeIndex % Math.min(categories.length, 10) === idx;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Focus ${cat.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-6 bg-[#EC278F]'
                  : 'w-1.5 bg-[#76127F]/25 hover:bg-[#76127F]/50 dark:bg-white/25'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
