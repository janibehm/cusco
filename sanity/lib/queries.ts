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

const projectFields = /* groq */ `
  _id,
  _type,
  title,
  "slug": slug.current,
  number,
  category,
  year,
  description,
  websiteUrl,
  "previewVideoUrl": coalesce(previewVideo.asset->url, previewVideoUrl),
  tags,
  technologies,
  coverImage,
  kleinAccent,
  brief,
  process,
  design,
  technology,
  result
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
      _type == "pageHero" => {
        ...,
        video {
          asset->{
            url,
            mimeType
          }
        }
      },
      _type == "serviceHero" => {
        ...,
        video {
          asset->{
            url,
            mimeType
          }
        }
      },
      _type == "homeHero" => {
        ...,
        video {
          asset->{
            url,
            mimeType
          }
        },
        videoLow {
          asset->{
            url,
            mimeType
          }
        },
        "posterUrl": poster.asset->url,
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
          ${linkFields},
          "previewVideoUrl": coalesce(previewVideo.asset->url, previewVideoUrl)
        }
      },
      _type == "projectsShowcase" => {
        ...,
        video {
          asset->{
            url,
            mimeType
          }
        },
        button {
          ...,
          ${linkFields}
        },
        ctaButton {
          ...,
          ${linkFields}
        },
        projects[]-> {
          ${projectFields}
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

export const getProjectQuery = defineQuery(`
  *[_type == 'project' && slug.current == $slug][0]{
    ${projectFields}
  }
`)

export const allProjectsQuery = defineQuery(`
  *[_type == 'project' && defined(slug.current)]{
    "slug": slug.current
  }
`)

export const projectsNavQuery = defineQuery(`
  *[_type == 'project' && defined(slug.current)] | order(number asc){
    title,
    "slug": slug.current,
    number,
    category,
    description,
    websiteUrl,
    coverImage
  }
`)
