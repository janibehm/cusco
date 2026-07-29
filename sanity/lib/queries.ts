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
  websiteLinkText,
  "previewVideoUrl": coalesce(previewVideo.asset->url, previewVideoUrl),
  tags,
  technologies,
  salesHeading,
  coverImage,
  kleinAccent,
  brief[]{ ..., markDefs[]{ ..., ${linkReference} } },
  process[]{ ..., markDefs[]{ ..., ${linkReference} } },
  design[]{ ..., markDefs[]{ ..., ${linkReference} } },
  technology[]{ ..., markDefs[]{ ..., ${linkReference} } },
  result[]{ ..., markDefs[]{ ..., ${linkReference} } }
`

export const getPageQuery = defineQuery(`
  *[_type == 'page' && slug.current == $slug && coalesce(language, "fi") == $language]
    | order(count(pageBuilder) desc)[0]{
    _id,
    _type,
    name,
    slug,
    heading,
    subheading,
    metaTitle,
    metaDescription,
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
      _type == "contactHero" => {
        ...,
        video {
          asset->{
            url,
            mimeType
          }
        }
      },
      _type == "aboutHero" => {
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
        },
        "posterUrl": poster.asset->url
      },
      _type == "homeHero" => {
        ...,
        video {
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
        ctaLink {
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
    "slug": slug.current,
    "language": coalesce(language, "fi"),
    _updatedAt
  }
`)

export const getProjectQuery = defineQuery(`
  *[_type == 'project' && slug.current == $slug && coalesce(language, "fi") == $language][0]{
    ${projectFields}
  }
`)

export const allProjectsQuery = defineQuery(`
  *[_type == 'project' && defined(slug.current)]{
    "slug": slug.current,
    "language": coalesce(language, "fi"),
    _updatedAt
  }
`)

// Given a document _id, returns its sibling translations (language + slug)
// from the document-internationalization metadata, for building hreflang tags.
export const translationsQuery = defineQuery(`
  *[_type == "translation.metadata" && references($id)][0]{
    "translations": translations[]{
      "language": _key,
      "slug": value->slug.current
    }
  }
`)

export const projectsNavQuery = defineQuery(`
  *[_type == 'project' && defined(slug.current) && coalesce(language, "fi") == $language] | order(number asc){
    title,
    "slug": slug.current,
    number,
    category,
    description,
    websiteUrl,
    coverImage
  }
`)
