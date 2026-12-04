import Link from 'next/link'
import type { ReactNode } from 'react'

// See DESIGN.md §5. One primary (ember) button per view.
export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'ghost' | 'light'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-ember-600 text-white hover:bg-ember-700',
  dark: 'bg-bush-800 text-canvas-50 hover:bg-bush-600',
  outline: 'border border-ink-900/25 text-ink-900 hover:border-ink-900 hover:bg-white/60',
  ghost: 'text-ink-900 hover:bg-ink-900/5',
  light: 'bg-canvas-50 text-ink-900 hover:bg-white',
}

export const buttonClass = (variant: ButtonVariant = 'primary', size: 'md' | 'lg' = 'md', full = false) =>
  [
    'focus-ring inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45',
    size === 'lg' ? 'min-h-[52px] px-7 text-base' : 'min-h-[44px] px-5 text-[15px]',
    full ? 'w-full' : '',
    VARIANTS[variant],
  ].join(' ')

type Common = { children: ReactNode; variant?: ButtonVariant; size?: 'md' | 'lg'; full?: boolean; className?: string }

// Internal routes use next/link (adds the base path); external links open in a new tab.
export function ButtonLink({ href, external, children, variant, size, full, className = '', ...rest }: Common & { href: string; external?: boolean } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const cls = `${buttonClass(variant, size, full)} ${className}`
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}

export function Button({ children, variant, size, full, className = '', ...rest }: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${buttonClass(variant, size, full)} ${className}`} {...rest}>
      {children}
    </button>
  )
}
