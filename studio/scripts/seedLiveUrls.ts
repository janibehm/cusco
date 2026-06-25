import {getCliClient} from 'sanity/cli'

// Run with the logged-in user's token:
//   cd studio && npx sanity exec scripts/seedLiveUrls.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const proj = (
  key: string,
  number: string,
  name: string,
  tagline: string,
  category: string,
  url: string,
  slug: string,
) => ({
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

const siteUrls: Record<string, string> = {
  noetic: 'https://noetic-chi.vercel.app/',
  lumina: 'https://lumina-theta-amber.vercel.app/',
  meridian: 'https://biopack-beta.vercel.app/',
}

async function run() {
  // 1) Home "Projektit" grid → replace projects with the three live cases.
  const home = await client.fetch(
    `*[_type=="page" && slug.current=="home"][0]{_id, "key": pageBuilder[_type=="projectGrid"][0]._key}`,
  )
  if (!home?._id || !home?.key) throw new Error('Home page or projectGrid block not found')

  await client
    .patch(home._id)
    .set({[`pageBuilder[_key=="${home.key}"].projects`]: projects})
    .commit()
  console.log('✓ Home projectGrid set to 3 live cases')

  // 2) Project documents → set websiteUrl so the projects page previews go live.
  for (const [slug, websiteUrl] of Object.entries(siteUrls)) {
    const id = await client.fetch(`*[_type=="project" && slug.current==$slug][0]._id`, {slug})
    if (!id) {
      console.warn(`! Project "${slug}" not found, skipped`)
      continue
    }
    await client.patch(id).set({websiteUrl}).commit()
    console.log(`✓ websiteUrl set on "${slug}"`)
  }
}

run().then(
  () => process.exit(0),
  (err) => {
    console.error(err)
    process.exit(1)
  },
)
