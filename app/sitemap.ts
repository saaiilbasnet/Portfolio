import type { MetadataRoute } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '')
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return []
  return [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/about-me/`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${siteUrl}/blog/`, changeFrequency: 'monthly', priority: 0.5 }
  ]
}
