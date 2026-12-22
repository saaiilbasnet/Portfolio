import type { MetadataRoute } from 'next'
import { getPublishedPosts } from '../lib/blog'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '')
export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return []
  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/about-me/`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${siteUrl}/blog/`, changeFrequency: 'monthly', priority: 0.5 }
  ]
  const posts = await getPublishedPosts()
  return [...pages, ...posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}/`,
    lastModified: new Date(`${post.date}T12:00:00`),
    changeFrequency: 'monthly' as const,
    priority: 0.7
  }))]
}
