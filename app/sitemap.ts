import {MetadataRoute} from 'next'
import {allPagesQuery, allProjectsQuery} from '@/sanity/lib/queries'
import {client} from '@/sanity/lib/client'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'

  const pages = await client.fetch(allPagesQuery)
  const projects = await client.fetch(allProjectsQuery)

  const pageUrls: MetadataRoute.Sitemap = pages?.map((page: {slug: string}) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  })) || []

  const projectUrls: MetadataRoute.Sitemap = projects?.map((project: {slug: string}) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })) || []

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...pageUrls,
    ...projectUrls,
  ]
}
