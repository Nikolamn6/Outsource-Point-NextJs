import { PhoneIncoming, PhoneOutgoing, CheckCircle } from 'lucide-react';
import SiteLayout from '@/components/layout/SiteLayout';
import PageHeader from '@/components/layout/PageHeader';
import JsonLd from '@/components/JsonLd';
import CertificationsStrip from '@/components/CertificationsStrip';
import ServicesCta from '@/components/ServicesCta';
import IndustriesSection from '@/components/IndustriesSection';
import RelatedServices from '@/components/RelatedServices';
import FaqSection from '@/components/FaqSection';
import { CALL_CENTER_FAQ } from '@/data/faqData';
import { SERVICE_PAGES } from '@/data/servicePages';
import { CALL_CENTER_INDUSTRIES } from '@/data/industriesData';
import { buildMetadata, breadcrumbJsonLd, serviceJsonLd } from '@/data/seoData';
import { SERVICES } from '@/data/siteData';

const PATH = '/kol-tsentar-uslugi/';

export const metadata = buildMetadata({ path: PATH });

export default function CallCenterServicesPage() {
  return (
    <SiteLayout>
      <JsonLd data={breadcrumbJsonLd(PATH, 'Кол-Център услуги')} />
      <JsonLd data={serviceJsonLd(PATH, {
            serviceType: 'Call center outsourcing',
            audiences: CALL_CENTER_INDUSTRIES.map((i) => i.title),
          })} />

      <PageHeader
        subtitle="Услуги"
        title="Кол-Център услуги"
        description="Входящи и изходящи линии, денонощна поддръжка, търговски кампании и проучвания."
      />

      <section className="section-padding bg-white" data-testid="call-center-services">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-16">
            {/* Text + image on top, centered */}
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Компанията ни е тясно специализирана в предоставянето на Кол-център услуги и обслужването на крайни клиенти през този комуникационен канал. Имаме дългогодишен опит във всякакъв тип кампании за обслужване на клиенти, като най-много опит имаме в тези от търговски, маркетингов и аналитичен характер.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Също така, имаме и голям опит в управлението на входящата &quot;1st line&quot; комуникация, като технически запитвания, оплаквания и обратни връзка и тн.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Подобен тип услуга е подходяща за компании работещи с голям брой клиентска база и крайни клиенти, с които имат комуникация на дневна база. Чрез нас можете да оптимизирате този разход и да дадете добавена стойност на много звена във Вашата компания.
              </p>

              <img
                src="/services-call-center.webp"
                srcSet="/services-call-center-800.webp 800w, /services-call-center.webp 1536w"
                sizes="(min-width: 768px) 768px, 100vw"
                alt="Оператор в кол център обслужва крайни клиенти"
                width={800}
                height={533}
                loading="lazy"
                decoding="async"
                className="rounded-2xl shadow-lg w-full max-w-3xl h-auto mx-auto"
              />
            </div>

            {/* Service cards below: one row on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Inbound */}
              <div className="bg-slate-50 rounded-2xl p-6 lg:p-8 border-2 border-[#2E4A91]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#2ED573]/10 flex items-center justify-center">
                    <PhoneIncoming className="w-5 h-5 text-[#2ED573]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#2E4A91]">Входяща линия</h2>
                </div>
                <ul className="space-y-3">
                  {SERVICES.inbound.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <CheckCircle className="w-5 h-5 text-[#2ED573] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outbound */}
              <div className="bg-slate-50 rounded-2xl p-6 lg:p-8 border-2 border-[#2E4A91]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#2E4A91]/10 flex items-center justify-center">
                    <PhoneOutgoing className="w-5 h-5 text-[#2E4A91]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#2E4A91]">Изходяща линия</h2>
                </div>
                <ul className="space-y-3">
                  {SERVICES.outbound.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <CheckCircle className="w-5 h-5 text-[#2ED573] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Voice Messages */}
              <div className="bg-gradient-to-br from-[#2E4A91] to-[#243b75] rounded-2xl p-6 lg:p-8 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <PhoneOutgoing className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold">{SERVICES.voiceMessages.title}</h2>
                </div>
                <p className="text-white/90 leading-relaxed">{SERVICES.voiceMessages.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <IndustriesSection
        label="Подходящи индустрии"
        title="За кого са подходящи кол-център услугите"
        intro="Кол-център услугите са подходящи за всеки бизнес, в който ежедневната комуникация с клиенти е ключова. Ето някои от индустриите, в които те носят най-голяма стойност."
        items={CALL_CENTER_INDUSTRIES}
      />

      <FaqSection path={PATH} title="Често задавани въпроси за кол-център услугите" items={CALL_CENTER_FAQ} />

      <CertificationsStrip />

      <RelatedServices
        service={SERVICE_PAGES.chat}
        postSlugs={['vhodyashta-vs-izhodyashta-liniya', '24-7-hotline-podrazhka']}
        className="bg-white"
      />

      <ServicesCta />
    </SiteLayout>
  );
}
