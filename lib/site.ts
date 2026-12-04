// Deployment-dependent URLs.
//
// NEXT_PUBLIC_BASE_PATH: set when the site is served from a sub-path, e.g. GitHub
//   Pages project sites ("/exquisite-camping-zw"). Leave empty for a root domain.
// NEXT_PUBLIC_SITE_URL: the public URL of the site, including any base path.
//   Used for canonical URLs, Open Graph tags, the sitemap and robots.txt.

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '')

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.exquisitecamping.co.zw').replace(/\/$/, '')

// Prefix a root-relative path ("/photos/x.jpg", "/book") with the base path.
// next/link adds the base path itself; use this for plain <a>, <img> and CSS urls.
export const asset = (path: string) => (path.startsWith('/') && !path.startsWith('//') ? `${BASE_PATH}${path}` : path)

// Absolute public URL for a site path ("/blog" -> "https://.../blog").
export const absoluteUrl = (path = '/') => (path === '/' ? SITE_URL : `${SITE_URL}${path}`)
