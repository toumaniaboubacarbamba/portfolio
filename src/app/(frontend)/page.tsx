import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import Image from 'next/image'

import { AltitudeNav } from '@/components/AltitudeNav'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Weather } from '@/components/Weather'
import { Ridge } from '@/components/Ridge'
import { SocialLinks } from '@/components/SocialLinks'
import Link from 'next/link'
import { Sky } from '@/components/Sky'
import { Parallax } from '@/components/Parallax'

const mediaUrl = (m: unknown) => (m && typeof m === 'object' ? ((m as Media).url ?? null) : null)

const mediaOf = (m: unknown): Media | null => (m && typeof m === 'object' ? (m as Media) : null)

const KIND_LABEL: Record<string, string> = {
  formation: 'Formation',
  stage: 'Stage',
  certification: 'Certification',
  experience: 'Expérience',
}

const waLink = (n?: string | null) => {
  const digits = (n ?? '').replace(/\D/g, '')
  if (!digits) return null
  const text = encodeURIComponent('Bonjour Toumani, je vous contacte depuis votre portfolio.')
  return `https://wa.me/${digits}?text=${text}`
}

export default async function Home() {
  const payload = await getPayload({ config })

  const [settings, projects, experiences] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }),
    payload.find({
      collection: 'projects',
      where: { published: { equals: true } },
      sort: 'order',
      limit: 50,
      depth: 1,
    }),
    payload.find({
      collection: 'experiences',
      where: { published: { equals: true } },
      sort: 'order',
      limit: 50,
    }),
  ])

  const cvUrl = mediaUrl(settings.cv)
  const wa = waLink(settings.whatsapp)

  return (
    <main>
      <Parallax />
      <Weather mode={settings.weather ?? 'rain'} />
      <ThemeToggle />
      <AltitudeNav />

      {/* CAMP DE BASE */}
      <section id="camp" className="stage hero">
        <Sky />
        <div className="mist" />
        <div className="stage-inner">
          <span className="stage-tag mono">
            {settings.coordinates} · ALT 1 200 m · CAMP DE BASE
          </span>
          <h1 style={{ whiteSpace: 'pre-line' }}>{settings.heroTitle}</h1>
          {settings.heroSubtitle && (
            <p className="muted" style={{ maxWidth: 520, marginTop: '1.5rem' }}>
              {settings.heroSubtitle}
            </p>
          )}

          {settings.available && (
            <div className="availability mono">
              <span className="dot" />
              {settings.availabilityText}
            </div>
          )}

          <div className="hero-actions">
            <a className="btn" href={`mailto:${settings.contactEmail}`}>
              Me contacter
            </a>
            {wa && (
              <a className="btn ghost" href={wa} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            {cvUrl && (
              <a className="btn ghost" href={cvUrl}>
                Télécharger le CV
              </a>
            )}
          </div>
        </div>
        <Ridge far />
        <Ridge />
      </section>

      {/* PRÉSENTATION & STACK (fait partie du camp de base) */}
      <section className="stage intro">
        <div className="stage-inner">
          <span className="stage-tag mono">PRÉSENTATION & STACK</span>
          {settings.about && <p className="about">{settings.about}</p>}
          {(settings.stack ?? []).length > 0 && (
            <div className="tags">
              {(settings.stack ?? []).map((s) => (
                <span key={s} className="mono">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PARCOURS */}
      <section id="parcours" className="stage">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 2 000 m · PARCOURS</span>
          <h2>Le chemin parcouru</h2>
          <ol className="timeline">
            {experiences.docs.map((e) => (
              <li key={e.id} className="timeline-item">
                {e.period && <span className="mono muted period">{e.period}</span>}
                <h3>
                  {e.title}
                  {e.current && <span className="badge-current mono">En cours</span>}
                </h3>
                <p className="mono org">
                  {e.organization}
                  {e.location ? ` · ${e.location}` : ''}
                </p>
                {e.description && <p className="muted">{e.description}</p>}
                <span className="kind mono">{KIND_LABEL[e.kind] ?? e.kind}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PAROI TECHNIQUE */}
      <section id="paroi" className="stage">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 2 800 m · PAROI TECHNIQUE</span>
          <h2>{settings.wallTitle}</h2>
          <div className="cards">
            {projects.docs.map((p) => {
              const cover = mediaOf(p.cover)
              return (
                <article key={p.id} className="card">
                  {cover?.url && (
                    <Image
                      src={cover.url}
                      alt={p.name}
                      width={cover.width ?? 1200}
                      height={cover.height ?? 675}
                      sizes="(max-width: 700px) 100vw, 320px"
                      className="card-cover"
                    />
                  )}
                  {p.altitude && <span className="mono muted">▲ {p.altitude}</span>}
                  <h3>{p.name}</h3>
                  <p className="muted">{p.summary}</p>
                  <div className="tags">
                    {(p.stack ?? []).map((s) => (
                      <span key={s} className="mono">
                        {s}
                      </span>
                    ))}
                  </div>

                  {p.slug && (
                    <Link
                      className="more mono"
                      href={`/projets/${p.slug}`}
                      aria-label={`Voir le détail du projet ${p.name}`}
                    >
                      Voir le détail →
                    </Link>
                  )}

                  <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }} className="mono">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub de ${p.name}`}
                      >
                        GitHub
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Démo de ${p.name}`}
                      >
                        Démo
                      </a>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* SOMMET */}
      <section id="sommet" className="stage">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 4 200 m · SOMMET</span>
          <h2>{settings.summitTitle}</h2>
          {settings.summitText && (
            <p className="muted" style={{ marginTop: '1rem' }}>
              {settings.summitText}
            </p>
          )}
          <a className="btn" href={`mailto:${settings.contactEmail}`}>
            Me contacter
          </a>
          {cvUrl && (
            <a className="btn ghost" href={cvUrl}>
              Télécharger le CV
            </a>
          )}
          <SocialLinks github={settings.github} linkedin={settings.linkedin} />
        </div>
      </section>
    </main>
  )
}
