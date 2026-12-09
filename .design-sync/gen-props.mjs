// Generates cfg.dtsPropsFor for every block in .design-sync/entry.ts: expands each
// block's `block` prop (Sanity typegen types) into a structural TypeScript body,
// so the design agent sees the full data contract. Run from the repo root after
// schema/typegen changes:  node .design-sync/gen-props.mjs
import {readFileSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const ts = createRequire(join(root, 'package.json'))('typescript')

const cfgPath = join(here, 'config.json')
const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'))
const entries = [...readFileSync(join(here, 'entry.ts'), 'utf8').matchAll(
  /export \{default as (\w+)\} from '@\/(app\/blocks\/[^']+)'/g,
)].map(([, name, p]) => ({name, file: join(root, p + '.tsx')}))

const parsed = ts.parseJsonConfigFileContent(
  ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile).config, ts.sys, root)
const program = ts.createProgram(entries.map((e) => e.file), {...parsed.options, noEmit: true})
const checker = program.getTypeChecker()
const F = ts.TypeFormatFlags

const ident = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k))
function print(type, depth, indent) {
  const pad = '  '.repeat(indent)
  if (depth > 8) return 'unknown'
  if (type.isUnion()) {
    const parts = type.types.filter((t) => !(t.flags & ts.TypeFlags.Undefined))
    let printed = [...new Set(parts.map((t) => print(t, depth + 1, indent)))]
    if (printed.includes('false') && printed.includes('true')) printed = [...printed.filter((x) => x !== 'false' && x !== 'true'), 'boolean']
    return printed.length > 1 ? printed.map((s) => (s.includes('\n') ? `(${s})` : s)).join(' | ') : printed[0] ?? 'undefined'
  }
  if (checker.isArrayType(type)) {
    const el = print(checker.getTypeArguments(type)[0], depth + 1, indent)
    return /[|\n]/.test(el) ? `Array<${el}>` : `${el}[]`
  }
  const isObj = type.flags & ts.TypeFlags.Object && !type.getCallSignatures().length
  if (isObj) {
    const props = checker.getPropertiesOfType(type)
    if (!props.length) return 'Record<string, unknown>'
    const lines = props.filter((p) => !p.name.startsWith('__@')).map((p) => {
      const decl = p.valueDeclaration ?? p.declarations?.[0]
      const t = checker.getTypeOfSymbolAtLocation(p, decl)
      const opt = p.flags & ts.SymbolFlags.Optional ? '?' : ''
      return `${pad}  ${ident(p.name)}${opt}: ${print(t, depth + 1, indent + 1)};`
    })
    return `{\n${lines.join('\n')}\n${pad}}`
  }
  return checker.typeToString(type, undefined, F.NoTruncation)
}

const out = {}
for (const {name, file} of entries) {
  const sf = program.getSourceFile(file)
  const sym = checker.getSymbolAtLocation(sf)
  const def = checker.getExportsOfModule(sym).find((s) => s.name === 'default')
  const fnType = checker.getTypeOfSymbolAtLocation(def, sf)
  const param = fnType.getCallSignatures()[0]?.parameters[0]
  if (!param) { console.error(`! ${name}: no props parameter`); continue }
  const propsType = checker.getTypeOfSymbolAtLocation(param, sf)
  const body = checker.getPropertiesOfType(propsType).map((p) => {
    const t = checker.getTypeOfSymbolAtLocation(p, sf)
    const opt = p.flags & ts.SymbolFlags.Optional ? '?' : ''
    return `${ident(p.name)}${opt}: ${print(t, 0, 0)};`
  }).join('\n')
  out[name] = body
}
cfg.dtsPropsFor = {...(cfg.dtsPropsFor ?? {}), ...out}
writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n')
console.log(`dtsPropsFor: ${Object.keys(out).length} blocks`)
