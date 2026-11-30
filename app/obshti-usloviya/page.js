import LegalPage from '@/components/legal/LegalPage';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, breadcrumbJsonLd } from '@/data/seoData';
import { TERMS } from '@/data/legalData';

export const metadata = buildMetadata({ path: '/obshti-usloviya/' });

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('/obshti-usloviya/', 'Общи условия')} />
      <LegalPage testId="terms-page" {...TERMS} />
    </>
  );
}
