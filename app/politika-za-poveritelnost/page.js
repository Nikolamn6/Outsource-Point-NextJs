import LegalPage from '@/components/legal/LegalPage';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, breadcrumbJsonLd } from '@/data/seoData';
import { PRIVACY_POLICY } from '@/data/legalData';

export const metadata = buildMetadata({ path: '/politika-za-poveritelnost/' });

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('/politika-za-poveritelnost/', 'Политика за поверителност')} />
      <LegalPage testId="privacy-policy-page" {...PRIVACY_POLICY} />
    </>
  );
}
