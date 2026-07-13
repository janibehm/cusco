import type {Metadata} from 'next'
import {getTranslations, setRequestLocale} from 'next-intl/server'

import PageBuilderPage from '@/app/components/PageBuilder'
import {getPageQuery} from '@/sanity/lib/queries'
import {sanityFetch} from '@/sanity/lib/live'
import {client} from '@/sanity/lib/client'
import {GetPageQueryResult} from '@/sanity.types'
import {hreflangAlternates} from '@/app/seo'

type Props = {
  params: Promise<{locale: string}>
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params
  const page = await client.fetch(getPageQuery, {slug: 'home', language: locale})
  return {
    ...(page?.metaTitle ? {title: page.metaTitle} : {}),
    ...(page?.metaDescription ? {description: page.metaDescription} : {}),
    alternates: await hreflangAlternates({
      docId: page?._id,
      current: {language: locale, slug: 'home'},
      toPath: () => '',
    }),
  }
}

export default async function Page({params}: Props) {
  const {locale} = await params
  setRequestLocale(locale)

  const {data: page} = await sanityFetch({
    query: getPageQuery,
    params: {slug: 'home', language: locale},
  })

  if (page?._id) {
    return <PageBuilderPage page={page as GetPageQueryResult} />
  }

  const t = await getTranslations('Home')
  return (
    <div className="container py-20 text-center">
      <h2 className="text-2xl">{t('notFoundTitle')}</h2>
      <p className="mt-2 text-gray-600">{t('notFoundBody')}</p>
    </div>
  )
}
