import React from 'react'
import Link from 'next/link'

const RIDGE_PATH =
  'M0 90 L0 60 C 80 42, 160 38, 240 54 C 310 68, 390 36, 480 44 C 560 52, 620 28, 675 10 C 682 6, 690 8, 694 15 L 705 32 C 712 30, 720 22, 728 18 C 735 14, 742 18, 748 28 C 770 54, 820 62, 900 54 L 900 90 Z'

export function DashboardBanner() {
  return (
    <section className="hawkeye-banner" aria-label="Bienvenue dans Hawkeye">
      <svg
        className="hawkeye-banner__ridge"
        viewBox="0 0 900 90"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d={RIDGE_PATH} fill="currentColor" />
      </svg>

      <div className="hawkeye-banner__content">
        <span className="hawkeye-banner__tag">ALT 1 189 m · MONT TONKPI · HAWKEYE</span>
        <h2 className="hawkeye-banner__title">Poste de commande du portfolio</h2>
        <p className="hawkeye-banner__desc">
          Gère tes projets, ton parcours et les réglages de ton portfolio inspiré de Man.
        </p>

        <div className="hawkeye-banner__actions">
          <Link className="hawkeye-pill hawkeye-pill--primary" href="/" target="_blank">
            Voir le site ↗
          </Link>
          <Link className="hawkeye-pill" href="/hawkeye/collections/projects/create">
            + Nouveau projet
          </Link>
          <Link className="hawkeye-pill" href="/hawkeye/collections/experiences/create">
            + Étape parcours
          </Link>
          <Link className="hawkeye-pill" href="/hawkeye/globals/site-settings">
            Réglages du site
          </Link>
        </div>
      </div>
    </section>
  )
}
