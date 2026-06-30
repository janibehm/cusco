/**
 * Sanity Studio Configuration
 * Learn more: https://www.sanity.io/docs/configuration
 */

import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './src/schemaTypes'
import {structure} from './src/structure'
import {unsplashImageAsset} from 'sanity-plugin-asset-source-unsplash'
import {
  presentationTool,
  defineDocuments,
  defineLocations,
  type DocumentLocation,
} from 'sanity/presentation'
import {assist} from '@sanity/assist'
import {documentInternationalization} from '@sanity/document-internationalization'

// Environment variables for project configuration
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'your-projectID'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

// Supported content languages. `fi` is the default (served at the site root);
// `en` is served under the /en path. Keep this in sync with the frontend
// `i18n/routing.ts` locales.
export const supportedLanguages = [
  {id: 'fi', title: 'Suomi'},
  {id: 'en', title: 'English'},
] as const
export const defaultLanguage = supportedLanguages[0].id

// URL for preview functionality, defaults to localhost:3000 if not set
const SANITY_STUDIO_PREVIEW_URL = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000'

// Define the home location for the presentation tool
const homeLocation = {
  title: 'Home',
  href: '/',
} satisfies DocumentLocation

// resolveHref() is a convenience function that resolves the URL
// path for different document types and used in the presentation tool.
// English documents live under the /en path; Finnish (default) at the root.
function resolveHref(documentType?: string, slug?: string, language?: string): string | undefined {
  const prefix = language && language !== defaultLanguage ? `/${language}` : ''
  switch (documentType) {
    case 'post':
      return slug ? `${prefix}/posts/${slug}` : undefined
    case 'page':
      if (!slug) return undefined
      return slug === 'home' ? prefix || '/' : `${prefix}/${slug}`
    default:
      console.warn('Invalid document type:', documentType)
      return undefined
  }
}

// Main Sanity configuration
export default defineConfig({
  name: 'default',
  title: 'Company Website',

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure,
    }),
    // Presentation tool configuration for Visual Editing
    presentationTool({
      previewUrl: {
        origin: SANITY_STUDIO_PREVIEW_URL,
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
      resolve: {
        mainDocuments: defineDocuments([
          {
            route: '/',
            filter: `_type == "settings" && _id == "siteSettings"`,
          },
          {
            route: '/en/:slug',
            filter: `_type == "page" && language == "en" && slug.current == $slug || _id == $slug`,
          },
          {
            route: '/:slug',
            filter: `_type == "page" && slug.current == $slug || _id == $slug`,
          },
          {
            route: '/posts/:slug',
            filter: `_type == "post" && slug.current == $slug || _id == $slug`,
          },
        ]),
        locations: {
          settings: defineLocations({
            locations: [homeLocation],
            message: 'This document is used on all pages',
            tone: 'caution',
          }),
          page: defineLocations({
            select: {
              name: 'name',
              slug: 'slug.current',
              language: 'language',
            },
            resolve: (doc) => ({
              locations: [
                {
                  title: doc?.name || 'Untitled',
                  href: resolveHref('page', doc?.slug, doc?.language)!,
                },
              ],
            }),
          }),
          post: defineLocations({
            select: {
              title: 'title',
              slug: 'slug.current',
            },
            resolve: (doc) => ({
              locations: [
                {
                  title: doc?.title || 'Untitled',
                  href: resolveHref('post', doc?.slug)!,
                },
                {title: 'Home', href: '/'},
              ],
            }),
          }),
        },
      },
    }),
    // Document-level internationalization: maintains separate FI/EN documents
    // linked together, with a language field + translations menu in the editor.
    documentInternationalization({
      supportedLanguages: supportedLanguages.map((l) => ({...l})),
      schemaTypes: ['page', 'project'],
    }),
    // AI Assist plugin
    assist(),
    // Unsplash image asset source
    unsplashImageAsset(),
    // Vision tool for testing GROQ queries
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
