import { SITE_URL } from '@/data/seoData';

// Required so robots.txt is generated at build time with output: 'export'.
export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/zapazi-chas/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
