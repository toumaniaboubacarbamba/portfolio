import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { ThemeToggle } from '@/components/ThemeToggle'
import { Weather } from '@/components/Weather'
import { ProjectCover } from '@/components/ProjectCover'
import { ProjectGallery, type GalleryItem } from '@/components/ProjectGallery'
import { mediaOf } from '@/lib/media'
import { getSiteSettings, siteUrl } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'projects',
      where: { published: { equals: true } },
      limit: 100,
      depth: 0,
      select: { slug: true },
    })
    return res.docs
      .filter((doc): doc is typeof doc & { slug: string } => Boolean(doc.slug))
      .map((doc) => ({ slug: doc.slug }))
  } catch {
    return []
  }
}

const getProject = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'projects',
    where: { and: [{ slug: { equals: slug } }, { published: { equals: true } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}

  const cover = mediaOf(project.cover)
  const title = `${project.name} — Toumani`

  return {
    title,
    description: project.summary,
    alternates: { canonical: `${siteUrl}/projets/${slug}` },
    openGraph: {
      title,
      description: project.summary,
      url: `${siteUrl}/projets/${slug}`,
      images: cover?.url ? [cover.url] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.summary,
      images: cover?.url ? [cover.url] : undefined,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const [project, settings] = await Promise.all([getProject(slug), getSiteSettings()])
  if (!project) notFound()

  const cover = mediaOf(project.cover)
  const galleryItems: GalleryItem[] = (project.gallery ?? []).flatMap((g, idx) => {
    const img = mediaOf(g.image)
    if (!img?.url) return []
    return [
      {
        id: g.id ?? `${idx}-${img.url}`,
        url: img.url,
        alt: g.caption || img.alt || project.name,
        caption: g.caption,
        width: img.width ?? 1200,
        height: img.height ?? 800,
      },
    ]
  })

  return (
    <main id="main-content">
      <Weather mode={settings.weather ?? 'rain'} />
      <ThemeToggle />

      <article className="detail">
        <Link className="back mono" href="/#paroi">
          ← Retour à la paroi
        </Link>

        <div className="mono muted">
          {[project.altitude && `▲ ${project.altitude}`, project.year, project.role]
            .filter(Boolean)
            .join(' · ')}
        </div>
        <h1>{project.name}</h1>
        <p className="lead">{project.summary}</p>

        <div className="tags">
          {(project.stack ?? []).map((s) => (
            <span key={s} className="mono">
              {s}
            </span>
          ))}
        </div>

        <div className="hero-actions">
          {project.repoUrl && (
            <a className="btn ghost" href={project.repoUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a className="btn" href={project.liveUrl} target="_blank" rel="noreferrer">
              Voir le projet
            </a>
          )}
        </div>

        <ProjectCover
          variant="detail"
          src={cover?.url}
          alt={cover?.alt || project.name}
          name={project.name}
          width={cover?.width ?? 1400}
          height={cover?.height ?? 800}
          sizes="(max-width: 800px) 100vw, 760px"
          priority
        />

        {project.content && (
          <div className="prose">
            <RichText data={project.content} />
          </div>
        )}

        <ProjectGallery items={galleryItems} />
      </article>
    </main>
  )
}
