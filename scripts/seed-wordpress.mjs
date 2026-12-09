// Adds WordPress development / maintenance content (fi + en) to the site.
//
// Writes DRAFTS (drafts.<id>) so the changes can be reviewed in Studio before
// publishing. Pass --publish to write the published documents directly.
// Idempotent: anything already containing WordPress is left alone.
//
//   node --env-file=.env.local scripts/seed-wordpress.mjs [--publish]

import {createClient} from '@sanity/client'
import {readFileSync} from 'node:fs'
import {randomBytes} from 'node:crypto'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'pne9p7u3',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2025-09-25',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

const publish = process.argv.includes('--publish')
const key = () => randomBytes(6).toString('hex')
const block = (text) => ({
  _key: key(),
  _type: 'block',
  style: 'normal',
  markDefs: [],
  children: [{_key: key(), _type: 'span', marks: [], text}],
})
const hasWp = (s) => typeof s === 'string' && /wordpress/i.test(s)

const copy = {
  fi: {
    devItem: {
      label: 'WordPress-kehitys',
      description:
        'Toteutamme myös WordPress-sivustot räätälöidyllä teemalla, kun tuttu hallintapaneeli tai olemassa oleva sivusto on paras lähtökohta. Lopputulos on nopea, turvallinen ja helposti päivitettävä.',
    },
    devSubtitle: 'Next.js · Sanity · WordPress',
    maintItem: {
      label: 'WordPress-ylläpito',
      description:
        'Huolehdimme WordPress-sivuston ytimen, teemojen ja lisäosien päivityksistä sekä varmuuskopioista, jotta sivusto pysyy turvallisena ja toimivana.',
    },
    overviewDev:
      'Nopea, turvallinen, helposti ylläpidettävä – Next.js, Sanity tai WordPress. Lighthouse 95+, integraatiot toimivat.',
    faq: {
      question: 'Teettekö myös WordPress-sivustoja?',
      answer:
        'Kyllä. Rakennamme uusia WordPress-sivustoja sekä ylläpidämme, päivitämme ja kehitämme olemassa olevia. Suosittelemme alustaa aina tarpeen mukaan: WordPress sopii hyvin, kun tuttu hallintapaneeli tai laaja lisäosavalikoima on tärkeä, ja Next.js + Sanity, kun tavoitteena on maksimaalinen nopeus ja joustavuus.',
    },
  },
  en: {
    devItem: {
      label: 'WordPress development',
      description:
        'We also build WordPress sites with a custom theme when a familiar admin panel or an existing site is the best starting point. The result is fast, secure and easy to update.',
    },
    devSubtitle: 'Next.js · Sanity · WordPress',
    maintItem: {
      label: 'WordPress maintenance',
      description:
        'We keep WordPress core, themes and plugins up to date and backed up, so the site stays secure and working.',
    },
    overviewDev:
      'Fast, secure and easy to maintain — Next.js, Sanity or WordPress. Lighthouse 95+, integrations that work.',
    faq: {
      question: 'Do you also build WordPress sites?',
      answer:
        'Yes. We build new WordPress sites and maintain, update and develop existing ones. We always recommend the platform based on your needs: WordPress is a good fit when a familiar admin panel or a wide plugin ecosystem matters, and Next.js + Sanity when the goal is maximum speed and flexibility.',
    },
  },
}

// Upload (or reuse — Sanity dedupes by content hash) the WordPress icon.
const iconAsset = await client.assets.upload(
  'image',
  readFileSync(new URL('./assets/wordpress.svg', import.meta.url)),
  {filename: 'wordpress.svg', contentType: 'image/svg+xml'},
)

const insertAfter = (arr, afterKey, item) => {
  const i = arr.findIndex((x) => x._key === afterKey)
  arr.splice(i === -1 ? arr.length : i + 1, 0, item)
}

function applyChanges(doc, c, log) {
  for (const b of doc.pageBuilder ?? []) {
    if (b._type === 'serviceDetail') {
      const dev = b.services?.find((s) => s._key === 's3')
      if (dev && !dev.items?.some((i) => hasWp(i.label))) {
        insertAfter(dev.items, '49d31d60321e', {_key: key(), _type: 'object', ...c.devItem})
        dev.subtitle = c.devSubtitle
        log.push('services: dev item + subtitle')
      }
      const maint = b.services?.find((s) => s._key === 's4')
      if (maint && !maint.items?.some((i) => hasWp(i.label))) {
        insertAfter(maint.items, '257402e4b27d', {_key: key(), _type: 'object', ...c.maintItem})
        log.push('services: maintenance item')
      }
    }
    if (b._type === 'techStack' && !b.technologies?.some((t) => hasWp(t.name))) {
      insertAfter(b.technologies, 't2', {
        _key: key(),
        _type: 'object',
        name: 'WordPress',
        description: 'CMS',
        highlighted: false,
        icon: {_type: 'image', asset: {_type: 'reference', _ref: iconAsset._id}},
      })
      log.push('tech stack')
    }
    if (b._type === 'servicesOverview') {
      const dev = b.services?.find((s) => s._key === '7240224e5db5')
      if (dev && !hasWp(dev.description)) {
        dev.description = c.overviewDev
        log.push('home services card')
      }
    }
    if (b._type === 'faqSection' && !b.items?.some((i) => hasWp(i.question))) {
      // After "Do you only do design, or development too?" (3rd item).
      const after = b.items[2]?._key
      insertAfter(b.items, after, {
        _key: key(),
        _type: 'object',
        question: c.faq.question,
        answer: [block(c.faq.answer)],
      })
      log.push('faq')
    }
  }
}

const pages = await client.fetch(
  `*[_type=="page" && !(_id in path("drafts.**")) && slug.current in ["home","palvelut","services","meista","about"]]{..., "lang": coalesce(language, "fi")}`,
)

for (const page of pages) {
  const c = copy[page.lang]
  if (!c) continue
  const draftId = `drafts.${page._id}`
  const existingDraft = await client.getDocument(draftId)
  const base = structuredClone(existingDraft ?? page)
  delete base.lang
  const log = []
  applyChanges(base, c, log)
  if (!log.length) {
    console.log(`– ${page.slug.current} (${page.lang}): nothing to do`)
    continue
  }
  const {_rev, _updatedAt, _createdAt, ...rest} = base
  const targetId = publish ? page._id : draftId
  await client.createOrReplace({...rest, _id: targetId})
  console.log(`✓ ${page.slug.current} (${page.lang}) → ${targetId}: ${log.join(', ')}`)
}
