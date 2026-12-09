import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

import { AltitudeNav } from '@/components/AltitudeNav'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Weather } from '@/components/Weather'
import { Ridge } from '@/components/Ridge'
import { SocialLinks } from '@/components/SocialLinks'
import Link from 'next/link'
import { Sky } from '@/components/Sky'
import { Parallax } from '@/components/Parallax'

const mediaUrl = (m: unknown) => (m && typeof m === 'object' ? ((m as Media).url ?? null) : null)

const KIND_LABEL: Record<string, string> = {
  formation: 'Formation',
  stage: 'Stage',
  certification: 'Certification',
  experience: 'Expérience',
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
            {cvUrl && (
              <a className="btn ghost" href={cvUrl}>
                Télécharger le CV
              </a>
            )}
          </div>
          <div className="tags" style={{ marginTop: '2rem' }}>
            {(settings.stack ?? []).map((s) => (
              <span key={s} className="mono">
                {s}
              </span>
            ))}
          </div>
          <SocialLinks github={settings.github} linkedin={settings.linkedin} />
        </div>
        <Ridge far />
        <Ridge />
      </section>

      {/* PARCOURS */}
      <section id="parcours" className="stage">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 2 000 m · PARCOURS</span>
          <h2>Le chemin parcouru</h2>
          <ol className="timeline">
            {experiences.docs.map((e) => (
              <li key={e.id} className="timeline-item">
                {e.period && <span className="mono muted">{e.period}</span>}
                <h3>{e.title}</h3>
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
              const cover = mediaUrl(p.cover)
              return (
                <article key={p.id} className="card">
                  {cover && (
                    <img
                      src={cover}
                      alt={p.name}
                      loading="lazy"
                      style={{ width: '100%', borderRadius: 10, marginBottom: '0.75rem' }}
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
                    <Link className="more mono" href={`/projets/${p.slug}`}>
                      Voir le détail →
                    </Link>
                  )}

                  <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }} className="mono">
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                    )}
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer">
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
