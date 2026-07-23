import {useLocale, useTranslations} from 'next-intl'

import HelsinkiClock from '@/app/components/HelsinkiClock'
import {Link} from '@/i18n/navigation'
import {pagePath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'

export default function Footer() {
  const t = useTranslations('Footer')
  const locale = useLocale() as Locale
  const year = new Date().getFullYear()

  const siteLinks = [
    {label: t('home'), href: '/'},
    {label: t('about'), href: pagePath('about', locale)},
    {label: t('services'), href: pagePath('services', locale)},
    {label: t('contact'), href: pagePath('contact', locale)},
  ]
  return (
    <footer className="bg-ink text-white">
      <div className="section-container">
        <div className="flex flex-col items-center gap-4 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <div className="font-semibold text-[clamp(56px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
            Cusco
            <span className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-klein" aria-hidden="true" />
          </div>
          <Link
            href={pagePath('contact', locale)}
            className="group inline-flex shrink-0 items-center gap-1.5 font-medium text-[13px] tracking-[-0.01em] text-white transition-colors hover:text-klein md:gap-3.5 md:rounded-full md:border-[1.5px] md:border-white md:px-[38px] md:py-[22px] md:text-[17px] md:hover:bg-klein md:hover:border-klein md:hover:text-white"
          >
            studio@cusco.fi
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="h-px bg-white/10" />

        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {siteLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="text-[14px] text-white/50">
            Pengerkatu 19, 00500 Helsinki · {t('days')} 9–17 · +358 440 277 202
          </div>
        </div>

        <div className="h-px bg-white/10" />

        <div className="flex flex-col gap-3 py-6 font-mono text-[11px] tracking-[0.06em] uppercase text-white/55 md:flex-row md:items-center md:justify-between">
          <span>© {year} Cusco</span>
          <span>
            HELSINKI <HelsinkiClock />
          </span>
        </div>
      </div>
    </footer>
  )
}
