'use client'

import {useLocale, useTranslations} from 'next-intl'

import {usePathname, useRouter} from '@/i18n/navigation'
import {routing, type Locale} from '@/i18n/routing'
import {localizePathname} from '@/i18n/pages'

/**
 * FI / EN toggle. Switches locale and maps the path to the target locale's
 * slug (e.g. /services ↔ /palvelut) so the URL stays valid after switching.
 */
export default function LanguageSwitcher({className = ''}: {className?: string}) {
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('LanguageSwitcher')

  return (
    <div
      className={`font-mono text-[11.5px] uppercase tracking-[0.04em] ${className}`}
      aria-label={t('label')}
    >
      {routing.locales.map((l, i) => (
        <span key={l}>
          {i > 0 && <span className="text-muted"> / </span>}
          <button
            type="button"
            onClick={() => router.replace(localizePathname(pathname, locale, l), {locale: l})}
            aria-current={l === locale ? 'true' : undefined}
            className={l === locale ? 'text-klein' : 'text-muted transition-colors hover:text-ink'}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )
}
