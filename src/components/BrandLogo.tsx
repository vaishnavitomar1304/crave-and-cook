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
 * Signature CRAVE & COOK Chef Hat SVG Mark
 * Styled with bright pink, soft lavender-white shading, and crisp purple outline.
 */
export function ChefHatMark({className = 'w-8 h-8'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ccHatFill" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F9DDF2" />
          <stop offset="100%" stopColor="#EC278F" />
        </linearGradient>
        <linearGradient id="ccHatBand" x1="18" y1="40" x2="46" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9DDF2" />
          <stop offset="100%" stopColor="#EC278F" />
        </linearGradient>
      </defs>
      <path
        d="M17.5 39C13.6 38 11.4 34.4 12.1 30.4C12.8 26.3 16.3 23.7 20.3 24.2C21.8 18.6 26.4 14.8 32 14.8C37.6 14.8 42.2 18.6 43.7 24.2C47.7 23.7 51.2 26.3 51.9 30.4C52.6 34.4 50.4 38 46.5 39H17.5Z"
        fill="url(#ccHatFill)"
        stroke="#FF6FB9"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect
        x="19.5"
        y="38.5"
        width="25"
        height="11.5"
        rx="3.5"
        fill="url(#ccHatBand)"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
      <path
        d="M25.5 29.5V34.2M32 27.5V34.2M38.5 29.5V34.2"
        stroke="#EC278F"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <path
        d="M25 44.5H39"
        stroke="#4D075B"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Kept as alias for backwards compatibility with any legacy import */
export function WineAmpersandMark(props: {className?: string}) {
  return <ChefHatMark className={props.className} />;
}

export function BrandLogo({variant = 'horizontal', className = ''}: BrandLogoProps) {
  if (variant === 'favicon') {
    return (
      <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cc-header shadow-sm ${className}`}>
        <ChefHatMark className="w-7 h-7" />
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-cc-header shadow-sm ${className}`}
      >
        <ChefHatMark className="w-6 h-6" />
        <span className="font-display text-sm font-extrabold tracking-tight text-white">
          C<span className="text-[#EC278F]">&amp;</span>C
        </span>
      </div>
    );
  }

  if (variant === 'social') {
    return (
      <div
        className={`inline-flex flex-col items-center justify-center w-28 h-28 rounded-3xl bg-cc-header text-white border border-[#EC278F]/40 p-3 shadow-cc-nav ${className}`}
      >
        <ChefHatMark className="w-12 h-12" />
        <span className="font-display text-[10px] tracking-[0.12em] font-extrabold mt-1 text-white">
          CRAVE <span className="text-[#EC278F]">&amp;</span> COOK
        </span>
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <span className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${className}`}>
        <ChefHatMark className="w-6 h-6 min-[360px]:w-7 min-[360px]:h-7 shrink-0 drop-shadow-sm" />
        <span className="font-display text-[14px] min-[360px]:text-[16px] font-extrabold tracking-tight text-white">
          CRAVE <span className="text-[#EC278F]">&amp;</span> COOK
        </span>
      </span>
    );
  }

  if (variant === 'light') {
    return (
      <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
        <ChefHatMark className="w-8 h-8 shrink-0" />
        <span className="font-display text-xl font-extrabold tracking-tight text-[#241426]">
          CRAVE <span className="text-[#EC278F]">&amp;</span> COOK
        </span>
      </span>
    );
  }

  if (variant === 'dark') {
    return (
      <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
        <ChefHatMark className="w-8 h-8 shrink-0 drop-shadow-sm" />
        <span className="font-display text-xl font-extrabold tracking-tight text-white">
          CRAVE <span className="text-[#EC278F]">&amp;</span> COOK
        </span>
      </span>
    );
  }

  // Default horizontal inside purple header
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <ChefHatMark className="w-8 h-8 shrink-0 drop-shadow-sm" />
      <span className="font-display text-xl font-extrabold tracking-tight text-white">
        CRAVE <span className="text-[#EC278F]">&amp;</span> COOK
      </span>
    </span>
  );
}
