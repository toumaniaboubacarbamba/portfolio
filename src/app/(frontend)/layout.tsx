import type { Metadata } from 'next'
import Script from 'next/script'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { PreloadGate } from '@/components/PreloadGate'
import { getSiteSettings, siteUrl } from '@/lib/site'

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export async function generateMetadata(): Promise<Metadata> {
  let title = 'Toumani — Développeur Backend & Mobile'
  let description =
    'Portfolio de Toumani, développeur backend et mobile : une ascension à travers mes projets.'

  try {
    const s = await getSiteSettings()
    if (s.seoTitle) title = s.seoTitle
    if (s.seoDescription) description = s.seoDescription
  } catch {
    // on garde les valeurs par défaut si la base est injoignable
  }

  return {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: siteUrl },
    title,
    description,
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      siteName: 'Toumani',
      url: siteUrl,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

const themeScript = `(function(){var d=document.documentElement;d.classList.add('preload');try{var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'}d.dataset.theme=t}catch(e){d.dataset.theme='day'}})()`

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${grotesk.variable} ${inter.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip-link mono" href="#main-content">
          Aller au contenu principal
        </a>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <PreloadGate />
        {children}
      </body>
    </html>
  )
}
