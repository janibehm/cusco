// Removes the sphere carousel band (rectangleCarouselBand) from the About
// pages' pageBuilder. Run from studio/:
//   npx sanity exec scripts/removeAboutBallCarousel.ts --with-user-token
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2024-01-01'})

async function main() {
  const docs: Array<{_id: string; slug: string; keys: string[] | null}> = await client.fetch(
    `*[_type == "page" && slug.current in ["meista", "about"]]{
      _id,
      "slug": slug.current,
      "keys": pageBuilder[_type == "rectangleCarouselBand"]._key
    }`,
  )

  for (const doc of docs) {
    if (!doc.keys || doc.keys.length === 0) {
      console.log(`${doc._id} (${doc.slug}): no rectangleCarouselBand block, skipping`)
      continue
    }
    const paths = doc.keys.map((key) => `pageBuilder[_key=="${key}"]`)
    await client.patch(doc._id).unset(paths).commit()
    console.log(`${doc._id} (${doc.slug}): removed ${paths.join(', ')}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
