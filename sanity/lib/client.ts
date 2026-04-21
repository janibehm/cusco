import {createClient} from 'next-sanity'

import {apiVersion, dataset, projectId, studioUrl} from '@/sanity/lib/api'
import {token} from '@/sanity/lib/token'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // In development, prefer the API host over the CDN to reduce transient local timeout issues.
  useCdn: process.env.NODE_ENV === 'production',
  token, // Required if you have a private dataset
  stega: {studioUrl},
})
