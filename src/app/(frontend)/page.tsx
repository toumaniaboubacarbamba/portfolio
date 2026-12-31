import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'

import { AltitudeNav } from '@/components/AltitudeNav'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Weather } from '@/components/Weather'
import { Ridge } from '@/components/Ridge'
import { SocialLinks } from '@/components/SocialLinks'
import { Sky } from '@/components/Sky'
import { Parallax } from '@/components/Parallax'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { ProjectCover } from '@/components/ProjectCover'
import { mediaOf, mediaUrl } from '@/lib/media'
import { getSiteSettings, siteUrl } from '@/lib/site'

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
    getSiteSettings(),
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
      depth: 0,
    }),
  ])

  const cvUrl = mediaUrl(settings.cv)
  const wa = waLink(settings.whatsapp)
  const sameAs = [settings.github, settings.linkedin].filter(Boolean)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Toumani',
    jobTitle: 'Développeur Backend & Mobile',
    url: siteUrl,
    ...(settings.seoDescription || settings.about
      ? { description: settings.seoDescription || settings.about }
      : {}),
    ...(settings.contactEmail ? { email: `mailto:${settings.contactEmail}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Parallax />
      <Weather mode={settings.weather ?? 'rain'} />
      <ThemeToggle />
      <AltitudeNav />

      {/* CAMP DE BASE */}
      <section id="camp" className="stage hero">
        <Sky />
        <div className="stage-inner">
          <span className="stage-tag mono">
            {settings.coordinates} · ALT 330 m · MAN · CAMP DE BASE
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
            {settings.contactEmail && (
              <>
                <a className="btn" href={`mailto:${settings.contactEmail}`}>
                  Me contacter
                </a>
                <CopyEmailButton email={settings.contactEmail} />
              </>
            )}
            {wa && (
              <a className="btn ghost" href={wa} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            {cvUrl && (
              <a className="btn ghost" href={cvUrl} target="_blank" rel="noreferrer">
                Télécharger le CV
              </a>
            )}
          </div>
        </div>
        <Ridge layer="far" />
        <div className="mist" aria-hidden />
        <Ridge layer="mid" />
        <Ridge layer="near" />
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
      <section id="parcours" className="stage topo">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 550 m · LES SENTIERS · PARCOURS</span>
          <h2>Le chemin parcouru</h2>
          {experiences.docs.length > 0 ? (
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
          ) : (
            <p className="muted" style={{ marginTop: '1.5rem' }}>
              Parcours en cours de mise à jour.
            </p>
          )}
        </div>
      </section>

      {/* PAROI TECHNIQUE */}
      <section id="paroi" className="stage topo">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 881 m · DENT DE MAN · PAROI TECHNIQUE</span>
          <h2>{settings.wallTitle}</h2>
          {projects.docs.length > 0 ? (
            <div className="cards">
              {projects.docs.map((p) => {
                const cover = mediaOf(p.cover)
                return (
                  <article key={p.id} className="card">
                    <ProjectCover
                      src={cover?.url}
                      alt={cover?.alt || p.name}
                      name={p.name}
                      altitude={p.altitude}
                      width={cover?.width ?? 1200}
                      height={cover?.height ?? 675}
                      sizes="(max-width: 700px) 100vw, 320px"
                    />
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

                    <div className="card-footer">
                      {p.slug && (
                        <Link
                          className="more mono"
                          href={`/projets/${p.slug}`}
                          aria-label={`Voir le détail du projet ${p.name}`}
                        >
                          Voir le détail →
                        </Link>
                      )}

                      {(p.repoUrl || p.liveUrl) && (
                        <div className="card-links mono">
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
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="muted" style={{ marginTop: '1.5rem' }}>
              Projets à venir très bientôt.
            </p>
          )}
        </div>
      </section>

      {/* SOMMET */}
      <section id="sommet" className="stage">
        <div className="stage-inner">
          <span className="stage-tag mono">ALT 1 189 m · MONT TONKPI · SOMMET</span>
          <h2>{settings.summitTitle}</h2>
          {settings.summitText && (
            <p className="muted" style={{ marginTop: '1rem' }}>
              {settings.summitText}
            </p>
          )}
          <div className="hero-actions">
            {settings.contactEmail && (
              <>
                <a className="btn" href={`mailto:${settings.contactEmail}`}>
                  Me contacter
                </a>
                <CopyEmailButton email={settings.contactEmail} />
              </>
            )}
            {wa && (
              <a className="btn ghost" href={wa} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
            {cvUrl && (
              <a className="btn ghost" href={cvUrl} target="_blank" rel="noreferrer">
                Télécharger le CV
              </a>
            )}
          </div>
          <SocialLinks github={settings.github} linkedin={settings.linkedin} />
          <p className="origin-note mono muted">
            Inspiré par Man, la ville aux 18 montagnes · Tonkpi
            {settings.coordinates ? ` · ${settings.coordinates}` : ''}
          </p>
        </div>
      </section>
    </main>
  )
}
