import { CONTACT_INFO } from '@/data/siteData';
import { COMPANY_INFO } from '@/data/legalData';

// Single source of truth for domain + brand. Change SITE_URL in one place to
// re-point every canonical URL, Open Graph tag, sitemap entry and JSON-LD block.
export const SITE_URL = 'https://outsource-point.com';
export const SITE_NAME = 'Outsource Point';
export const SITE_LOCALE = 'bg_BG';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Outsource Point — аутсорсинг кол център и управление на чат канали',
};

const ORG_ID = `${SITE_URL}/#organization`;

// ---------------------------------------------------------------------------
// Structured data (Schema.org JSON-LD) built from the real business details.
// ---------------------------------------------------------------------------
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  legalName: COMPANY_INFO.name,
  alternateName: 'Аутсорс Пойнт',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon-512x512.png`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
  description:
    'Българска аутсорсинг компания за кол център услуги, входящи и изходящи кампании и управление на чат канали.',
  foundingDate: '2016',
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phone,
  vatID: COMPANY_INFO.vat,
  taxID: COMPANY_INFO.eik,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Антим I, №1, Партер',
    addressLocality: 'Враца',
    postalCode: '3000',
    addressCountry: 'BG',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: CONTACT_INFO.phone,
    email: CONTACT_INFO.email,
    availableLanguage: ['bg', 'en'],
  },
  areaServed: 'BG',
  knowsLanguage: ['bg', 'en'],
  sameAs: [CONTACT_INFO.facebook, CONTACT_INFO.linkedin],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'bg-BG',
  publisher: { '@id': ORG_ID },
};

export const professionalServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: SITE_NAME,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
  url: `${SITE_URL}/`,
  telephone: CONTACT_INFO.phone,
  email: CONTACT_INFO.email,
  priceRange: 'EUR',
  description:
    'Аутсорсинг кол център услуги — входящи и изходящи кампании, 24/7 hotline, телемаркетинг, проучвания и управление на чат канали WhatsApp, Viber, Messenger, Instagram.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Антим I, №1, Партер',
    addressLocality: 'Враца',
    postalCode: '3000',
    addressCountry: 'BG',
  },
  areaServed: { '@type': 'Country', name: 'Bulgaria' },
  provider: { '@id': ORG_ID },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Услуги на Outsource Point',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Кол център услуги' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Управление на чат канали' },
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Per-route titles (50–60 chars) + meta descriptions (140–160 chars).
// ---------------------------------------------------------------------------
export const PAGE_META = {
  '/': {
    navLabel: 'Начало',
    title: 'Outsource Point – аутсорсинг кол център и чат канали',
    description:
      'Българска аутсорсинг компания за кол център услуги – входящи и изходящи кампании и управление на чат канали на български и английски език.',
  },
  '/za-nas/': {
    navLabel: 'За нас',
    title: 'За нас – аутсорсинг кол център от 2016 | Outsource Point',
    description:
      'Запознайте се с Outsource Point – българска аутсорсинг компания, основана през 2016 г., специализирана в кол център услуги и комуникационни решения.',
  },
  '/ekip/': {
    navLabel: 'Екип',
    title: 'Екип – професионалисти в обслужването | Outsource Point',
    description:
      'Запознайте се с екипа на Outsource Point – професионалисти с дългогодишен опит в обслужването на клиенти и управлението на кол център кампании.',
  },
  '/uslugi/': {
    navLabel: 'Услуги',
    title: 'Услуги – кол център и чат канали | Outsource Point',
    description:
      'Пълен спектър кол център услуги – входящи и изходящи кампании, 24/7 hotline, телемаркетинг, проучвания и управление на чат канали WhatsApp и Viber.',
  },
  '/ceni/': {
    navLabel: 'Цени',
    title: 'Цени за услугите – кол център и чат канали | Outsource Point',
    description:
      'Прозрачни и конкурентни цени за управление на чат канали и кол център услуги. Вижте месечните планове и поискайте персонализирана оферта днес.',
  },
  '/blog/': {
    navLabel: 'Блог',
    title: 'Блог за кол център и обслужване на клиенти | Outsource Point',
    description:
      'Полезни статии за кол център услуги, управление на чат канали, телемаркетинг и обслужване на клиенти от експертите на Outsource Point.',
  },
  '/kontakti/': {
    navLabel: 'Контакти',
    title: 'Контакти – Outsource Point | кол център във Враца',
    description:
      'Свържете се с Outsource Point – телефон, имейл и адрес в гр. Враца. Изпратете запитване и ще се свържем с вас за безплатна консултация.',
  },
  '/zapazi-chas/': {
    navLabel: 'Запазете час',
    title: 'Запазете час за консултация | Outsource Point',
    description:
      'Запазете час за безплатна консултация с Outsource Point. Попълнете формата и ще се свържем с вас за потвърждение на удобно за вас време.',
  },
  '/politika-za-poveritelnost/': {
    navLabel: 'Политика за поверителност',
    title: 'Политика за поверителност | Outsource Point',
    description:
      'Политика за поверителност на АУТСОРС ПОЙНТ ГРУП – какви лични данни събираме, за какви цели, на какво основание и какви са вашите права по GDPR.',
  },
  '/biskvitki/': {
    navLabel: 'Политика за бисквитки',
    title: 'Политика за бисквитки | Outsource Point',
    description:
      'Политика за бисквитки на Outsource Point – необходими, аналитични и маркетингови бисквитки, доставчици, срокове и как да оттеглите съгласието си.',
  },
  '/obshti-usloviya/': {
    navLabel: 'Общи условия',
    title: 'Общи условия за ползване | Outsource Point',
    description:
      'Общи условия за ползване на уебсайта на Outsource Point (АУТСОРС ПОЙНТ ГРУП) – предмет, права, интелектуална собственост и приложимо право.',
  },
};

// Routes that belong in the sitemap (indexable only — the appointment page is noindex).
export const SITEMAP_ROUTES = Object.keys(PAGE_META).filter(
  (route) => route !== '/zapazi-chas/',
);

const absoluteUrl = (u) => (u.startsWith('http') ? u : `${SITE_URL}${u}`);

// ---------------------------------------------------------------------------
// Returns a native Next.js `metadata` object for a given route.
// ---------------------------------------------------------------------------
export function buildMetadata({
  path = '/',
  title,
  description,
  image,
  type = 'website',
  noindex = false,
  publishedTime,
} = {}) {
  const page = PAGE_META[path] || {};
  const metaTitle = title || page.title || SITE_NAME;
  const metaDescription = description || page.description || '';
  const ogImage = image
    ? { url: absoluteUrl(image), width: 1200, height: 630, alt: metaTitle }
    : DEFAULT_OG_IMAGE;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: noindex ? undefined : { canonical: path },
    openGraph: {
      type,
      title: metaTitle,
      description: metaDescription,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images: [ogImage],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [ogImage.url],
    },
    robots: {
      index: !noindex,
      follow: true,
      googleBot: {
        index: !noindex,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

// Metadata for an individual blog post (/blog/[slug]/).
export function getBlogPostMetadata(post) {
  return buildMetadata({
    path: `/blog/${post.slug}/`,
    title: `${post.title} | ${SITE_NAME}`,
    description: post.metaDescription,
    image: post.image,
    type: 'article',
    publishedTime: post.date,
  });
}

export function blogPostJsonLd(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.image),
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    inLanguage: 'bg-BG',
    author: { '@id': ORG_ID, '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@id': ORG_ID,
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon-512x512.png` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}/`,
    },
  };
}

export function breadcrumbJsonLd(path, name) {
  const items = [{ name: 'Начало', url: `${SITE_URL}/` }];
  if (path.startsWith('/blog/') && path !== '/blog/') {
    items.push({ name: 'Блог', url: `${SITE_URL}/blog/` });
  }
  items.push({ name, url: `${SITE_URL}${path}` });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
