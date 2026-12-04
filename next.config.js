/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === 'production'

// Set when deploying under a sub-path, e.g. GitHub Pages: NEXT_PUBLIC_BASE_PATH=/exquisite-camping-zw
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')

const nextConfig = {
  // Static export is applied to production builds only. In `next dev`, Next 13.5's
  // export-mode check wrongly reports dynamic routes (e.g. /blog/[slug]) as missing
  // generateStaticParams() on Windows, even though they export it; `next build`
  // validates and exports them correctly.
  output: isProd ? 'export' : undefined,
  basePath: basePath || undefined,
  // Static export can't use the Next.js image optimiser. With a base path, a tiny
  // custom loader prefixes image URLs (next/image doesn't add basePath to string srcs).
  images: basePath
    ? { loader: 'custom', loaderFile: './lib/image-loader.js' }
    : { unoptimized: true },
}

module.exports = nextConfig
