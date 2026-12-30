'use client'

import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function FrontendError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main-content" className="status-page">
      <ThemeToggle />
      <div className="stage-inner">
        <span className="stage-tag mono">ALT — · MAUVAIS TEMPS</span>
        <h1>Une erreur est survenue</h1>
        <p className="muted" style={{ maxWidth: 480, marginTop: '1rem' }}>
          Impossible d’afficher cette page pour le moment. Vous pouvez réessayer ou revenir à
          l’accueil.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn" onClick={reset}>
            Réessayer
          </button>
          <Link className="btn ghost" href="/">
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </main>
  )
}
