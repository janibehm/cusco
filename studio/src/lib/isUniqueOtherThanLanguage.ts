import type {SlugValidationContext} from 'sanity'

/**
 * Slug uniqueness check that is scoped to the document's language.
 *
 * With document-level internationalization each language has its own document,
 * so the Finnish and English versions of a page legitimately share the same
 * slug (e.g. both "home"). The default uniqueness check compares across ALL
 * documents and would wrongly flag that as "URL already in use", blocking
 * publishing. This only flags a clash within the same language.
 */
export async function isUniqueOtherThanLanguage(
  slug: string,
  context: SlugValidationContext,
): Promise<boolean> {
  const {document, getClient} = context
  if (!document?.language) {
    return true
  }
  const client = getClient({apiVersion: '2025-02-19'})
  const id = document._id.replace(/^drafts\./, '')
  const params = {
    draft: `drafts.${id}`,
    published: id,
    language: document.language,
    slug,
  }
  const query = `!defined(*[
    _type == $type &&
    !(_id in [$draft, $published]) &&
    slug.current == $slug &&
    language == $language
  ][0]._id)`
  return client.fetch(query, {...params, type: document._type})
}
