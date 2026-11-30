import LegalPage from '@/components/legal/LegalPage';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, breadcrumbJsonLd } from '@/data/seoData';
import { COOKIE_POLICY } from '@/data/legalData';

export const metadata = buildMetadata({ path: '/biskvitki/' });

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('/biskvitki/', 'Политика за бисквитки')} />
      <LegalPage testId="cookie-policy-page" {...COOKIE_POLICY} />
    </>
  );
}
