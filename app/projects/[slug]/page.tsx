import Link from 'next/link'
import {notFound} from 'next/navigation'

import SitePreview from '@/app/blocks/project-grid/SitePreview'
import {allProjectsQuery, getProjectQuery, projectsNavQuery} from '@/sanity/lib/queries'
import {client} from '@/sanity/lib/client'
import {sanityFetch} from '@/sanity/lib/live'

type Props = {
  params: Promise<{slug: string}>
}

export async function generateStaticParams() {
  const projects = await client.fetch(allProjectsQuery)
  return projects?.map((project: {slug: string}) => ({slug: project.slug})) || []
}

function splitParas(text?: string | null): string[] {
  return (text ?? '').split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
}

type RichBlock = {h: string; body: string[]}

function parseRich(text?: string | null): {intro: string[]; blocks: RichBlock[]} {
  const intro: string[] = []
  const blocks: RichBlock[] = []
  let current: RichBlock | null = null
  for (const chunk of splitParas(text)) {
    const isHeading = chunk.length <= 110 && !/[.!?:]$/.test(chunk)
    if (isHeading) {
      current = {h: chunk, body: []}
      blocks.push(current)
    } else if (current) {
      current.body.push(chunk)
    } else {
      intro.push(chunk)
    }
  }
  return {intro, blocks}
}

function host(url?: string | null) {
  return url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
}

export default async function ProjectPage({params}: Props) {
  const {slug} = await params

  const [{data: project}, {data: allProjects}] = await Promise.all([
    sanityFetch({query: getProjectQuery, params: {slug}}),
    sanityFetch({query: projectsNavQuery}),
  ])

  if (!project?._id) {
    notFound()
  }

  type NavItem = {
    title: string | null
    slug: string | null
    number: string | null
    category: string | null
    description: string | null
    websiteUrl: string | null
    coverImage?: {asset?: {_ref?: string} | null; alt?: string | null} | null
  }
  const nav = (allProjects ?? []) as NavItem[]
  const currentIndex = nav.findIndex((p) => p.slug === slug)
  const next = nav.length > 1 ? nav[(currentIndex + 1) % nav.length] : null

  const [tagline, ...leadParts] = splitParas(project.description)
  const lead = leadParts.join('\n\n')

  const meta: [string, string][] = [
    ['Toimiala', project.category ?? ''],
    ['Vuosi', project.year ?? ''],
    ['Palvelut', (project.tags ?? []).join(', ')],
    ['Teknologiat', (project.technologies ?? []).join(', ')],
  ].filter(([, v]) => Boolean(v)) as [string, string][]

  const lahtokohta = splitParas(project.brief)

  const procParas = splitParas(project.process)
  const rawYdinTitle = procParas[0]?.replace(/^Suunnittelun ydin:\s*/i, '') ?? ''
  const ydinTitle = rawYdinTitle ? rawYdinTitle.charAt(0).toUpperCase() + rawYdinTitle.slice(1) : ''
  const ydinIntro = procParas.slice(1)
  const ydinBlocks = parseRich(project.design).blocks

  const myynti = parseRich(project.result)
  const tekninen = splitParas(project.technology)

  return (
    <div>
      {/* HERO */}
      <section className="pt-[clamp(110px,14vh,150px)] pb-[clamp(40px,6vh,64px)]">
        <div className="section-container">
          <div className="mb-9 flex items-center justify-between">
            <Link
              href="/projects"
              className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted transition-colors hover:text-ink"
            >
              ← Kaikki projektit
            </Link>
            <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {[project.number, project.category].filter(Boolean).join(' · ')}
            </span>
          </div>
          <h1 className="mb-7 font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]">
            {project.title}
            <span className="text-klein">.</span>
          </h1>
          {tagline && (
            <p className="max-w-[880px] text-[clamp(22px,2.6vw,38px)] font-normal leading-[1.18] tracking-[-0.025em]">
              {tagline}
            </p>
          )}
        </div>
        <div className="section-container mt-[clamp(40px,6vh,64px)]">
          <SitePreview
            url={project.websiteUrl ?? undefined}
            host={host(project.websiteUrl)}
            imageId={project.coverImage?.asset?._ref}
            imageAlt={project.coverImage?.alt ?? undefined}
            name={project.title ?? undefined}
            interactive
            ratio="16 / 9"
          />
          {lead && (
            <p className="mt-[clamp(32px,5vh,52px)] max-w-[760px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]">
              {lead}
            </p>
          )}
        </div>
      </section>

      {/* META BAR */}
      {meta.length > 0 && (
        <section className="mt-[clamp(40px,6vh,64px)]">
          <div className="section-container">
            <div className="grid grid-cols-2 border-t border-t-ink border-b border-b-hair md:grid-cols-4">
              {meta.map(([k, v], i) => (
                <div
                  key={k}
                  className={`py-[clamp(20px,2vw,28px)] pr-6 ${i > 0 ? 'md:pl-6' : ''} ${
                    i < meta.length - 1 ? 'md:border-r md:border-hair' : ''
                  }`}
                >
                  <div className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                    {k}
                  </div>
                  <div className="text-sm leading-[1.45]">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LÄHTÖKOHTA */}
      {lahtokohta.length > 0 && (
        <CaseBlock label="Lähtökohta">
          {lahtokohta.map((p, i) => (
            <p
              key={i}
              className={`max-w-[760px] text-[clamp(18px,1.7vw,23px)] leading-[1.5] tracking-[-0.012em] ${
                i < lahtokohta.length - 1 ? 'mb-7' : ''
              }`}
            >
              {p}
            </p>
          ))}
        </CaseBlock>
      )}

      {/* SUUNNITTELUN YDIN */}
      {(ydinTitle || ydinBlocks.length > 0) && (
        <CaseBlock label="Suunnittelun ydin">
          {ydinTitle && (
            <h2 className="mb-7 max-w-[820px] font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
              {ydinTitle}
            </h2>
          )}
          {ydinIntro.map((p, i) => (
            <p
              key={i}
              className="mb-2 max-w-[760px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]"
            >
              {p}
            </p>
          ))}
          {ydinBlocks.length > 0 && (
            <div className="mt-[clamp(40px,6vh,64px)] border-t border-ink">
              {ydinBlocks.map((b, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[54px_1fr] gap-[clamp(16px,2vw,32px)] border-b border-hair py-[clamp(28px,3.4vh,40px)]"
                >
                  <div className="pt-1 font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="mb-4 font-medium text-[clamp(20px,1.7vw,26px)] tracking-[-0.02em]">
                      {b.h}
                    </h3>
                    {b.body.map((para, pi) => (
                      <p
                        key={pi}
                        className={`max-w-[720px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] ${
                          pi < b.body.length - 1 ? 'mb-4' : ''
                        }`}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CaseBlock>
      )}

      {/* MITEN TÄMÄ KASVATTAA MYYNTIÄ */}
      {(myynti.intro.length > 0 || myynti.blocks.length > 0) && (
        <section className="mt-[clamp(80px,12vh,140px)] bg-klein text-white">
          <div className="py-[clamp(90px,13vh,150px)]">
            <div className="section-container">
              <div className="grid grid-cols-1 gap-[clamp(24px,4vw,72px)] lg:grid-cols-[220px_1fr]">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60">
                  Miten tämä kasvattaa myyntiä
                </div>
                <div>
                  <h2 className="mb-6 max-w-[820px] font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em] text-white">
                    Suunnittelu, joka maksaa itsensä takaisin.
                  </h2>
                  {myynti.intro.map((p, i) => (
                    <p
                      key={i}
                      className="max-w-[740px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] text-white/85"
                    >
                      {p}
                    </p>
                  ))}
                  {myynti.blocks.length > 0 && (
                    <div className="mt-[clamp(40px,6vh,56px)] border-t border-white/25">
                      {myynti.blocks.map((pt, i) => (
                        <div
                          key={i}
                          className="grid grid-cols-[54px_1fr] gap-[clamp(16px,2vw,32px)] border-b border-white/25 py-[clamp(24px,3vh,34px)]"
                        >
                          <div className="pt-1 font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60">
                            {String(i + 1).padStart(2, '0')}
                          </div>
                          <div>
                            <h3 className="mb-2.5 font-medium text-[clamp(19px,1.5vw,24px)] tracking-[-0.02em] text-white">
                              {pt.h}
                            </h3>
                            {pt.body.map((para, pi) => (
                              <p
                                key={pi}
                                className="max-w-[720px] text-[clamp(15px,1.15vw,17px)] leading-[1.55] text-white/80"
                              >
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TEKNINEN TOTEUTUS */}
      {tekninen.length > 0 && (
        <CaseBlock label="Tekninen toteutus">
          {tekninen.map((p, i) => (
            <p
              key={i}
              className={`max-w-[760px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] ${
                i < tekninen.length - 1 ? 'mb-6' : ''
              }`}
            >
              {p}
            </p>
          ))}
        </CaseBlock>
      )}

      {/* CLOSING CTA */}
      <CaseBlock label="Yhteenveto">
        <div className="border-t border-ink pt-[clamp(32px,5vh,48px)]">
          <p className="mb-8 max-w-[780px] text-[clamp(24px,2.6vw,40px)] font-medium leading-[1.1] tracking-[-0.03em]">
            Mietitkö, voisiko tämä lähestymistapa toimia myös teidän kohdallanne?
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-ink px-[38px] py-[22px] text-[17px] font-medium tracking-[-0.01em] transition-colors hover:bg-ink hover:text-white"
          >
            Ota yhteyttä
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </CaseBlock>

      {/* NEXT PROJECT */}
      {next && (
        <section className="mt-[clamp(80px,12vh,140px)] border-t border-ink">
          <div className="section-container pt-[clamp(40px,6vh,56px)] pb-[clamp(60px,9vh,100px)]">
            <div className="mb-7 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              Seuraava projekti
            </div>
            <Link
              href={`/projects/${next.slug}`}
              className="group grid grid-cols-1 items-center gap-[clamp(24px,4vw,72px)] lg:grid-cols-[1fr_minmax(0,1.1fr)]"
            >
              <div>
                <div className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                  {[next.number, next.category].filter(Boolean).join(' · ')}
                </div>
                <h3 className="mb-[18px] font-semibold text-[clamp(40px,6vw,88px)] leading-[0.96] tracking-[-0.04em]">
                  {next.title}
                </h3>
                <p className="mb-7 max-w-[420px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]">
                  {splitParas(next.description)[0]}
                </p>
                <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein">
                  Lue case →
                </span>
              </div>
              <div className="pointer-events-none">
                <SitePreview
                  url={next.websiteUrl ?? undefined}
                  host={host(next.websiteUrl)}
                  imageId={next.coverImage?.asset?._ref}
                  imageAlt={next.coverImage?.alt ?? undefined}
                  name={next.title ?? undefined}
                />
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* CTA BAND */}
      <section className="bg-black py-[clamp(96px,18vh,160px)] text-white">
        <div className="section-container text-center">
          <div className="mb-9 font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/50">
            ─── Ota yhteyttä ───
          </div>
          <div className="font-semibold text-[clamp(64px,11vw,180px)] leading-[0.92] tracking-[-0.05em]">
            Tehdään
            <br />
            <em className="font-normal italic">jotain</em> yhdessä
            <span className="text-klein">.</span>
          </div>
          <div className="mt-14">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-white px-[38px] py-[22px] text-[17px] font-medium tracking-[-0.01em] transition-colors hover:border-klein hover:bg-klein"
            >
              Aloita projekti
              <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function CaseBlock({label, children}: {label: string; children: React.ReactNode}) {
  return (
    <section className="pt-[clamp(64px,9vh,110px)]">
      <div className="section-container">
        <div className="grid grid-cols-1 gap-[clamp(24px,4vw,72px)] lg:grid-cols-[220px_1fr]">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted lg:sticky lg:top-24 lg:self-start">
            {label}
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  )
}
