import {createClient} from '@sanity/client'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'pne9p7u3',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-09-25',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

const BLOCK_KEY = '5321785a4dfa'

const copy = {
  fi: {ctaTitle: 'Seuraava projekti voisi olla sinun.', ctaLabel: 'Aloita tästä'},
  en: {ctaTitle: 'The next project could be yours.', ctaLabel: 'Start here'},
}

const pages = await client.fetch(
  `*[_type=="page" && slug.current=="home"]{ _id, "language": coalesce(language, "fi") }`,
)

for (const page of pages) {
  const c = copy[page.language]
  if (!c) {
    console.warn(`No CTA copy for language "${page.language}" (${page._id}), skipping.`)
    continue
  }
  await client
    .patch(page._id)
    .set({
      [`pageBuilder[_key=="${BLOCK_KEY}"].ctaTitle`]: c.ctaTitle,
      [`pageBuilder[_key=="${BLOCK_KEY}"].ctaLabel`]: c.ctaLabel,
    })
    .commit()
  console.log(`Set CTA (${page.language}) on ${page._id}: "${c.ctaTitle}"`)
}
