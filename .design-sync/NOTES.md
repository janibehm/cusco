# design-sync notes — company-website (cusco.fi)

Target: Claude Design project "Cusco Website Blocks" (projectId in config.json). Scope chosen by the user on the first sync (2026-09-17): **page blocks only** (`app/blocks/*`), not `app/components/*`.

## How this repo is synced (it's a Next.js app, not a DS package)
- No dist, no Storybook. `.design-sync/entry.ts` is the bundle entry: it re-exports each block's default export by name, plus `NextIntlClientProvider` and `messagesEn` (used by `cfg.provider`). **Adding a block = add a line to entry.ts, a `componentSrcMap` entry, a `docs/<Name>.md` (with `category:` frontmatter, which sets the group), and a `previews/<Name>.tsx`.**
- Next.js-only imports are swapped for shims through `.design-sync/tsconfig.json` paths (exact keys listed before `@/*`): `@/i18n/navigation` → plain `<a>` Link; `next-sanity` → `@portabletext/react` PortableText; `@/sanity/lib/api` → hard-coded public projectId/dataset (the real file reads `process.env`, which doesn't exist in the browser bundle). If a block starts importing another `next/*` or server module, add a shim there.
- Don't set `srcDir`: dir-derived groups (one group per block folder) override the doc `category` frontmatter.
- `cfg.buildCmd` steps, run before the converter: `node .design-sync/build-css.mjs` (compiles app/globals.css with Tailwind v4, scanning only app/blocks, app/components and .design-sync/previews; adds `--font-geist-*` vars; inlines a 900px JPEG of IKB_texture into the `section.bg-klein` rule) and `node .design-sync/gen-props.mjs` (regenerates `dtsPropsFor` from the Sanity typegen types; rerun after `npm run sanity:typegen`). The "no props parameter" warning for InfoBand/RectangleCarouselBand is expected (they take no props).
- Fonts: next/font loads Geist from Google at build time. The sync ships `.design-sync/fonts/` (Geist + Geist Mono variable woff2 from the `geist` npm package, OFL) via `extraFonts`. There are no italic files: italics are synthesized, the same as the live site.
- Preview data: `.design-sync/previews/fixtures/*.json` is real English content, pulled with the site's own `getPageQuery` from the public Sanity dataset by `node .design-sync/fetch-fixtures.mjs` (needs `.ds-sync/` staged). PageHero, PrinciplesList and the band blocks aren't used on any page, so their previews use hand-written content.
- Every card is `cardMode: column`, 1440x900, because blocks are full-width page sections.
- Build command: `node .ds-sync/package-build.mjs --config .design-sync/config.json --node-modules ./node_modules --entry ./.design-sync/entry.ts --out ./ds-bundle`

## Verification status
- The user declined the Playwright/Chromium install, so **previews have never been screenshot-checked or graded**. Validate runs with `--no-render-check`, and the driver's capture stage exits 2 (expected). The substitute check was a Node server render of every preview cell (react-dom/server over `_ds_bundle.js` + `_preview/*.js` with the provider): 35/35 cells rendered real content with no React errors. That proves no crashes and correct data wiring, but not the visuals: client effects (FloatingShapes canvas, AnimatedQuote fill, scroll-driven ServiceDetail, videos) aren't exercised.

## Re-sync risks
- Fixture JSON is a snapshot of Sanity content. Schema changes can make it drift from the `.d.ts`, so rerun fetch-fixtures.mjs and gen-props.mjs together.
- The shims replace real behaviour: links don't get locale prefixes, and the Sanity projectId/dataset are hard-coded in `shims/sanity-api.ts`.
- `ikb-texture.jpg` is a downscaled copy of public/IKB_texture.webp. Regenerate it if the texture changes, or drop the replace in build-css.mjs if the site removes that "LOCAL TEST" rule.
- Tailwind only compiles classes present in the scanned sources, so designs using new utilities fall back unstyled (conventions.md tells the agent to use tokens + inline styles).
- Only English messages ship (`messagesEn`). The site's default locale is Finnish.
