import Image from 'next/image'
import { LOGOS } from '@/constants'

// Supplied Exquisite Camping logo files, chosen by background:
// - horizontal (header): logo-inverse on light backgrounds, logo-default on dark
// - stacked (footer and larger brand moments): ec_logo-06 on light, ec_logo-04 on dark
// Proportions always follow the source file; only the display width changes.
type LogoProps = {
  variant?: 'horizontal' | 'stacked'
  onDark?: boolean
  width?: number
  priority?: boolean
}

const Logo = ({ variant = 'horizontal', onDark = false, width, priority = false }: LogoProps) => {
  const file =
    variant === 'stacked'
      ? onDark ? LOGOS.stackedOnDark : LOGOS.stackedOnLight
      : onDark ? LOGOS.headerOnDark : LOGOS.headerOnLight
  const w = width ?? (variant === 'stacked' ? 200 : 208)
  const h = Math.round((w * file.height) / file.width)

  return (
    <Image
      src={file.src}
      alt="Exquisite Camping — Relax. Explore. Enjoy."
      width={w}
      height={h}
      priority={priority}
      className="h-auto max-w-full"
      style={{ width: w }}
    />
  )
}

export default Logo
