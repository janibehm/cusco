import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {setRequestLocale} from 'next-intl/server'

import PageBuilderPage from '@/app/components/PageBuilder'
import {getPageQuery, allPagesQuery} from '@/sanity/lib/queries'
import {sanityFetch} from '@/sanity/lib/live'
import {client} from '@/sanity/lib/client'
import {GetPageQueryResult} from '@/sanity.types'
import {hreflangAlternates} from '@/app/seo'
import {routing} from '@/i18n/routing'

type Props = {
  params: Promise<{slug: string; locale: string}>
}

export async function generateStaticParams() {
  const pages = await client.fetch(allPagesQuery)

  return (
    pages
      // The home page (slug "home") is served by the locale root, not [slug].
      ?.filter((page) => page.slug && page.slug !== 'home')
      .map((page) => ({
        locale: page.language ?? routing.defaultLocale,
        slug: page.slug as string,
      })) ?? []
  )
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug, locale} = await params
  const page = await client.fetch(getPageQuery, {slug, language: locale})
  if (!page?._id) return {}
  return {
    title: page.metaTitle || page.name,
    description: page.metaDescription || undefined,
    alternates: await hreflangAlternates({
      docId: page._id,
      current: {language: locale, slug},
      toPath: (s) => `/${s}`,
    }),
  }
}

export default async function Page({params}: Props) {
  const {slug, locale} = await params
  setRequestLocale(locale)

  const {data: page} = await sanityFetch({
    query: getPageQuery,
    params: {slug, language: locale},
  })

  if (!page?._id) {
    notFound()
  }

  return <PageBuilderPage page={page as GetPageQueryResult} />
}
