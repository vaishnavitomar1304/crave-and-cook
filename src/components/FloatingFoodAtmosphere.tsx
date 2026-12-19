/**
 * Subtle Berry & Mint Floating Atmosphere
 * Renders gentle SVG strawberry, blueberry, and mint accents matched to the purple-pink hero palette.
 * Respects prefers-reduced-motion automatically via index.css rules.
 */
export function FloatingFoodAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Top Left: Soft Berry Cluster */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-slow absolute top-10 left-[3%] w-10 h-10 opacity-35 text-[#F9DDF2]"
        fill="none"
      >
        <circle cx="24" cy="36" r="10" fill="#EC278F" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="38" cy="32" r="9" fill="#9E1E94" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="31" cy="22" r="7" fill="#F9DDF2" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Mid Left: Mint Leaf Sprig */}
      <svg
        viewBox="0 0 64 64"
        className="animate-float-drift absolute bottom-8 left-[6%] w-11 h-11 opacity-30 text-[#C9F0D6]"
        fill="none"
      >
        <path d="M32 52V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 28C22 20 14 23 16 32C18 39 26 37 32 32Z" fill="currentColor" fillOpacity="0.38" />
        <path d="M32 36C42 28 50 32 48 40C46 47 38 45 32 40Z" fill="currentColor" fillOpacity="0.38" />
      </svg>

      {/* Top Center-Right: Floating Blueberry */}
      <svg
        viewBox="0 0 48 48"
        className="animate-float-reverse hidden sm:block absolute top-8 left-[46%] w-7 h-7 opacity-40"
        fill="none"
      >
        <circle cx="24" cy="24" r="14" fill="#6F5BD9" fillOpacity="0.55" stroke="#F9DDF2" strokeWidth="1.5" />
        <path d="M20 18L24 14L28 18" stroke="#F9DDF2" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Subtle Soft Glow Orbs */}
      <div className="absolute -top-14 right-1/4 h-44 w-44 rounded-full bg-[#EC278F]/25 blur-3xl" />
      <div className="absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-[#A61B89]/30 blur-3xl" />
    </div>
  );
}
