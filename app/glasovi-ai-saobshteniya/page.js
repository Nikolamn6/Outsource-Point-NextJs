import Link from 'next/link';
import { AudioLines, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SiteLayout from '@/components/layout/SiteLayout';
import PageHeader from '@/components/layout/PageHeader';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, breadcrumbJsonLd } from '@/data/seoData';

const PATH = '/glasovi-ai-saobshteniya/';

// "Coming Soon" page. It is noindex and out of the sitemap while
// PAGE_META['/glasovi-ai-saobshteniya/'].noindex is true (data/seoData.js).
export const metadata = buildMetadata({ path: PATH });

export default function AiVoiceMessagesPage() {
  return (
    <SiteLayout>
      <JsonLd data={breadcrumbJsonLd(PATH, 'Гласови AI Съобщения')} />

      <PageHeader subtitle="Услуги" title="Гласови AI Съобщения" />

      <section className="section-padding bg-white" data-testid="coming-soon">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <div className="relative w-24 h-24 mx-auto mb-8">
            <span
              className="absolute inset-0 rounded-full bg-[#2ED573]/20 motion-safe:animate-ping"
              aria-hidden="true"
            />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#2E4A91] to-[#243b75] flex items-center justify-center shadow-lg">
              <AudioLines className="w-10 h-10 text-[#2ED573]" aria-hidden="true" />
            </div>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-[#2E4A91] tracking-tight">Coming Soon</h2>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/zapazi-chas/">
              <Button className="btn-primary text-lg px-8 max-[374px]:text-base max-[374px]:px-5 py-6">
                Запазете консултация
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/kol-tsentar-uslugi/">
              <Button variant="outline" className="btn-outline text-lg px-8 max-[374px]:text-base max-[374px]:px-5 py-6">
                Кол-Център услуги
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
