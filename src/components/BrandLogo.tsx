import React from 'react';

export type LogoVariant =
  | 'horizontal'
  | 'compact'
  | 'mobile'
  | 'light'
  | 'dark'
  | 'social'
  | 'favicon';

interface BrandLogoProps {
  variant?: LogoVariant;
  className?: string;
}

/**
 * Bespoke CRAVE & COOK Sculptural Ampersand SVG Mark
 * The upper counter of the ampersand forms an understated, luxury wine-glass silhouette
 * with a fine stem and base nestled inside the flowing serif curves.
 */
export function WineAmpersandMark({
  className = 'w-9 h-9',
  strokeColor = 'currentColor',
  accentColor = '#F4A261',
  bgFill,
}: {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
  bgFill?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {bgFill && (
        <rect
          width="64"
          height="64"
          rx="14"
          fill={bgFill}
          stroke={accentColor}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      )}
      {/* Sculptural editorial ampersand outer path */}
      <path
        d="M35.8 22.8C35.8 18.1 32.1 14.8 27.8 14.8C23.8 14.8 20.8 17.7 20.8 21.5C20.8 25.4 24.5 28.4 30.1 33.4L40.1 42.3C42.6 39.2 44.3 35.8 44.8 32.4H40.9"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.1 33.4C22.4 36.2 17.4 40 17.4 45.4C17.4 50.4 21.8 53.8 27.6 53.8C32.6 53.8 36.8 51 40.1 42.3L46.2 48.8"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle minimal stemmed wine-glass silhouette integrated inside upper loop */}
      <path
        d="M24.9 18.2H30.7C30.7 21 29.3 22.9 27.8 22.9C26.3 22.9 24.9 21 24.9 18.2Z"
        fill={accentColor}
      />
      <path
        d="M27.8 22.9V27.1M25.5 27.1H30.1"
        stroke={accentColor}
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({variant = 'horizontal', className = ''}: BrandLogoProps) {
  if (variant === 'favicon') {
    return (
      <WineAmpersandMark
        className={className || 'w-10 h-10'}
        strokeColor="#FFF8EF"
        accentColor="#F4A261"
        bgFill="#354B3C"
      />
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#79543D]/20 dark:border-[#A9B99A]/25 bg-[#FFF8EF] dark:bg-[#242E27] ${className}`}
      >
        <span className="font-serif-display text-lg font-bold tracking-tight text-[#354B3C] dark:text-[#FFF7EB]">
          C
        </span>
        <WineAmpersandMark className="w-6 h-6 text-[#354B3C] dark:text-[#FFF7EB]" />
        <span className="font-serif-display text-lg font-bold tracking-tight text-[#354B3C] dark:text-[#FFF7EB]">
          C
        </span>
      </div>
    );
  }

  if (variant === 'social') {
    return (
      <div
        className={`inline-flex flex-col items-center justify-center w-28 h-28 rounded-2xl bg-[#354B3C] text-[#FFF8EF] border border-[#F4A261]/35 p-3 ${className}`}
      >
        <WineAmpersandMark
          className="w-12 h-12"
          strokeColor="#FFF8EF"
          accentColor="#F4A261"
        />
        <span className="font-serif-display text-[10px] tracking-[0.2em] font-semibold mt-1 text-[#FFF8EF]">
          CRAVE &amp; COOK
        </span>
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <span className={`inline-flex items-center gap-1 min-[360px]:gap-1.5 whitespace-nowrap shrink-0 ${className}`}>
        <WineAmpersandMark className="w-5 h-5 min-[360px]:w-6 min-[360px]:h-6 text-[#354B3C] dark:text-[#FFF7EB] shrink-0" />
        <span className="font-serif-display text-[13px] min-[360px]:text-[15px] font-bold tracking-[0.03em] min-[360px]:tracking-[0.05em] text-[#354B3C] dark:text-[#FFF7EB]">
          CRAVE <span className="text-[#F4A261]">&amp;</span> COOK
        </span>
      </span>
    );
  }

  if (variant === 'light') {
    return (
      <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
        <WineAmpersandMark className="w-8 h-8" strokeColor="#354B3C" accentColor="#F4A261" />
        <span className="font-serif-display text-xl font-bold tracking-[0.06em] text-[#354B3C]">
          CRAVE <span className="text-[#79543D] italic">&amp;</span> COOK
        </span>
      </span>
    );
  }

  if (variant === 'dark') {
    return (
      <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
        <WineAmpersandMark className="w-8 h-8" strokeColor="#FFF7EB" accentColor="#F4A261" />
        <span className="font-serif-display text-xl font-bold tracking-[0.06em] text-[#FFF7EB]">
          CRAVE <span className="text-[#F4A261] italic">&amp;</span> COOK
        </span>
      </span>
    );
  }

  // Default: 'horizontal' responsive to light/dark theme
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <WineAmpersandMark className="w-8 h-8 text-[#354B3C] dark:text-[#FFF7EB]" />
      <span className="font-serif-display text-xl font-bold tracking-[0.06em] text-[#354B3C] dark:text-[#FFF7EB]">
        CRAVE <span className="text-[#F4A261] italic font-semibold">&amp;</span> COOK
      </span>
    </span>
  );
}
