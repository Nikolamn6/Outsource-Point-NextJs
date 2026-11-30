import { Mail, Phone, MapPin, Facebook, Linkedin } from 'lucide-react';
import SiteLayout from '@/components/layout/SiteLayout';
import PageHeader from '@/components/layout/PageHeader';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/components/forms/ContactForm';
import { buildMetadata, breadcrumbJsonLd } from '@/data/seoData';
import { CONTACT_INFO } from '@/data/siteData';

export const metadata = buildMetadata({ path: '/kontakti/' });

export default function ContactPage() {
  return (
    <SiteLayout showContactStrip={false}>
      <JsonLd data={breadcrumbJsonLd('/kontakti/', 'Контакти')} />
      <PageHeader title="Контакти" description="Имате въпроси? Ще се радваме да ви помогнем" />

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="bg-slate-50 rounded-2xl p-8 mb-8">
                <h2 className="text-xl font-bold text-[#2E4A91] mb-6">Информация за контакт</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#2E4A91]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[#2E4A91]" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Имейл</p>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-[#2E4A91] hover:underline">
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#2ED573]/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-[#2ED573]" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Телефон</p>
                      <a href={`tel:${CONTACT_INFO.phone}`} className="text-[#2E4A91] hover:underline">
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#2E4A91]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[#2E4A91]" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Адрес</p>
                      <p className="text-slate-600">{CONTACT_INFO.address}</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <p className="font-medium text-slate-900 mb-4">Социални мрежи</p>
                  <div className="flex gap-4">
                    <a
                      href={CONTACT_INFO.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Outsource Point във Facebook"
                      className="w-12 h-12 rounded-xl bg-[#1877F2] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                      data-testid="social-facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACT_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Outsource Point в LinkedIn"
                      className="w-12 h-12 rounded-xl bg-[#0A66C2] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                      data-testid="social-linkedin"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 lg:h-80">
                <iframe
                  title="Outsource Point Location"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent('Antim I 1, 3000 Vratsa, Bulgaria')}&z=16&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form (client component) */}
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
