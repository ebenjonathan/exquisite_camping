// Shared blog types and helpers used by article content files.
// Kept separate from lib/blog.ts to avoid a circular import.

import type { PhotoKey } from './photos'

export type CategoryKey = 'camping-guides' | 'location-spotlights' | 'occasion-inspiration' | 'seasonal'

export type BlogCategory = {
  key: CategoryKey
  name: string
  description: string
  icon: string
}

export type BlogCta = {
  heading: string
  text: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export type BlogPost = {
  slug: string
  title: string
  // Used for <title> and search results; keep under ~60 characters.
  seoTitle?: string
  // Used for meta description and card excerpts; keep under ~160 characters.
  excerpt: string
  category: CategoryKey
  // ISO date (YYYY-MM-DD). Set to the real publication date.
  publishedAt: string
  updatedAt?: string
  // Featured image: a supplied business photo (see lib/photos.ts). If omitted, a
  // branded cover built from the site pattern is shown instead — never stock imagery.
  // Inline images go in the body as a line on its own: ![Caption](photo-key)
  image?: PhotoKey
  imageAlt?: string
  keywords: string[]
  body: string
  cta: BlogCta
}

// Contextual booking links. Query parameters pre-fill the booking form on /book.
// `package` is a package id from constants/index.ts; `occasion` must match an OCCASIONS entry.
export const bookingHref = (opts: { package?: string; occasion?: string } = {}) => {
  const params = new URLSearchParams()
  if (opts.package) params.set('package', opts.package)
  if (opts.occasion) params.set('occasion', opts.occasion)
  const qs = params.toString()
  return `/book${qs ? `?${qs}` : ''}`
}

export const PACKAGES_HREF = '/packages'
export const PRICING_HREF = '/packages#pricing'
export const LOCATIONS_HREF = '/locations'
