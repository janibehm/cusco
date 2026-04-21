import {defineQuery} from 'next-sanity'

export const settingsQuery = defineQuery(`
  *[_type == "settings"][0]{
    ...,
    footerButton {
      ...,
      link {
        ...,
        "page": page->slug.current,
        "post": post->slug.current
      }
    }
  }
`)

const linkReference = /* groq */ `
  _type == "link" => {
    "page": page->slug.current,
    "post": post->slug.current
  }
`

const linkFields = /* groq */ `
  link {
      ...,
      ${linkReference}
      }
`

export const getPageQuery = defineQuery(`
  *[_type == 'page' && slug.current == $slug][0]{
    _id,
    _type,
    name,
    slug,
    heading,
    subheading,
    "pageBuilder": pageBuilder[]{
      ...,
      _type == "callToAction" => {
        ...,
        button {
          ...,
          ${linkFields}
        }
      },
      _type == "hero" => {
        ...,
        button {
          ...,
          ${linkFields}
        }
      },
      _type == "homeHero" => {
        ...,
        primaryButton {
          ...,
          ${linkFields}
        },
        secondaryButton {
          ...,
          ${linkFields}
        }
      },
      _type == "ctaBand" => {
        ...,
        button {
          ...,
          ${linkFields}
        }
      },
      _type == "featureColumns" => {
        ...,
        button {
          ...,
          ${linkFields}
        }
      },
      _type == "projectGrid" => {
        ...,
        allProjectsLink {
          ...,
          ${linkReference}
        },
        projects[] {
          ...,
          ${linkFields}
        }
      },
      _type == "servicesOverview" => {
        ...,
        services[] {
          ...,
          ${linkFields}
        }
      }
    }
  }
`)

export const allPagesQuery = defineQuery(`
  *[_type == 'page' && defined(slug.current)]{
    "slug": slug.current
  }
`)
