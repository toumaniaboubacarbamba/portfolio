'use client'
import { useEffect, useState } from 'react'

export const STAGES = [
  { id: 'camp', label: 'Camp de base', sub: 'Présentation & Stack' },
  { id: 'parcours', label: 'Parcours', sub: 'Formation & stages' },
  { id: 'paroi', label: 'Paroi technique', sub: 'Projets complexes' },
  { id: 'sommet', label: 'Sommet', sub: 'Contact & CV' },
]

const MIN_ALT = 1200
const MAX_ALT = 4200

export function AltitudeNav() {
  const [active, setActive] = useState(STAGES[0].id)
  const [alt, setAlt] = useState(MIN_ALT)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      const p = max > 0 ? Math.min(1, scrollY / max) : 0
      setAlt(Math.round(MIN_ALT + (MAX_ALT - MIN_ALT) * p))
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -50% 0px' },
    )
    STAGES.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })

    return () => {
      removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <nav className="altnav" aria-label="Paliers d'altitude">
      <div className="altnav-reading mono">▲ {alt.toLocaleString('fr-FR')} m</div>
      <ol>
        {STAGES.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className="mono"
            >
              {s.label}
              <small>{s.sub}</small>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
