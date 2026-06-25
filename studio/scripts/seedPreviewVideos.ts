import {getCliClient} from 'sanity/cli'

// Run with the logged-in user's token:
//   cd studio && npx sanity exec scripts/seedPreviewVideos.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const VIDEO_URL =
  'https://cdn.sanity.io/files/pne9p7u3/production/bedcebd72c0312f9f2fe60b78c04673f42e776bb.mp4'

const slugs = ['noetic', 'lumina', 'meridian']

async function run() {
  // 1) Project documents → set previewVideoUrl (used by the projektit page previews).
  for (const slug of slugs) {
    const id = await client.fetch(`*[_type=="project" && slug.current==$slug][0]._id`, {slug})
    if (!id) {
      console.warn(`! Project "${slug}" not found, skipped`)
      continue
    }
    await client.patch(id).set({previewVideoUrl: VIDEO_URL}).commit()
    console.log(`✓ previewVideoUrl set on "${slug}"`)
  }

  // 2) Home "Projektit" grid items → set previewVideoUrl on each.
  const home = await client.fetch(
    `*[_type=="page" && slug.current=="home"][0]{_id, "key": pageBuilder[_type=="projectGrid"][0]._key, "projectKeys": pageBuilder[_type=="projectGrid"][0].projects[]._key}`,
  )
  if (!home?._id || !home?.key) throw new Error('Home page or projectGrid block not found')

  const patch = client.patch(home._id)
  for (const projectKey of home.projectKeys ?? []) {
    patch.set({[`pageBuilder[_key=="${home.key}"].projects[_key=="${projectKey}"].previewVideoUrl`]: VIDEO_URL})
  }
  await patch.commit()
  console.log(`✓ previewVideoUrl set on ${home.projectKeys?.length ?? 0} home grid items`)
}

run().then(
  () => process.exit(0),
  (err) => {
    console.error(err)
    process.exit(1)
  },
)
