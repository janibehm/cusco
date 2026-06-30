import {getCliClient} from 'sanity/cli'

// Corrective one-off: fixes page documents that carry a FINNISH slug but are
// mislabeled with a non-Finnish language. A Finnish slug on a non-fi document
// is unambiguously wrong, so this cannot touch legitimate English content. Run:
//
//   cd studio && npx sanity exec scripts/ensureFinnishPages.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

// The known Finnish slugs (must match i18n/pages.ts + the home page).
const FINNISH_SLUGS = ['home', 'palvelut', 'meista', 'projektit', 'yhteystiedot']

async function run() {
  const docs: {_id: string; language?: string; slug?: string}[] = await client.fetch(
    `*[_type == "page" && slug.current in $slugs && coalesce(language, "fi") != "fi"]{_id, language, "slug": slug.current}`,
    {slugs: FINNISH_SLUGS},
  )

  if (docs.length === 0) {
    console.log('✓ No mislabeled Finnish pages found.')
    return
  }

  let tx = client.transaction()
  for (const doc of docs) {
    tx = tx.patch(doc._id, (p) => p.set({language: 'fi'}))
    console.log(`  ${doc.slug} (${doc._id}): ${doc.language ?? '(none)'} → fi`)
  }
  await tx.commit()
  console.log(`✓ Fixed ${docs.length} mislabeled Finnish page(s).`)
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
