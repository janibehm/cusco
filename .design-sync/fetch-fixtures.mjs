// Pulls real English page content from the public Sanity dataset with the site's
// own getPageQuery, and writes one fixture per block type to
// .design-sync/previews/fixtures/<blockType>.json for the authored previews.
// Run from the repo root (needs .ds-sync/ staged):  node .design-sync/fetch-fixtures.mjs
import {mkdirSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {createRequire} from 'node:module'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const esbuild = createRequire(join(root, '.ds-sync/package.json'))('esbuild')
const out = join(here, '.cache/queries.mjs')
await esbuild.build({
  entryPoints: [join(root, 'sanity/lib/queries.ts')], bundle: true, format: 'esm', platform: 'node', outfile: out,
  alias: {'next-sanity': join(here, 'shims/next-sanity.ts')}, external: ['@portabletext/react'],
})
const {getPageQuery} = await import(pathToFileURL(out).href)

const base = 'https://pne9p7u3.apicdn.sanity.io/v2025-09-25/data/query/production'
const run = async (query, params = {}) => {
  const u = new URL(base)
  u.searchParams.set('query', query)
  for (const [k, v] of Object.entries(params)) u.searchParams.set(`$${k}`, JSON.stringify(v))
  const r = await fetch(u)
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`)
  return (await r.json()).result
}

const slugs = await run(`*[_type=="page" && language=="en"].slug.current`)
const fixtures = {}
for (const slug of ['home', ...slugs.filter((s) => s !== 'home')]) {
  const page = await run(getPageQuery, {slug, language: 'en'})
  for (const block of page?.pageBuilder ?? []) fixtures[block._type] ??= block
}
const dir = join(here, 'previews/fixtures')
mkdirSync(dir, {recursive: true})
for (const [type, block] of Object.entries(fixtures)) {
  writeFileSync(join(dir, `${type}.json`), JSON.stringify(block, null, 2) + '\n')
}
console.log(`fixtures: ${Object.keys(fixtures).sort().join(', ')}`)
