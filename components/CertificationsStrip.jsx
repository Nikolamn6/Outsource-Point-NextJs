import { Shield, Globe, CheckCircle } from 'lucide-react';

// "Сертификати и доверие" block used on both service pages (server component).
const CERTS = [
  { Icon: Shield, label: 'ISO 9001' },
  { Icon: Shield, label: 'ISO 27001' },
  { Icon: Shield, label: 'PCI DSS' },
  { Icon: Globe, label: 'GDPR' },
  { Icon: CheckCircle, label: 'AAA Рейтинг' },
];

const CertificationsStrip = ({ className = 'bg-slate-50' }) => (
  <section className={`py-16 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <h2 className="text-center text-xl font-semibold text-slate-700 mb-8">Сертификати и доверие</h2>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {CERTS.map(({ Icon, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
          >
            <Icon className="w-12 h-12 text-slate-400" />
            <span className="text-sm text-slate-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsStrip;
