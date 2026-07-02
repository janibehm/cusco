import {getCliClient} from 'sanity/cli'

// Restores languages on page docs whose language field got cleared. Patches
// published + draft. Run:
//
//   cd studio && npx sanity exec scripts/repairPageLanguages.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const FIXES: {id: string; language: string; label: string}[] = [
  {id: 'fL2fwL9kA1zilMpLasUYGM', language: 'fi', label: 'home (fi)'},
  {id: '1d796bae-0bdd-4652-bc7f-342b23a9ce0a', language: 'en', label: 'home (en)'},
  {id: 'ff90cb2a-923b-449c-8fe5-391f6458e947', language: 'fi', label: 'projektit (fi)'},
  {id: '11a96821-00a1-4f54-9919-f835410b1013', language: 'en', label: 'projects (en)'},
]

async function run() {
  for (const fix of FIXES) {
    for (const docId of [fix.id, `drafts.${fix.id}`]) {
      const exists: boolean = await client.fetch(`defined(*[_id==$id][0]._id)`, {id: docId})
      if (!exists) continue
      await client.patch(docId).set({language: fix.language}).commit()
      console.log(`✓ ${fix.label}: ${docId} → ${fix.language}`)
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
