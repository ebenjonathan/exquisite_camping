import type { Metadata } from 'next'
import BuilderApp from '@/components/builder/BuilderApp'
import { JsonLd } from '@/components/ui/bits'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Build Your Own Glamping Experience in 3D',
  description:
    'Design your Exquisite Camping setup in 3D: choose the tent, beds, bedding colours, loungers, rugs, flowers, balloons and lighting, then send it to us on WhatsApp for a quote.',
  alternates: { canonical: absoluteUrl('/build-your-experience') },
  openGraph: {
    title: 'Build Your Own Glamping Experience | Exquisite Camping ZW',
    description: 'Start from one of our real setups and customise it in 3D.',
    url: absoluteUrl('/build-your-experience'),
    images: [{ url: absoluteUrl('/builder-preview.jpg'), width: 1600, height: 1000, alt: 'A 3D preview of an Exquisite Camping glamping setup' }],
  },
}

export default function BuildYourExperiencePage() {
  return (
    <>
      <BuilderApp />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Build Your Own Experience', item: absoluteUrl('/build-your-experience') },
          ],
        }}
      />
    </>
  )
}
