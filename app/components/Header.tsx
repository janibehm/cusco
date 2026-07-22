'use client'

import {useState} from 'react'
import {useLocale, useTranslations} from 'next-intl'

import {Link, usePathname, useRouter} from '@/i18n/navigation'
import LanguageSwitcher from '@/app/components/LanguageSwitcher'
import {pagePath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('Nav')
  const locale = useLocale() as Locale

  const navLinks = [
    {label: t('home'), href: '/'},
    {label: t('projects'), href: pagePath('projects', locale)},
    {label: t('services'), href: pagePath('services', locale)},
    {label: t('about'), href: pagePath('about', locale)},
    {label: t('contact'), href: pagePath('contact', locale)},
  ]

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  // Clicking a nav link (or the logo) for the page you're already on is a no-op
  // in Next.js — the URL doesn't change, so nothing happens. Intercept that
  // case and reset the page: scroll to the top and refresh the route data.
  const handleSamePageClick = (href: string) => (e: React.MouseEvent) => {
    if (pathname !== href) return
    e.preventDefault()
    setMobileOpen(false)
    window.scrollTo({top: 0, behavior: 'smooth'})
    router.refresh()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/[0.86] backdrop-blur-[14px] backdrop-saturate-[180%] border-b border-hair">
      <div className="section-container flex items-center justify-between h-16">
        <Link href="/" onClick={handleSamePageClick('/')} className="flex items-center gap-3">
          <span className="relative -top-px flex items-center gap-[5px]" aria-hidden="true">
            <span className="w-[18px] h-[18px] rounded-full bg-klein inline-block" />
            <span className="w-[18px] h-[18px] bg-ink inline-block" />
          </span>
          <span className="font-semibold text-base leading-none tracking-[-0.02em] text-ink">
            Cusco
            <span className="ml-[0.1em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-klein" aria-hidden="true" />
          </span>
          {/* <span className="hidden sm:inline font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted ml-1.5">
            HEL · EST. 2024
          </span> */}
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = isActiveLink(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleSamePageClick(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'relative px-3.5 py-2.5 text-sm font-medium tracking-[-0.01em] transition-colors',
                  isActive ? 'text-ink' : 'text-muted hover:text-ink',
                ].join(' ')}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute left-3.5 right-3.5 bottom-1 h-0.5 bg-klein"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
          <span className="w-px h-[18px] bg-hair mx-2.5" aria-hidden="true" />
          <LanguageSwitcher />
        </nav>

        <button
          type="button"
          className="md:hidden p-2 text-ink"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? t('closeMenu') : t('openMenu')}
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            {mobileOpen ? (
              <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="md:hidden bg-white/95 flex flex-col border-t border-hair">
          <div className="section-container py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'text-base font-medium py-3 border-b border-hair transition-colors',
                    isActive ? 'text-ink' : 'text-muted',
                  ].join(' ')}
                  onClick={(e) => {
                    setMobileOpen(false)
                    handleSamePageClick(link.href)(e)
                  }}
                >
                  {link.label}
                </Link>
              )
            })}
            <LanguageSwitcher className="pt-4" />
          </div>
        </nav>
      )}
    </header>
  )
}
