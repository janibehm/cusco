import {MetadataRoute} from 'next'
import {allPagesQuery, allProjectsQuery} from '@/sanity/lib/queries'
import {client} from '@/sanity/lib/client'
import {localePath, siteBaseUrl} from '@/app/seo'
import {caseStudyPath} from '@/i18n/pages'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteBaseUrl || 'https://example.com'

  const pages = await client.fetch(allPagesQuery)
  const projects = await client.fetch(allProjectsQuery)

  // Home pages (slug "home") live at the locale root; other pages at /<slug>.
  const pageUrls: MetadataRoute.Sitemap = (pages ?? [])
    .filter((page) => page.slug)
    .map((page) => ({
      url: `${baseUrl}${localePath(page.language, page.slug === 'home' ? '' : `/${page.slug}`)}`,
      lastModified: page._updatedAt ? new Date(page._updatedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: page.slug === 'home' ? 1 : 0.8,
    }))

  const projectUrls: MetadataRoute.Sitemap = (projects ?? [])
    .filter((project) => project.slug)
    .map((project) => ({
      // Finnish case studies live at /projektit/<slug>, English at /projects/<slug>
      // (with the /en prefix). caseStudyPath localizes the segment; localePath
      // adds the locale prefix.
      url: `${baseUrl}${localePath(project.language, caseStudyPath(project.slug as string, project.language))}`,
      lastModified: project._updatedAt ? new Date(project._updatedAt) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

  return [...pageUrls, ...projectUrls]
}
