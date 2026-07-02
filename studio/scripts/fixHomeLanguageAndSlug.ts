import {getCliClient} from 'sanity/cli'

// Repairs Finnish page docs whose language/slug got cleared: restores the
// Finnish home (language=fi, slug=home) and the Finnish projects index
// (language=fi). Patches both published and draft versions. Run:
//
//   cd studio && npx sanity exec scripts/fixHomeLanguageAndSlug.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const FIXES: {id: string; set: Record<string, unknown>; label: string}[] = [
  {
    id: 'fL2fwL9kA1zilMpLasUYGM',
    set: {language: 'fi', 'slug.current': 'home'},
    label: 'Finnish home',
  },
  {
    id: 'ff90cb2a-923b-449c-8fe5-391f6458e947',
    set: {language: 'fi'},
    label: 'Finnish projects index',
  },
]

async function run() {
  for (const fix of FIXES) {
    for (const docId of [fix.id, `drafts.${fix.id}`]) {
      const exists: boolean = await client.fetch(`defined(*[_id==$id][0]._id)`, {id: docId})
      if (!exists) continue
      await client.patch(docId).set(fix.set).commit()
      console.log(`✓ ${fix.label}: patched ${docId}`)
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
