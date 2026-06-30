import {getCliClient} from 'sanity/cli'

// Switches the About (meista) page's hero block from pageHero to the new
// aboutHero block type. Field shape is identical, so content is preserved —
// only the block _type changes (the now-unused narrowTitle field is dropped).
// Run:
//
//   cd studio && npx sanity exec scripts/switchAboutHero.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

async function run() {
  const page: {_id: string; key?: string} | null = await client.fetch(
    `*[_type=="page" && slug.current=="meista" && language=="fi"][0]{
      _id,
      "key": pageBuilder[_type=="pageHero"][0]._key
    }`,
  )

  if (!page?._id) {
    console.log('! Finnish "meista" page not found.')
    return
  }
  if (!page.key) {
    console.log('! No pageHero block found on the About page (already switched?).')
    return
  }

  await client
    .patch(page._id)
    .set({[`pageBuilder[_key=="${page.key}"]._type`]: 'aboutHero'})
    .unset([`pageBuilder[_key=="${page.key}"].narrowTitle`])
    .commit()
  console.log('✓ Switched About page hero: pageHero → aboutHero.')
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
