import {getCliClient} from 'sanity/cli'
import {randomUUID} from 'node:crypto'

// Creates the English page documents (URL/slug + required name only — no
// content) and links each as a translation of its Finnish counterpart so they
// show up under the Translations menu in Studio. Idempotent + cleans up any
// orphaned translation.metadata. Run:
//
//   cd studio && npx sanity exec scripts/createEnglishPages.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

// Finnish slug -> English slug + English page name. Keep slugs in sync with
// i18n/pages.ts (the English column).
const PAIRS = [
  {fi: 'home', en: 'home', name: 'Home'},
  {fi: 'palvelut', en: 'services', name: 'Services'},
  {fi: 'meista', en: 'about', name: 'About'},
  {fi: 'projektit', en: 'projects', name: 'Projects'},
  {fi: 'yhteystiedot', en: 'contact', name: 'Contact'},
]

const arrayKey = () => randomUUID().replace(/-/g, '').slice(0, 12)
const weakRef = (id: string) => ({_type: 'reference', _ref: id, _weak: true})

async function run() {
  // 1. Remove orphaned translation.metadata (any whose references no longer exist).
  const metas: {_id: string; refs: (string | null)[]}[] = await client.fetch(
    `*[_type=="translation.metadata"]{_id, "refs": translations[].value._ref}`,
  )
  for (const m of metas) {
    const refs = (m.refs ?? []).filter(Boolean) as string[]
    const present: number = await client.fetch(`count(*[_id in $ids])`, {ids: refs})
    if (present < refs.length) {
      await client.delete(m._id)
      console.log(`  removed orphaned metadata ${m._id}`)
    }
  }

  // 2. Create English pages + link translations.
  for (const pair of PAIRS) {
    const fi: {_id: string} | null = await client.fetch(
      `*[_type=="page" && language=="fi" && slug.current==$s][0]{_id}`,
      {s: pair.fi},
    )
    if (!fi?._id) {
      console.log(`  ! no Finnish page for "${pair.fi}" — skipping`)
      continue
    }

    let en: {_id: string} | null = await client.fetch(
      `*[_type=="page" && language=="en" && slug.current==$s][0]{_id}`,
      {s: pair.en},
    )
    if (!en?._id) {
      const created = await client.create({
        _id: randomUUID(),
        _type: 'page',
        language: 'en',
        name: pair.name,
        slug: {_type: 'slug', current: pair.en},
      })
      en = {_id: created._id}
      console.log(`  created EN page /${pair.en === 'home' ? '' : pair.en} (${pair.name})`)
    } else {
      console.log(`  EN page "${pair.en}" already exists`)
    }

    // Link fi <-> en via translation.metadata (skip if already linked).
    const linked: {_id: string} | null = await client.fetch(
      `*[_type=="translation.metadata" && references($fi) && references($en)][0]{_id}`,
      {fi: fi._id, en: en._id},
    )
    if (!linked?._id) {
      const stale: {_id: string}[] = await client.fetch(
        `*[_type=="translation.metadata" && references($fi)]{_id}`,
        {fi: fi._id},
      )
      for (const s of stale) await client.delete(s._id)

      await client.create({
        _id: randomUUID(),
        _type: 'translation.metadata',
        schemaTypes: ['page'],
        translations: [
          {_key: arrayKey(), value: weakRef(fi._id)},
          {_key: arrayKey(), value: weakRef(en._id)},
        ],
      })
      console.log(`  linked ${pair.fi} ↔ ${pair.en}`)
    }
  }
  console.log('✓ Done')
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
