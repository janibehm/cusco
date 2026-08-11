import {getCliClient} from 'sanity/cli'

// Removes the eyebrow ("⟶ OTA YHTEYTTÄ" / "⟶ GET IN TOUCH") from the Contact
// page hero in every language, drafts included. Run:
//
//   cd studio && npx sanity exec scripts/removeContactHeroEyebrow.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

async function run() {
  const pages: {_id: string; slug?: string; keys: string[]}[] = await client.fetch(
    `*[_type=="page" && count(pageBuilder[_type=="contactHero" && defined(eyebrow)]) > 0]{
      _id,
      "slug": slug.current,
      "keys": pageBuilder[_type=="contactHero" && defined(eyebrow)]._key
    }`,
  )

  if (!pages.length) {
    console.log('! No contactHero blocks with an eyebrow found (already removed?).')
    return
  }

  for (const page of pages) {
    await client
      .patch(page._id)
      .unset(page.keys.map((key) => `pageBuilder[_key=="${key}"].eyebrow`))
      .commit()
    console.log(`✓ Removed contactHero eyebrow: ${page.slug} (${page._id})`)
  }
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
