'use client'

import {useLocale} from 'next-intl'

import {Link} from '@/i18n/navigation'
import {localizeKnownPath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'
import {Link as SanityLink} from '@/sanity.types'
import {linkResolver} from '@/sanity/lib/utils'
import {DereferencedLink} from '@/sanity/lib/types'

type ResolvedLinkProps = {
  link: SanityLink | DereferencedLink | null | undefined
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  /** Internal path used when the link has no resolvable target. */
  fallback?: string
  /** Accessible name, needed when the link's children are non-textual (e.g. an image/preview). */
  ariaLabel?: string
}

export default function ResolvedLink({link, children, className = '', style, fallback, ariaLabel}: ResolvedLinkProps) {
  const locale = useLocale() as Locale
  let href = linkResolver(link) || fallback || null

  // CMS links may hardcode one locale's slug (e.g. the `contact` link type
  // always yields /contact, page refs can point at the other language). Map any
  // known internal path to the active locale so it lands on the right page —
  // /contact → /yhteystiedot and /projects/<slug> → /projektit/<slug> in Finnish.
  if (href && href.startsWith('/') && !href.startsWith('//')) {
    href = localizeKnownPath(href, locale)
  }

  if (!href) {
    return <span className={className} style={style}>{children}</span>
  }

  const isExternal = href.startsWith('http') || href.startsWith('//')
  const openInNewTab = link?.openInNewTab || isExternal

  if (openInNewTab) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className} style={style} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}
