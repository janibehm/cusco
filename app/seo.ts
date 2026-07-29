import type {Metadata} from 'next'

import {client} from '@/sanity/lib/client'
import {translationsQuery} from '@/sanity/lib/queries'
import {routing} from '@/i18n/routing'

/**
 * Absolute site origin used for canonical + hreflang URLs. Prefer an explicit
 * `NEXT_PUBLIC_SITE_URL` override; otherwise default to the production domain so
 * canonical/hreflang always point at cusco.fi — even when the page is served
 * from a *.vercel.app URL, which is the correct SEO setup.
 */
export const siteBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cusco.fi'

const base = siteBaseUrl

/**
 * Builds a locale-aware path. The default locale (fi) is served at the root
 * with no prefix; other locales get a `/<locale>` prefix.
 *
 * `slugPath` is the path relative to the locale root, e.g. `` for home,
 * `/palvelut`, or `/projects/foo`.
 */
export function localePath(language: string, slugPath: string): string {
  const prefix = language === routing.defaultLocale ? '' : `/${language}`
  return `${prefix}${slugPath}` || '/'
}

type AlternatesArgs = {
  /** _id of the current document, used to look up its translations. */
  docId?: string
  /** Current document's language + slug. */
  current: {language: string; slug: string}
  /**
   * Maps a slug to its path within a locale. Receives the target `language` too,
   * so paths whose segment differs per locale (e.g. `/projektit` vs `/projects`)
   * resolve correctly for each hreflang entry.
   */
  toPath: (slug: string, language: string) => string
}

/**
 * Produces `alternates` metadata (canonical + hreflang languages) by resolving
 * the actual translated slugs for the document, so each language points at its
 * real localized URL — the correct setup for multilingual SEO.
 */
export async function hreflangAlternates({
  docId,
  current,
  toPath,
}: AlternatesArgs): Promise<Metadata['alternates']> {
  const languages: Record<string, string> = {
    [current.language]: `${base}${localePath(current.language, toPath(current.slug, current.language))}`,
  }

  if (docId) {
    const data = await client.fetch(translationsQuery, {id: docId})
    for (const t of data?.translations ?? []) {
      if (t?.language && t?.slug && t.language !== current.language) {
        languages[t.language] = `${base}${localePath(t.language, toPath(t.slug, t.language))}`
      }
    }
  }

  return {
    canonical: languages[current.language],
    languages: {
      ...languages,
      'x-default': languages[routing.defaultLocale] ?? languages[current.language],
    },
  }
}
