// next/image loader used only when the site is built with a base path (see next.config.js).
// The site is a static export, so images are served as-is; this just prefixes
// root-relative sources with the base path, which next/image does not do itself.
export default function imageLoader({ src }) {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')
  return src.startsWith('/') && !src.startsWith('//') ? `${base}${src}` : src
}
