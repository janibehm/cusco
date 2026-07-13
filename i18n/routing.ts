import {defineRouting} from 'next-intl/routing'

/**
 * Locale routing configuration.
 *
 * - `fi` is the default locale and is served at the site root with NO prefix
 *   (e.g. `/`, `/palvelut`) — this keeps the strongest SEO signal for the
 *   primary Finnish audience.
 * - `en` is served under the `/en` prefix (e.g. `/en`, `/en/services`).
 *
 * Keep `locales` / `defaultLocale` in sync with the Studio config in
 * `studio/sanity.config.ts` (`supportedLanguages`).
 */
export const routing = defineRouting({
  locales: ['fi', 'en'],
  defaultLocale: 'fi',
  // Only non-default locales get a path prefix → Finnish stays at the root.
  localePrefix: 'as-needed',
  // Always serve Finnish at the root. Never auto-detect the locale from the
  // browser's Accept-Language header or the NEXT_LOCALE cookie — English is
  // only reached by explicitly navigating to an `/en` URL (e.g. via the
  // language switcher).
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]
