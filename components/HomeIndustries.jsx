import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_PAGES } from '@/data/servicePages';
import { CALL_CENTER_INDUSTRIES, CHAT_INDUSTRIES } from '@/data/industriesData';

const GROUPS = [
  { service: SERVICE_PAGES.callCenter, items: CALL_CENTER_INDUSTRIES },
  { service: SERVICE_PAGES.chat, items: CHAT_INDUSTRIES },
];

// Home page band: industries for each service, every chip links to the
// industries section of the matching service page (server component).
const HomeIndustries = () => (
  <section
    className="py-16 md:py-24 bg-gradient-to-br from-[#2E4A91] to-[#1f3366]"
    data-testid="home-industries"
  >
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center mb-12">
        <span className="text-sm font-semibold text-[#2ED573] uppercase tracking-wider">Подходящи индустрии</span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 text-balance">
          За кои индустрии са подходящи нашите услуги
        </h2>
        <p className="text-lg text-white/80 mt-6 max-w-3xl mx-auto leading-relaxed">
          Кол-център услугите и управлението на чат канали са подходящи за всеки бизнес, който общува
          ежедневно с много клиенти. Изберете индустрия, за да видите как можем да помогнем.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {GROUPS.map(({ service, items }) => {
          const { Icon } = service;
          return (
            <article
              key={service.href}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 flex flex-col"
              data-testid={`home-industries-${service.href.replace(/\//g, '')}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#2ED573]" aria-hidden="true" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  <Link href={service.href} className="hover:text-[#2ED573] transition-colors">
                    {service.title}
                  </Link>
                </h3>
              </div>

              <ul className="flex flex-wrap gap-3 mb-8">
                {items.map(({ Icon: IndustryIcon, title }) => (
                  <li key={title}>
                    <Link
                      href={`${service.href}#industrii`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 hover:border-white/30"
                    >
                      <IndustryIcon className="w-4 h-4 text-[#2ED573]" aria-hidden="true" />
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={service.href}
                className="mt-auto inline-flex items-center gap-2 font-semibold text-[#2ED573] hover:text-white transition-colors"
              >
                Научете повече за {service.title.toLowerCase()} <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default HomeIndustries;
