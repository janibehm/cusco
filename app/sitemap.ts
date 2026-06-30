import {MetadataRoute} from 'next'
import {allPagesQuery, allProjectsQuery} from '@/sanity/lib/queries'
import {client} from '@/sanity/lib/client'
import {localePath} from '@/app/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

  const pages = await client.fetch(allPagesQuery)
  const projects = await client.fetch(allProjectsQuery)

  // Home pages (slug "home") live at the locale root; other pages at /<slug>.
  const pageUrls: MetadataRoute.Sitemap = (pages ?? [])
    .filter((page) => page.slug)
    .map((page) => ({
      url: `${baseUrl}${localePath(page.language, page.slug === 'home' ? '' : `/${page.slug}`)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: page.slug === 'home' ? 1 : 0.8,
    }))

  const projectUrls: MetadataRoute.Sitemap = (projects ?? [])
    .filter((project) => project.slug)
    .map((project) => ({
      url: `${baseUrl}${localePath(project.language, `/projects/${project.slug}`)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

  return [...pageUrls, ...projectUrls]
}
