import './globals.css';
import localFont from 'next/font/local';
import {
  SITE_URL,
  SITE_NAME,
  SITE_LOCALE,
  PAGE_META,
  DEFAULT_OG_IMAGE,
  organizationJsonLd,
  websiteJsonLd,
} from '@/data/seoData';
import Providers from '@/components/Providers';
import JsonLd from '@/components/JsonLd';

// Montserrat v9 (variable 100–900), self-hosted from app/fonts/ – Latin + Cyrillic,
// incl. the Bulgarian letter forms. No download from Google Fonts at build/dev time,
// so the font can never silently fall back to Arial. License: app/fonts/OFL.txt
const montserrat = localFont({
  src: './fonts/montserrat-latin-cyrillic.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-montserrat',
  preload: true,
  adjustFontFallback: 'Arial',
});

const home = PAGE_META['/'];

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: home.title,
    template: '%s',
  },
  description: home.description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    url: `${SITE_URL}/`,
    title: home.title,
    description: home.description,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: home.title,
    description: home.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport = {
  themeColor: '#2E4A91',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bg" className={montserrat.variable}>
      <body>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        {children}
        <Providers />
      </body>
    </html>
  );
}
