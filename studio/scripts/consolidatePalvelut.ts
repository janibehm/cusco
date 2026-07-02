import {getCliClient} from 'sanity/cli'

// Removes the duplicate Finnish "palvelut" document (b4960613) that ended up in
// the Services translation group alongside the canonical fi doc (acecdce2).
// Unlinks it from the translation metadata, then deletes it (published+draft).
//
//   cd studio && npx sanity exec scripts/consolidatePalvelut.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const DUPLICATE_ID = 'b4960613-231a-4df7-813c-630ac28d6e52'
const METADATA_ID = '4dad630b-882c-48c7-bff0-0d0f5d7de7ef'

async function run() {
  // 1. Remove the duplicate's entry from the translation metadata.
  await client
    .patch(METADATA_ID)
    .unset([`translations[value._ref=="${DUPLICATE_ID}"]`])
    .commit()
  console.log('✓ Unlinked duplicate from translation metadata.')

  // 2. Delete the duplicate document (published + draft).
  for (const docId of [DUPLICATE_ID, `drafts.${DUPLICATE_ID}`]) {
    const exists: boolean = await client.fetch(`defined(*[_id==$id][0]._id)`, {id: docId})
    if (exists) {
      await client.delete(docId)
      console.log(`✓ Deleted ${docId}`)
    }
  }
  console.log('Done.')
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
