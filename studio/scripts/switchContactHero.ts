import {getCliClient} from 'sanity/cli'

// Switches the Contact (yhteystiedot) page's hero block from pageHero to the
// new contactHero block type. The field shape is identical, so all content is
// preserved — only the block _type changes. Run:
//
//   cd studio && npx sanity exec scripts/switchContactHero.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

async function run() {
  const page: {_id: string; key?: string} | null = await client.fetch(
    `*[_type=="page" && slug.current=="yhteystiedot" && language=="fi"][0]{
      _id,
      "key": pageBuilder[_type=="pageHero"][0]._key
    }`,
  )

  if (!page?._id) {
    console.log('! Finnish "yhteystiedot" page not found.')
    return
  }
  if (!page.key) {
    console.log('! No pageHero block found on the Contact page (already switched?).')
    return
  }

  await client
    .patch(page._id)
    .set({[`pageBuilder[_key=="${page.key}"]._type`]: 'contactHero'})
    .commit()
  console.log('✓ Switched Contact page hero: pageHero → contactHero.')
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
