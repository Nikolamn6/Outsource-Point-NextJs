import { SITE_URL, SITEMAP_ROUTES } from '@/data/seoData';
import { BLOG_POSTS } from '@/data/blogData';

// Required so the sitemap is generated at build time with output: 'export'.
export const dynamic = 'force-static';

export default function sitemap() {
  const now = new Date();

  const staticEntries = SITEMAP_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }));

  const blogEntries = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}
