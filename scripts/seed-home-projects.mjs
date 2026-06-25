/**
 * Seeds the home "Projektit" (projectGrid) block with the three live case studies
 * (Noetic, Lumina, Meridian) including their live-site URLs for the iframe preview.
 *
 * Run from the project root with a write-enabled Sanity token:
 *   SANITY_API_WRITE_TOKEN=sk... node scripts/seed-home-projects.mjs
 *
 * The token must have "Editor"/"Maintainer" (update) permission on the dataset.
 */
import {createClient} from '@sanity/client'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'pne9p7u3',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-09-25',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

const BLOCK_KEY = '5321785a4dfa'

const proj = (key, number, name, tagline, category, url, slug) => ({
  _key: key,
  _type: 'object',
  number,
  name,
  tagline,
  category,
  url,
  featured: number === '01',
  link: {_type: 'link', linkType: 'href', href: `/projects/${slug}`, openInNewTab: false},
})

const projects = [
  proj('case-noetic', '01', 'Noetic',
    'Tuotesivusto, joka myy monimutkaisen alustan yhdellä vierityksellä.',
    'Teksti- ja UI-vetoinen', 'https://noetic-chi.vercel.app/', 'noetic'),
  proj('case-lumina', '02', 'Lumina',
    'Kun maksuinfrastruktuuri tehdään näkyväksi 3D:n avulla.',
    'Animaatio- ja 3D-vetoinen', 'https://lumina-theta-amber.vercel.app/', 'lumina'),
  proj('case-meridian', '03', 'Meridian',
    'Kun verkkosivu myy käsityön.',
    'Kuvavetoinen', 'https://biopack-beta.vercel.app/', 'meridian'),
]

const page = await client.fetch(`*[_type=="page" && slug.current=="home"][0]._id`)
if (!page) throw new Error('Home page not found')

await client
  .patch(page)
  .set({[`pageBuilder[_key=="${BLOCK_KEY}"].projects`]: projects})
  .commit()

console.log('Seeded home projectGrid with 3 live cases.')

// Also set the live-site URL on the project documents so the projects-page
// (projectsShowcase) previews embed the live iframe too.
const siteUrls = {
  noetic: 'https://noetic-chi.vercel.app/',
  lumina: 'https://lumina-theta-amber.vercel.app/',
  meridian: 'https://biopack-beta.vercel.app/',
}

for (const [slug, websiteUrl] of Object.entries(siteUrls)) {
  const id = await client.fetch(`*[_type=="project" && slug.current==$slug][0]._id`, {slug})
  if (!id) {
    console.warn(`Project "${slug}" not found, skipping websiteUrl.`)
    continue
  }
  await client.patch(id).set({websiteUrl}).commit()
  console.log(`Set websiteUrl on project "${slug}".`)
}
