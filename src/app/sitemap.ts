import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { postPath, posts, topicPath, topics } from '@/content/blog';

/**
 * Main pages with the date each one last changed (YYYY-MM-DD).
 * Update a page's date whenever you change its content, so search engines know to crawl it again.
 * Blog dates come from each post's `updated` field instead.
 */
const pages: { path: string; updated: string }[] = [
  { path: '/', updated: '2026-12-11' },
  { path: '/features/', updated: '2026-10-25' },
  { path: '/security/', updated: '2026-12-11' },
  { path: '/crypto/', updated: '2026-12-11' },
  { path: '/about/', updated: '2026-10-28' },
  { path: '/help/', updated: '2026-12-11' },
  { path: '/contact/', updated: '2026-11-03' },
  { path: '/privacy-policy/', updated: '2026-10-25' },
  { path: '/terms/', updated: '2026-10-25' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = posts.reduce((d, p) => (p.updated > d ? p.updated : d), '');
  return [
    ...pages.map(({ path, updated }) => ({
      url: `${site.url}${path}`,
      lastModified: updated,
      changeFrequency: path === '/' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '/' ? 1 : 0.7,
    })),
    { url: `${site.url}/blog/`, lastModified: latest, changeFrequency: 'weekly', priority: 0.8 },
    ...topics.map((t) => ({ url: `${site.url}${topicPath(t.id)}`, lastModified: latest, changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}${postPath(p.slug)}`, lastModified: p.updated, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
