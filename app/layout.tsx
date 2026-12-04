import type { Metadata } from 'next'
import { Fraunces, Manrope } from 'next/font/google'

import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { JsonLd } from '@/components/ui/bits'
import { BUSINESS, LOCATIONS, LOGOS } from '@/constants'
import { SITE_URL, absoluteUrl, asset } from '@/lib/site'

const display = Fraunces({ subsets: ['latin'], axes: ['SOFT', 'opsz'], variable: '--font-display', display: 'swap' })
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const title = 'Exquisite Camping ZW | Glamping & Outdoor Experiences in Harare'
const description =
  'Styled glamping tents, picnics and occasion setups in Harare, Zimbabwe. Explore packages, design your own setup in 3D and book on WhatsApp.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Exquisite Camping ZW' },
  description,
  themeColor: '#FBF8F2',
  alternates: { canonical: absoluteUrl('/') },
  keywords: ['glamping in Harare', 'luxury camping Zimbabwe', 'romantic picnic setups Harare', 'proposal setups Harare', 'Haka Game Park glamping', 'outdoor movie night Harare'],
  icons: {
    icon: [{ url: asset(LOGOS.favicon), type: 'image/png', sizes: '16x16' }],
    apple: [{ url: asset(LOGOS.badge.src), sizes: '250x250' }],
  },
  openGraph: {
    title,
    description,
    siteName: BUSINESS.name,
    locale: 'en_ZW',
    type: 'website',
    url: absoluteUrl('/'),
    images: [{ url: absoluteUrl('/photos/ec-spring-1600.jpg'), width: 1080, height: 1080, alt: 'A styled Exquisite Camping glamping tent under a tree' }],
  },
}

const businessLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.name,
  slogan: BUSINESS.tagline,
  description,
  url: SITE_URL,
  telephone: `+${BUSINESS.whatsappNumber}`,
  email: BUSINESS.email,
  image: absoluteUrl('/photos/ec-spring-1600.jpg'),
  logo: absoluteUrl(LOGOS.badge.src),
  priceRange: '$30–$120',
  address: { '@type': 'PostalAddress', addressLocality: 'Harare', addressCountry: 'ZW' },
  areaServed: LOCATIONS.map((l) => ({ '@type': 'Place', name: `${l.name}, ${l.area}` })),
  sameAs: [BUSINESS.facebook, BUSINESS.instagram],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="focus-ring sr-only z-[100] rounded-full bg-ink-900 px-5 py-3 text-canvas-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <JsonLd data={businessLd} />
      </body>
    </html>
  )
}
