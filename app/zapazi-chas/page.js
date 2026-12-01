import { Calendar } from 'lucide-react';
import SiteLayout from '@/components/layout/SiteLayout';
import AppointmentForm from '@/components/forms/AppointmentForm';
import FormToaster from '@/components/FormToaster';
import { buildMetadata } from '@/data/seoData';

export const metadata = buildMetadata({ path: '/zapazi-chas/', noindex: true });

export default function AppointmentPage() {
  return (
    <SiteLayout showContactStrip={false}>
      <FormToaster />
      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#2E4A91] to-[#243b75] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center text-white">
            <div className="w-16 h-16 mx-auto mb-6 bg-white/10 rounded-full flex items-center justify-center">
              <Calendar className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mt-3">Запазете час</h1>
            <p className="text-lg text-white/80 mt-4 max-w-2xl mx-auto">
              Попълнете формата и ние ще се свържем с вас за потвърждение на
              удобен час за консултация
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <AppointmentForm />
        </div>
      </section>
    </SiteLayout>
  );
}
