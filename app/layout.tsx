import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { profile, site } from '@/data/cv'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: profile.name,
    title: site.title,
    description: site.description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${profile.name}, ${profile.title}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#f6f5f2',
  colorScheme: 'light',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  description: site.description,
  url: site.url,
  image: `${site.url}/og-image.png`,
  email: profile.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Thessaloniki', addressCountry: 'GR' },
  knowsAbout: ['Vue.js', 'Nuxt', 'WordPress', 'OpenCart', 'Moodle LMS', 'SCADA integration'],
  sameAs: profile.links.map((l) => l.href),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script adds the `js` class before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* LCP is the regular-weight hero paragraph: fetch its font in parallel with the CSS, not after it,
            so the swap to Safiro does not land late and push LCP out. */}
        <link rel="preload" href="/fonts/safiro-regular-webfont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* Scroll reveals only hide content when JS runs; without JS everything renders visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
