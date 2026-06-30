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
})

export type Locale = (typeof routing.locales)[number]
