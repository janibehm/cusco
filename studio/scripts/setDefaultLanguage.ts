import {getCliClient} from 'sanity/cli'

// Marks all existing `page` and `project` documents as Finnish so the
// document-internationalization plugin recognizes them and the language-filtered
// frontend queries return them. Run once after enabling i18n:
//
//   cd studio && npx sanity exec scripts/setDefaultLanguage.ts --with-user-token
//
// Safe to re-run: it only patches documents that don't already have a language.

const client = getCliClient({apiVersion: '2025-09-25'})

const DEFAULT_LANGUAGE = 'fi'

async function run() {
  const docs: {_id: string}[] = await client.fetch(
    `*[_type in ["page", "project"] && !defined(language)]{_id}`,
  )

  if (docs.length === 0) {
    console.log('✓ Nothing to do — every page/project already has a language.')
    return
  }

  let tx = client.transaction()
  for (const doc of docs) {
    tx = tx.patch(doc._id, (p) => p.setIfMissing({language: DEFAULT_LANGUAGE}))
  }
  await tx.commit()
  console.log(`✓ Set language="${DEFAULT_LANGUAGE}" on ${docs.length} document(s).`)
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
