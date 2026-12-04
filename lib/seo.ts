import type { Metadata } from 'next'
import { absoluteUrl } from './site'
import type { PhotoKey } from './photos'

// Per-page metadata: title, description, canonical and Open Graph.
export function pageMeta(path: string, title: string, description: string, photo: PhotoKey = 'ec-spring'): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: `${title} | Exquisite Camping ZW`,
      description,
      url: absoluteUrl(path),
      siteName: 'Exquisite Camping ZW',
      locale: 'en_ZW',
      type: 'website',
      images: [{ url: absoluteUrl(`/photos/${photo}-1600.jpg`) }],
    },
  }
}
