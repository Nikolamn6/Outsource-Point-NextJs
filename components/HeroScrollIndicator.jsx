'use client';

// The animated scroll-down indicator at the bottom of the home hero.
const HeroScrollIndicator = () => {
  const handleClick = () => {
    document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
      aria-label="Скрол надолу"
    >
      <div className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center p-2 hover:border-white transition-colors">
        <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse" />
      </div>
    </button>
  );
};

export default HeroScrollIndicator;
