import type {Locale} from './routing'

/**
 * Localized slugs for the fixed marketing pages, used to build navigation
 * links. These MUST match the `slug` of each language's page document in
 * Sanity (with document-level i18n, every language owns its own slug).
 *
 * If you change a page's slug in Studio, update it here too.
 */
export const pageSlugs = {
  projects: {fi: 'projektit', en: 'projects'},
  services: {fi: 'palvelut', en: 'services'},
  about: {fi: 'meista', en: 'about'},
  contact: {fi: 'yhteystiedot', en: 'contact'},
} satisfies Record<string, Record<Locale, string>>

export type PageKey = keyof typeof pageSlugs

/**
 * Path to a marketing page within the given locale. The locale prefix itself
 * is added by next-intl's <Link>, so this returns the unprefixed path
 * (e.g. `/palvelut` for fi, `/services` for en).
 */
export function pagePath(key: PageKey, locale: Locale): string {
  return `/${pageSlugs[key][locale]}`
}

/**
 * Path to a case study detail page. The detail route folder is `projects`, so
 * English uses `/projects/<slug>`; Finnish is served at `/projektit/<slug>`
 * (see the rewrite in `proxy.ts`). The slug itself is the same across locales.
 */
export function caseStudyPath(slug: string, locale: string): string {
  return locale === 'fi' ? `/projektit/${slug}` : `/projects/${slug}`
}

/**
 * Translates an unprefixed pathname from one locale to another by swapping a
 * known localized slug for its counterpart (e.g. `/services` → `/palvelut`).
 *
 * Paths that aren't a known marketing page (the home page `/`, project detail
 * pages like `/projects/noetic`, etc.) are returned unchanged — their segment
 * is the same across locales.
 */
export function localizePathname(pathname: string, from: Locale, to: Locale): string {
  if (pathname === '/') return '/'
  // Case study detail pages: /projektit/<slug> (fi) ↔ /projects/<slug> (en).
  const caseMatch = pathname.match(/^\/(?:projektit|projects)\/(.+)$/)
  if (caseMatch) return caseStudyPath(caseMatch[1], to)
  const segment = pathname.replace(/^\//, '')
  for (const key of Object.keys(pageSlugs) as PageKey[]) {
    if (pageSlugs[key][from] === segment) {
      return `/${pageSlugs[key][to]}`
    }
  }
  return pathname
}
