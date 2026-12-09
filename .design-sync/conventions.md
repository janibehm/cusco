# Cusco website blocks — how to build with them

These are the real page sections of cusco.fi, a Helsinki design & development studio. Build a page by stacking blocks top to bottom, full width, with no gaps between them. Each block sets its own background, padding and inner width.

## Setup
- Wrap the whole page once in `NextIntlClientProvider`. Several blocks (ProjectGrid, ProjectsShowcase, TeamGrid, ContactSection, ServicesOverview, and every block that renders a link) read translations or the locale from it, and throw without it:
```jsx
const {NextIntlClientProvider, messagesEn} = window.CuscoBlocks;
<NextIntlClientProvider locale="en" timeZone="Europe/Helsinki" messages={messagesEn}>{/* blocks */}</NextIntlClientProvider>
```
- Every block takes exactly one prop: `block`, the Sanity page-builder object for that section. Its full shape is in `<Name>.d.ts`. Include `_key` and `_type`, plus `_key` on every array item. `InfoBandBlock` and `RectangleCarouselBandBlock` take no props.
- Link fields are `{_type:'link', linkType:'href'|'page'|'contact', href?, page?}`. Images are Sanity refs (`{asset:{_ref:'image-…'}}`), so for new content leave image fields out rather than inventing refs.

## Page recipe (how the live site is composed)
Home: `HomeHeroBlock` → `ManifestoBlock` → `ProjectGridBlock` → `ServicesOverviewBlock` → `FaqSectionBlock` → `InfoBandBlock` → `CtaBandBlock`.
Services: `ServiceHeroBlock` → `ServiceDetailBlock` → `ProcessGridBlock` → `TechStackBlock` → `FeatureColumnsBlock`.
About: `AboutHeroBlock` → `TeamGridBlock` → `FaqSectionBlock` → `CtaBandBlock`. Contact: `ContactHeroBlock` → `ContactSectionBlock` → `LocationMapBlock`.

## Visual language (for your own glue between blocks)
Styling is Tailwind v4, but only classes the blocks already use are compiled into the stylesheet, so an arbitrary new utility may not exist. For anything new, use inline styles with these tokens:
- Colours: `var(--color-klein)` #002FA7 (International Klein Blue, the only accent), `var(--color-ink)` #000, `var(--color-paper)` #FAFAFA, `var(--color-hair)` #E5E5E5 hairlines, `var(--color-muted)` #6B6B6B secondary text. Backgrounds alternate white, Klein blue, black and paper.
- Type: `var(--font-sans)` (Geist) for everything, `var(--font-mono)` (Geist Mono) for small uppercase labels at 11.5px with 0.04em tracking. Headings are semibold with tight negative tracking, e.g. `clamp(40px,5.5vw,88px)` / leading 0.96 / -0.035em; display heroes use `clamp(56px,9vw,148px)`. A second heading line is often *italic, regular weight*, and display headings often end in a Klein-blue period.
- Classes that are safe to reuse: `section-container` (page max width + responsive side padding), `bg-klein`, `bg-ink`, `bg-paper`, `bg-black`, `text-klein`, `text-muted`, `text-ink`, `border-ink`, `border-hair`, `font-mono`, `rounded-full`.
- Buttons are pill outlines: `border:1.5px solid`, `border-radius:9999px`, `padding:22px 38px`, 17px medium text, followed by a `→`. Square corners everywhere else. No shadows, no gradients.

## Where the truth lives
`styles.css` → `_ds_bundle.css` (compiled site CSS, including the `@theme` tokens), and each `components/<group>/<Name>/<Name>.prompt.md` + `.d.ts`.

```jsx
const {CtaBandBlock} = window.CuscoBlocks;
<div className="section-container" style={{padding:'96px 0', borderTop:'1px solid var(--color-ink)'}}>
  <div style={{fontFamily:'var(--font-mono)', fontSize:11.5, letterSpacing:'0.04em', textTransform:'uppercase', color:'var(--color-muted)'}}>─── Next step ───</div>
</div>
<CtaBandBlock block={{_key:'cta', _type:'ctaBand', heading:"Let's create", headingEmphasis:'something that stands out', button:{_type:'button', buttonText:'Start a project', link:{_type:'link', linkType:'contact', page:null, post:null}}}} />
```
