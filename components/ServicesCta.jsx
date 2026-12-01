import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SHOW_PRICING_PAGE } from '@/data/siteConfig';

// Closing call-to-action shared by both service pages (server component).
const ServicesCta = () => (
  <section className="bg-gradient-to-r from-[#2E4A91] to-[#243b75] py-16">
    <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Готови да подобрите обслужването?</h2>
      <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
        Свържете се с нас за безплатна консултация и индивидуална оферта
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/zapazi-chas/">
          <Button className="bg-white text-[#2E4A91] hover:bg-slate-100 text-lg px-8 max-[374px]:text-base max-[374px]:px-5 h-14 rounded-lg font-semibold">
            Запазете консултация
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
        {SHOW_PRICING_PAGE && (
          <Link href="/ceni/">
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10 text-lg px-8 max-[374px]:text-base max-[374px]:px-5 h-14 rounded-lg font-semibold"
            >
              Вижте цените
            </Button>
          </Link>
        )}
      </div>
    </div>
  </section>
);

export default ServicesCta;
