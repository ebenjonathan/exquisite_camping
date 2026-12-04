import type { MetadataRoute } from 'next'
import { BLOG_CATEGORIES, getAllPosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'

// Every public route. Keep in step with the app/ directory (see README).
const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/experiences', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/packages', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/build-your-experience', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/book', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/locations', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/gallery', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/faqs', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/policies', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const latest = posts[0]?.updatedAt ?? posts[0]?.publishedAt

  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, changeFrequency: p.changeFrequency, priority: p.priority })),
    { url: `${SITE_URL}/blog`, lastModified: latest, changeFrequency: 'weekly', priority: 0.7 },
    ...BLOG_CATEGORIES.map((c) => ({
      url: `${SITE_URL}/blog/category/${c.key}`,
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updatedAt ?? p.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
