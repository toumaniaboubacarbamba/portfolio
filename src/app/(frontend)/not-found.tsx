import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function NotFound() {
  return (
    <main id="main-content" className="status-page">
      <ThemeToggle />
      <div className="stage-inner">
        <span className="stage-tag mono">ALT 330 m · HORS SENTIER · 404</span>
        <h1>Page introuvable</h1>
        <p className="muted" style={{ maxWidth: 480, marginTop: '1rem' }}>
          Ce sentier ne mène nulle part. Revenez au camp de base pour reprendre l’ascension.
        </p>
        <div className="hero-actions">
          <Link className="btn" href="/">
            Retour au camp de base
          </Link>
        </div>
      </div>
    </main>
  )
}
