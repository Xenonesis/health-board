import { MetadataRoute } from 'next'
import { db } from '@/lib/db'

const BASE_URL = 'https://www.mediserveindia.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/treatments`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.95 },
    { url: `${BASE_URL}/hospitals`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.95 },
    { url: `${BASE_URL}/doctors`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.85 },
    { url: `${BASE_URL}/medical-inquiry`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
  ]

  let articlePages: MetadataRoute.Sitemap = []
  try {
    const articles = await db.article.findMany()
    articlePages = articles.map((art: any) => ({
      url: `${BASE_URL}/blog/${art.id}`,
      lastModified: new Date(art.updatedAt || art.publishedAt || Date.now()),
      changeFrequency: 'weekly' as const,
      priority: 0.75,
    }))
  } catch {}

  return [...staticPages, ...articlePages]
}
