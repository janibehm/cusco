// Compiles the site's Tailwind v4 stylesheet (app/globals.css) for design-sync.
// Output: .design-sync/.cache/site.css (cfg.cssEntry). Run from the repo root:
//   node .design-sync/build-css.mjs
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join, relative} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const require = createRequire(join(root, 'package.json'))
const postcss = require('postcss')
const tailwind = require('@tailwindcss/postcss')

const cacheDir = join(here, '.cache')
mkdirSync(cacheDir, {recursive: true})
const rel = (p) => relative(cacheDir, join(root, p)).split('\\').join('/')

let css = readFileSync(join(root, 'app/globals.css'), 'utf8')
// Scan only the synced blocks, their shared components, and the authored previews.
css = css.replace(
  /@import ['"]tailwindcss['"];/,
  `@import 'tailwindcss' source(none);\n@source '${rel('app/blocks')}';\n@source '${rel('app/components')}';\n@source '${rel('.design-sync/previews')}';`,
)
// next/font sets these variables on <html> in the app; here they point at the shipped Geist files.
css += `\n:root {\n  --font-geist-sans: 'Geist';\n  --font-geist-mono: 'Geist Mono';\n}\n`
// The site's absolute /IKB_texture.webp can't resolve in Claude Design - inline a lighter copy.
const ikb = readFileSync(join(here, 'assets/ikb-texture.jpg')).toString('base64')
css = css.replace(/url\(['"]?\/IKB_texture\.webp['"]?\)/, `url('data:image/jpeg;base64,${ikb}')`)

const srcPath = join(cacheDir, 'site.src.css')
writeFileSync(srcPath, css)
const result = await postcss([tailwind({base: root})]).process(css, {from: srcPath})
writeFileSync(join(cacheDir, 'site.css'), result.css)
console.log(`site.css: ${(result.css.length / 1024).toFixed(0)} KB`)
