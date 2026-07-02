import {getCliClient} from 'sanity/cli'
import {randomUUID} from 'node:crypto'

// Converts the existing plain-text case-study fields (brief/process/design/
// technology/result) into Portable Text blocks, preserving the previous
// structure: blank-line-separated chunks become paragraphs, and short chunks
// without ending punctuation become h3 headings (matching the old renderer's
// heuristic). Idempotent — skips fields already converted to blocks. Run:
//
//   cd studio && npx sanity exec scripts/convertCaseStudiesToPortableText.ts --with-user-token

const client = getCliClient({apiVersion: '2025-09-25'})

const FIELDS = ['brief', 'process', 'design', 'technology', 'result'] as const

const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

function toBlocks(text: string) {
  return text
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((chunk) => {
      const isHeading = chunk.length <= 110 && !/[.!?:]$/.test(chunk)
      // Collapse single line breaks within a paragraph into spaces.
      const cleaned = chunk.replace(/\s*\n\s*/g, ' ')
      return {
        _type: 'block',
        _key: key(),
        style: isHeading ? 'h3' : 'normal',
        markDefs: [],
        children: [{_type: 'span', _key: key(), text: cleaned, marks: []}],
      }
    })
}

async function run() {
  const projects: Record<string, unknown>[] = await client.fetch(
    `*[_type=="project"]{_id, brief, process, design, technology, result}`,
  )

  let tx = client.transaction()
  let fieldCount = 0
  let docCount = 0

  for (const project of projects) {
    const patch: Record<string, unknown> = {}
    for (const field of FIELDS) {
      const value = project[field]
      // Only convert plain-text strings; skip already-converted arrays.
      if (typeof value === 'string' && value.trim()) {
        patch[field] = toBlocks(value)
        fieldCount += 1
      }
    }
    if (Object.keys(patch).length > 0) {
      tx = tx.patch(project._id as string, (p) => p.set(patch))
      docCount += 1
    }
  }

  if (fieldCount === 0) {
    console.log('✓ Nothing to convert — case-study fields are already Portable Text.')
    return
  }

  await tx.commit()
  console.log(`✓ Converted ${fieldCount} field(s) across ${docCount} document(s) to Portable Text.`)
}

run().then(
  () => process.exit(0),
  (e) => {
    console.error(e.message)
    process.exit(1)
  },
)
