// Server component — static page hero/header used across sub-pages.
// Background: .bg-hero in globals.css (phone crop < 768px, full image above).
import HeroPreload from '@/components/HeroPreload';

// Titles with a very long single word (e.g. "удовлетвореност") do not fit a phone
// screen at 36px, so they use 30px below 640px. Other titles keep the normal size.
const LONG_WORD = 14;
const titleSizeClass = (title) => {
  const longest = Math.max(0, ...String(title || '').split(/[\s—–-]+/).map((w) => w.length));
  return longest >= LONG_WORD ? 'text-3xl sm:text-4xl' : 'text-4xl max-[359px]:text-3xl';
};

const PageHeader = ({ subtitle, title, description }) => {
  return (
    <section className="relative pt-40 pb-24 bg-cover bg-center bg-hero">
      <HeroPreload />
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/70" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center">
          {subtitle && (
            <span className="text-sm font-semibold text-[#2ED573] uppercase tracking-wider">
              {subtitle}
            </span>
          )}
          <h1 className={`${titleSizeClass(title)} md:text-5xl font-bold text-white mt-3`}>{title}</h1>
          {description && (
            <p className="text-lg text-slate-200 mt-4 max-w-2xl mx-auto">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
