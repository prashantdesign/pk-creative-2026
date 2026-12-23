import { MetadataRoute } from 'next';
import { getWorkItems } from '@/lib/server-utils';
import { SITE_URL } from '@/lib/seo';
import { POSTS } from '@/lib/posts';
import { CATEGORIES } from '@/content/categories';

// Static lastModified dates so crawlers are not told "everything changed today" on every request.
// Bump a date when that page's content meaningfully changes.
const REDESIGN = '2026-12-23';
const routes = [
  { path: '', priority: 1.0, changeFreq: 'weekly' as const, lastModified: REDESIGN },
  { path: '/services', priority: 0.9, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/website-design-ahmedabad', priority: 0.9, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/website-design-rajasthan', priority: 0.9, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/ui-ux-design', priority: 0.8, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/branding', priority: 0.8, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/graphic-design', priority: 0.8, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/social-media-management', priority: 0.8, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/services/seo', priority: 0.8, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/blog', priority: 0.8, changeFreq: 'daily' as const, lastModified: '2026-11-12' },
  { path: '/work', priority: 0.8, changeFreq: 'weekly' as const, lastModified: REDESIGN },
  { path: '/about', priority: 0.7, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/contact', priority: 0.7, changeFreq: 'monthly' as const, lastModified: REDESIGN },
  { path: '/gallery', priority: 0.6, changeFreq: 'weekly' as const, lastModified: REDESIGN },
  { path: '/team', priority: 0.5, changeFreq: 'monthly' as const, lastModified: REDESIGN },
];

const newest = POSTS[0]?.date || '2026-10-18';

const blogRoutes = [
  ...CATEGORIES.map((c) => ({ path: `/blog/category/${c.slug}`, priority: 0.7, changeFreq: 'weekly' as const, lastModified: newest })),
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, changeFreq: 'monthly' as const, lastModified: p.date })),
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const workRoutes = (await getWorkItems()).map((i) => ({
    path: `/work/${i.slug}`, priority: 0.6, changeFreq: 'monthly' as const, lastModified: REDESIGN,
  }));
  return [...routes, ...workRoutes, ...blogRoutes].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));
}
