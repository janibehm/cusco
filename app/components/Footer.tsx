import {useLocale, useTranslations} from 'next-intl'

import {Link} from '@/i18n/navigation'
import {pagePath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'

const socialLinks = [
  {label: 'Instagram', href: 'https://instagram.com'},
  {label: 'LinkedIn', href: 'https://linkedin.com'},
  {label: 'Are.na', href: 'https://are.na'},
  {label: 'Read.cv', href: 'https://read.cv'},
]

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
      <div className="section-container pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 pb-20">
          <div>
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/50 mb-4">
              STUDIO / 2024 →
            </div>
            <div className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
              Cusco<span className="text-klein">·</span>
            </div>
            <div className="mt-9">
              <Link
                href={pagePath('contact', locale)}
                className="group inline-flex items-center gap-3.5 px-[38px] py-[22px] border-[1.5px] border-white rounded-full font-medium text-[17px] tracking-[-0.01em] text-white transition-colors hover:bg-klein hover:border-klein"
              >
                hello@omasivu.fi
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/50 mb-4">
              {t('siteHeading')}
            </div>
            <ul className="space-y-2.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[15px] hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/50 mb-4">
              {t('socialHeading')}
            </div>
            <ul className="space-y-2.5">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] hover:underline underline-offset-4"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/50 mb-4">
              STUDIO
            </div>
            <div className="text-[15px] leading-[1.6] text-white/70">
              Punavuori, Helsinki
              <br />
              Mon–Fri · 9–17
              <br />
              +358 40 000 0000
            </div>
          </div>
        </div>

        <div className="h-px bg-white/10" />

        <div className="flex flex-col md:flex-row justify-between gap-3 pt-5 font-mono text-[11px] tracking-[0.06em] uppercase text-white/40">
          <span>© {year} Cusco </span>
          <span>HELSINKI 60.17°N · 24.94°E</span>
          <span>v2.0</span>
        </div>
      </div>
    </footer>
  )
}
