import { cache } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Media } from '@/payload-types'

import { ThemeToggle } from '@/components/ThemeToggle'
import { Weather } from '@/components/Weather'

type Props = { params: Promise<{ slug: string }> }

const mediaOf = (m: unknown): Media | null => (m && typeof m === 'object' ? (m as Media) : null)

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
    openGraph: {
      title,
      description: project.summary,
      images: cover?.url ? [cover.url] : undefined,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  const cover = mediaOf(project.cover)

  return (
    <main>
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

        {cover?.url && (
          <Image
            className="detail-cover"
            src={cover.url}
            alt={project.name}
            width={cover.width ?? 1400}
            height={cover.height ?? 800}
            sizes="(max-width: 800px) 100vw, 760px"
            priority
          />
        )}

        {project.content && (
          <div className="prose">
            <RichText data={project.content} />
          </div>
        )}

        {(project.gallery ?? []).length > 0 && (
          <div className="gallery">
            {(project.gallery ?? []).map((g) => {
              const img = mediaOf(g.image)
              if (!img?.url) return null
              return (
                <figure key={g.id}>
                  <Image
                    src={img.url}
                    alt={g.caption ?? project.name}
                    width={img.width ?? 1200}
                    height={img.height ?? 800}
                    sizes="(max-width: 800px) 100vw, 360px"
                  />
                  {g.caption && <figcaption className="mono muted">{g.caption}</figcaption>}
                </figure>
              )
            })}
          </div>
        )}
      </article>
    </main>
  )
}
