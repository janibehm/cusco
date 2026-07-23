import {MetadataRoute} from 'next'
import {siteBaseUrl} from '@/app/seo'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteBaseUrl || 'https://cusco.fi'
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Studio is hosted separately (cusco-studio.sanity.studio); keep internal
      // API routes (e.g. draft-mode) out of search.
      disallow: '/api/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
