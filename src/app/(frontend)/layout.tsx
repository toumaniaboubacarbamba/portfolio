import type { Metadata } from 'next'
import Script from 'next/script'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { getPayload } from 'payload'
import config from '@payload-config'
import { PreloadGate } from '@/components/PreloadGate'

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export async function generateMetadata(): Promise<Metadata> {
  let title = 'Toumani — Développeur Backend & Mobile'
  let description =
    'Portfolio de Toumani, développeur backend et mobile : une ascension à travers mes projets.'

  try {
    const payload = await getPayload({ config })
    const s = await payload.findGlobal({ slug: 'site-settings' })
    if (s.seoTitle) title = s.seoTitle
    if (s.seoDescription) description = s.seoDescription
  } catch {
    // on garde les valeurs par défaut si la base est injoignable
  }

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      siteName: 'Toumani',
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
