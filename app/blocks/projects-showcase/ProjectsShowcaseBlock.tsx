import Link from 'next/link'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SitePreview from '@/app/blocks/project-grid/SitePreview'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectsShowcaseProps = {
  block: ExtractPageBuilderType<'projectsShowcase'>
}

type ProjectReference = NonNullable<ExtractPageBuilderType<'projectsShowcase'>['projects']>[number]
type ProjectItem = NonNullable<ProjectReference>

// Editorial framing copy is fixed in the design (as it is in the prototype's JSX);
// only the case list below is data-driven from the referenced projects.
const INTRO_POLES = [
  {
    label: 'Kuvavetoinen',
    body: 'Arkkitehtitoimisto haluaa lähes aina nostaa työnsä esiin kuvan ja videon kautta. Sen koko arvo on rakennuksissa, tiloissa ja valossa — asioissa, jotka pitää nähdä, ei lukea. Tällaiselle asiakkaalle suunnittelemme sivuston, jossa suuret kuvat ja videot vievät tilan, teksti jää lyhyeksi ja tunnelmaa luovaksi, ja navigaatio ohjaa kävijän projektista toiseen kuin näyttelyssä. Sama pätee ravintolaan, muotibrändiin tai sisustusliikkeeseen: niiden myyntivaltti on aistittava, joten kuva ratkaisee.',
  },
  {
    label: 'Teksti- & UI-vetoinen',
    body: 'Teknologiastartup taas myy usein jotain, mitä ei voi valokuvata — ohjelmistoa, rajapintaa, palvelua. Sen uskottavuus ei synny kuvista vaan siitä, miten selkeästi ja vakuuttavasti asia kerrotaan. Tällaiselle asiakkaalle rakennamme sivuston, jossa tarkasti mietitty teksti, jäsennelty käyttöliittymä ja hillitty, viestiä tukeva animaatio tekevät raskaan työn. Sama logiikka sopii moneen asiantuntijayritykseen — konsulttiin, lakitoimistoon, B2B-palveluun — jonka tuote on osaaminen, ei esine.',
  },
] as const

const INDEX_HEADING = 'Siksi nämä kolme näyttävät tarkoituksella erilaisilta'
const INDEX_BODY =
  'Jokainen alla oleva projekti sai tyylin, joka sopii juuri sille yritykselle — ja yhdessä ne näyttävät, mitä tämä periaate käytännössä tarkoittaa.'

export default function ProjectsShowcaseBlock({block}: ProjectsShowcaseProps) {
  const projects = (block.projects ?? []).filter((project): project is ProjectItem => Boolean(project))
  const hasVideo = Boolean(block.video?.asset?.url)

  if (projects.length === 0) {
    return null
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 md:pt-[140px] pb-10 md:pb-[60px]">
        {hasVideo && (
          <>
            <video
              className="absolute inset-0 -z-10 h-full w-full object-cover"
              src={block.video!.asset!.url}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 -z-10 bg-white/55" />
          </>
        )}
        <BlockContainer>
          {block.eyebrow && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-7">
              {block.eyebrow}
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-[60px] items-end">
            <h1 className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]">
              {block.heading}
              {block.headingEmphasis && (
                <>
                  <br />
                  <em className="italic font-normal">{block.headingEmphasis}</em>
                </>
              )}
            </h1>
            <div className="pb-0 lg:pb-6">
              {block.body && (
                <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[460px]">
                  {block.body}
                </p>
              )}
              {block.button?.buttonText && (
                <div className="mt-7">
                  <ResolvedLink
                    link={block.button.link ?? undefined}
                    className="inline-flex items-center gap-3 rounded-full border border-ink px-6 py-3 text-sm font-medium transition hover:bg-klein hover:border-klein hover:text-white"
                  >
                    {block.button.buttonText}
                    <span aria-hidden>→</span>
                  </ResolvedLink>
                </div>
              )}
            </div>
          </div>
        </BlockContainer>
      </section>

      {/* INTRO — the two poles */}
      <section className="bg-klein text-white py-[clamp(64px,9vh,120px)] selection:bg-white selection:text-klein">
        <BlockContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(32px,4vw,64px)] border-t border-white/[0.18] pt-[clamp(32px,4vh,48px)]">
            {INTRO_POLES.map((pole) => (
              <div key={pole.label}>
                <div className="mb-[18px] font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60">
                  {pole.label}
                </div>
                <p className="max-w-[540px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]">
                  {pole.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-[clamp(48px,7vh,72px)] max-w-[900px] text-[clamp(20px,2vw,30px)] font-normal leading-[1.35] tracking-[-0.02em]">
            Useimmat projektit eivät ole puhtaasti jommankumman ääripään edustajia, vaan jotain siltä
            väliltä. Olennaista on tunnistaa, kumpaan suuntaan paino kallistuu, ja tehdä päätös{' '}
            <em className="italic font-normal">tietoisesti.</em>
          </p>
        </BlockContainer>
      </section>

      {/* CASE INDEX */}
      <section className="pt-[clamp(40px,6vh,64px)]">
        <BlockContainer>
          <div className="flex items-baseline justify-between border-b border-ink pb-3.5">
            <h2 className="max-w-[620px] font-medium text-[clamp(28px,3.2vw,48px)] leading-[1.04] tracking-[-0.025em]">
              {INDEX_HEADING}
            </h2>
            <span className="ml-6 whitespace-nowrap font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {String(projects.length).padStart(2, '0')} / CASE
            </span>
          </div>
          <p className="mt-6 max-w-[640px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] text-muted">
            {INDEX_BODY}
          </p>

          <div className="mt-[clamp(24px,3vh,40px)]">
            {projects.map((project, index) => (
              <div
                key={project._id}
                className={index < projects.length - 1 ? 'border-b border-hair' : ''}
              >
                <ProjectRow project={project} reverse={index % 2 === 1} />
              </div>
            ))}
          </div>
        </BlockContainer>
      </section>

      {/* CTA */}
      <section className="mt-[clamp(72px,10vh,120px)] pb-[clamp(80px,11vh,140px)]">
        <BlockContainer>
          <div className="border-t border-ink pt-[clamp(48px,7vh,72px)]">
            <div className="flex flex-col items-center text-center">
              <h2 className="max-w-[640px] font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                {block.ctaHeading || 'Aloita oma projekti.'}
              </h2>
              <div className="mt-9">
              {block.ctaButton?.buttonText ? (
                <ResolvedLink
                  link={block.ctaButton.link ?? undefined}
                  className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-ink px-[38px] py-[22px] text-[17px] font-medium tracking-[-0.01em] transition-colors hover:bg-ink hover:text-white"
                >
                  {block.ctaButton.buttonText}
                  <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </ResolvedLink>
              ) : (
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-ink px-[38px] py-[22px] text-[17px] font-medium tracking-[-0.01em] transition-colors hover:bg-ink hover:text-white"
                >
                  Aloita oma projekti
                  <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              )}
              </div>
            </div>
          </div>
        </BlockContainer>
      </section>
    </div>
  )
}

function ProjectRow({project, reverse}: {project: ProjectItem; reverse: boolean}) {
  const [tagline, ...leadParts] = (project.description ?? '').split(/\n\n+/)
  const lead = leadParts.join('\n\n')
  const url = project.websiteUrl ?? undefined
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
  const previewVideoUrl = (project as unknown as {previewVideoUrl?: string}).previewVideoUrl
  const caseHref = project.slug ? `/projects/${project.slug}` : undefined

  return (
    <div className="group grid grid-cols-1 items-center gap-[clamp(24px,4vw,72px)] py-[clamp(48px,7vh,80px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>
        <div className="mb-[22px] flex items-center gap-3.5">
          {project.number && (
            <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {project.number}
            </span>
          )}
          {project.category && (
            <span className="rounded-full border border-hair px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
              {project.category}
            </span>
          )}
        </div>
        <h3 className="mb-5 font-semibold text-[clamp(40px,5.2vw,80px)] leading-[0.96] tracking-[-0.04em]">
          {project.title}
        </h3>
        {tagline && (
          <p className="mb-6 max-w-[440px] text-[clamp(18px,1.7vw,23px)] leading-[1.38] tracking-[-0.015em]">
            {tagline}
          </p>
        )}
        {lead && <p className="mb-8 max-w-[440px] text-[15px] leading-[1.55] text-muted">{lead}</p>}
        {caseHref && (
          <Link
            href={caseHref}
            className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-ink transition-colors group-hover:text-klein"
          >
            Lue case study →
          </Link>
        )}
      </div>

      <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
        <SitePreview
          url={url}
          host={host}
          videoUrl={previewVideoUrl}
          imageId={project.coverImage?.asset?._ref}
          imageAlt={project.coverImage?.alt ?? undefined}
          name={project.title ?? undefined}
        />
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/visit mt-4 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted transition-colors hover:text-klein"
          >
            Vieraile sivustolla
            <span aria-hidden className="inline-block transition-transform group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5">
              ↗
            </span>
          </a>
        )}
      </div>
    </div>
  )
}
