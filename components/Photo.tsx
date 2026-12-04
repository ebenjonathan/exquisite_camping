/* eslint-disable @next/next/no-img-element */
import { PHOTOS, PhotoKey, photoSrc, photoSrcSet } from '@/lib/photos'
import { asset } from '@/lib/site'

// Responsive business photo. The site is a static export with image optimisation
// disabled, so this serves pre-sized copies via srcSet/sizes instead of next/image.
type PhotoProps = {
  photo: PhotoKey
  sizes: string
  className?: string
  alt?: string // override the registry alt text where context needs it
  priority?: boolean
  decorative?: boolean
}

const Photo = ({ photo, sizes, className = '', alt, priority = false, decorative = false }: PhotoProps) => {
  const p = PHOTOS[photo]
  return (
    <img
      src={asset(photoSrc(photo))}
      srcSet={photoSrcSet(photo)
        .split(', ')
        .map((entry) => asset(entry))
        .join(', ')}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={decorative ? '' : alt ?? p.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={{ objectPosition: p.position ?? '50% 50%' }}
    />
  )
}

export default Photo
