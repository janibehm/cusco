import {getCliClient} from 'sanity/cli'

// Renames the Finnish marketing-page slugs from English to Finnish so the
// Finnish site serves Finnish URLs (e.g. /palvelut instead of /services).
// Only touches Finnish documents (language == "fi" or unset); English docs
// keep their English slugs. Run once:
//
//   cd studio && npx sanity exec scripts/renameFinnishSlugs.ts --with-user-token
//
// Safe to re-run: only patches docs whose slug still matches the old value.

const client = getCliClient({apiVersion: '2025-09-25'})

// old English slug -> new Finnish slug. Keep in sync with i18n/pages.ts.
const RENAME: Record<string, string> = {
  services: 'palvelut',
  about: 'meista',
  projects: 'projektit',
  contact: 'yhteystiedot',
}

async function run() {
  const oldSlugs = Object.keys(RENAME)
  const docs: {_id: string; slug?: {current?: string}}[] = await client.fetch(
    `*[_type == "page" && coalesce(language, "fi") == "fi" && slug.current in $oldSlugs]{_id, slug}`,
    {oldSlugs},
  )

  if (docs.length === 0) {
    console.log('✓ Nothing to rename — no Finnish pages with the old English slugs.')
    return
  }

  let tx = client.transaction()
  for (const doc of docs) {
    const current = doc.slug?.current
    if (current && RENAME[current]) {
      tx = tx.patch(doc._id, (p) => p.set({'slug.current': RENAME[current]}))
      console.log(`  ${current} → ${RENAME[current]}`)
    }
  }
  await tx.commit()
  console.log(`✓ Renamed ${docs.length} Finnish page slug(s).`)
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
