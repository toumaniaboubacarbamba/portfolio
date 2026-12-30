import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { siteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]

  try {
    const payload = await getPayload({ config })
    const projects = await payload.find({
      collection: 'projects',
      where: { published: { equals: true } },
      limit: 100,
      depth: 0,
      select: { slug: true, updatedAt: true },
    })

    for (const project of projects.docs) {
      if (!project.slug) continue
      entries.push({
        url: `${siteUrl}/projets/${project.slug}`,
        lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    }
  } catch {
    // Fallback à la page d'accueil si la base est indisponible au build
  }

  return entries
}
