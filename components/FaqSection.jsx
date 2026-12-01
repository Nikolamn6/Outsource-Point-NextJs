import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { faqJsonLd } from '@/data/seoData';

// FAQ section (server component). Uses native <details>/<summary>, so every
// answer is present in the static HTML for Google, with no JavaScript needed.
// Emits matching FAQPage JSON-LD built from the same items.
const FaqSection = ({ path, title, intro, items = [], className = 'bg-white' }) => {
  if (!items.length) return null;

  return (
    <section id="vaprosi" className={`section-padding scroll-mt-24 ${className}`} data-testid="faq-section">
      <JsonLd data={faqJsonLd(path, items)} />
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-[#2ED573] uppercase tracking-wider">Въпроси и отговори</span>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl mt-3 section-title-center text-balance">
            {title}
          </h2>
          {intro && <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto leading-relaxed">{intro}</p>}
        </div>

        <div className="space-y-4">
          {items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group rounded-2xl border border-slate-200 bg-white transition-shadow open:border-[#2E4A91]/30 open:shadow-md"
              data-testid={`faq-item-${i}`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold text-[#2E4A91] leading-snug">{item.q}</h3>
                <span
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#2ED573]/10 text-[#2ED573] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                >
                  <ChevronDown className="h-5 w-5" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>

        <p className="text-center text-slate-600 mt-10">
          Не намерихте отговор на въпроса си?{' '}
          <Link href="/kontakti/" className="font-semibold text-[#2E4A91] hover:text-[#2ED573] transition-colors">
            Свържете се с нас
          </Link>
        </p>
      </div>
    </section>
  );
};

export default FaqSection;
