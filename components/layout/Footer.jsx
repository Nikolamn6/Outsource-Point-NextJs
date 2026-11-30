import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Linkedin } from 'lucide-react';
import { LOGO_URL, NAV_ITEMS, CONTACT_INFO } from '@/data/siteData';
import { COMPANY_INFO } from '@/data/legalData';

const LEGAL_LINKS = [
  { href: '/politika-za-poveritelnost/', label: 'Политика за поверителност', id: 'privacy' },
  { href: '/biskvitki/', label: 'Политика за бисквитки', id: 'cookies' },
  { href: '/obshti-usloviya/', label: 'Общи условия', id: 'terms' },
];

const Footer = () => (
  <footer className="bg-slate-900 text-white py-12" data-testid="footer">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Logo & Description */}
        <div className="md:col-span-2">
          <img
            src={LOGO_URL}
            alt="Outsource Point"
            width={160}
            height={40}
            loading="lazy"
            decoding="async"
            className="h-10 w-auto mb-4 brightness-0 invert"
          />
          <p className="text-slate-400 max-w-md">
            Аутсорс Пойнт Груп е българска компания, специализирана в кол център
            услуги и управление на чат канали. Предоставяме професионално
            обслужване на клиенти на български и английски език.
          </p>
          <div className="mt-6 text-sm text-slate-400 space-y-1" data-testid="footer-company-info">
            <p className="text-white font-semibold">{COMPANY_INFO.name}</p>
            <p>ЕИК: {COMPANY_INFO.eik} · ДДС №: {COMPANY_INFO.vat}</p>
            <p>Седалище: {COMPANY_INFO.address}</p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="font-semibold text-lg mb-4">Бързи връзки</h2>
          <ul className="space-y-2">
            {NAV_ITEMS.flatMap((item) => item.children || [item]).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/zapazi-chas/"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Запазете час
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-semibold text-lg mb-4">Контакти</h2>
          <ul className="space-y-3 text-slate-400">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="hover:text-white transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1" />
              <span>{CONTACT_INFO.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Outsource Point Group. Всички права запазени.
          </p>
          <nav className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1 text-sm" data-testid="footer-legal-links">
            {LEGAL_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-slate-400 hover:text-white transition-colors"
                data-testid={`footer-${l.id}-link`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
            <a
              href={CONTACT_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Outsource Point във Facebook"
              className="text-slate-500 hover:text-white transition-colors"
              data-testid="footer-facebook-link"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Outsource Point в LinkedIn"
              className="text-slate-500 hover:text-white transition-colors"
              data-testid="footer-linkedin-link"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <p className="text-slate-500 text-sm">
            Web Design &amp; Development:{' '}
            <a
              href="https://nedkov-digital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#4169E1] transition-colors font-medium"
              data-testid="footer-nedkov-digital-link"
            >
              NedkovDigital
            </a>
          </p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
