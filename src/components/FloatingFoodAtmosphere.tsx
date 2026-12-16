/**
 * Subtle Botanical & Culinary Floating Atmosphere
 * Renders gentle SVG citrus, berries, avocado, and mint illustrations
 * with soft CSS float animations and full prefers-reduced-motion support.
 */
export function FloatingFoodAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Top Left: Citrus Orange Slice */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-slow absolute top-14 left-[4%] w-12 h-12 opacity-45 dark:opacity-25 text-[#F4A261]"
        fill="none"
      >
        <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="19" fill="currentColor" fillOpacity="0.18" />
        <path d="M32 13V51M13 32H51M19 19L45 45M45 19L19 45" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Upper Right: Lemon Wedge */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-reverse absolute top-24 right-[6%] w-11 h-11 opacity-50 dark:opacity-25 text-[#F5D77A]"
        fill="none"
      >
        <path
          d="M12 36C12 22 24 14 40 16C48 17 52 24 52 34C52 46 38 52 24 50C15 48 12 42 12 36Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="#79543D"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <path d="M22 33L42 29M30 22L34 44" stroke="#79543D" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Mid Left: Mint Sprig */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-drift absolute top-[48%] left-[2%] w-12 h-12 opacity-45 dark:opacity-25 text-[#A9B99A]"
        fill="none"
      >
        <path d="M32 54V14" stroke="#354B3C" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 22C22 14 14 18 16 26C18 33 26 32 32 26Z" fill="currentColor" fillOpacity="0.45" />
        <path d="M32 32C42 24 50 28 48 36C46 43 38 42 32 36Z" fill="currentColor" fillOpacity="0.45" />
        <path d="M32 14C28 7 36 7 32 14Z" fill="currentColor" fillOpacity="0.55" />
      </svg>

      {/* Lower Right: Avocado Silhouette */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-slow absolute bottom-20 right-[4%] w-12 h-12 opacity-40 dark:opacity-20 text-[#354B3C] dark:text-[#A9B99A]"
        fill="none"
      >
        <path
          d="M32 10C24 10 17 24 17 37C17 47 23.5 54 32 54C40.5 54 47 47 47 37C47 24 40 10 32 10Z"
          fill="#A9B99A"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <circle cx="32" cy="40" r="6.5" fill="#79543D" fillOpacity="0.45" />
      </svg>

      {/* Mid Right: Strawberry Outline */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-reverse hidden lg:block absolute top-[58%] right-[12%] w-9 h-9 opacity-40 dark:opacity-20 text-[#F4A261]"
        fill="none"
      >
        <path
          d="M32 52C22 46 16 36 18 25C19 19 25 18 32 18C39 18 45 19 46 25C48 36 42 46 32 52Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M25 16L32 12L39 16" stroke="#354B3C" strokeOpacity="0.5" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}
