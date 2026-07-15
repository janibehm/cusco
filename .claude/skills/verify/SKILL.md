---
name: verify
description: How to run and visually verify this Next.js + Sanity site locally
---

# Verifying changes in this repo

## Run

- The user usually already has a dev server on **http://localhost:3000** (`.next/dev/lock` held → don't start another; just use it).
- Otherwise: `npx next dev` (frontend only; `npm run dev` also boots Sanity Studio via concurrently, usually unnecessary). `.env.local` at repo root provides Sanity env.

## Routes

- Localized slugs live in `i18n/pages.ts`; default locale is `fi` with `localePrefix: 'as-needed'` → Finnish pages have no prefix: `/meista`, `/projektit`, `/palvelut`, `/yhteystiedot`. English under `/en/...`.
- Which hero blocks actually animate depends on Sanity content: heroes with a video or `enableAnimation: false` render no FloatingShapes canvas. As of 2026-07, only `/meista` renders the canvas.

## Drive

- Playwright works well: install into the scratchpad (`npm i playwright && npx playwright install chromium`).
- Use `waitUntil: 'load'` — **`networkidle` never fires in dev** (HMR connection stays open).
- FloatingShapes verification trick: shapes are canvas-drawn, text is DOM, so `ctx.getImageData()` inside a text element's `getBoundingClientRect()` (relative to the canvas rect) detects overlap programmatically. Solid shapes have alpha 255; connector lines ~20 — threshold at alpha > 200. Also check total solid pixels on the whole canvas > 0 so a blank canvas can't fake a pass.
- Probe `prefers-reduced-motion: reduce` via `page.emulateMedia()` — shapes render once and never move, exercising spawn placement.
