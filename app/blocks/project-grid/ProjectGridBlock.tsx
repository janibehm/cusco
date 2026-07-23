import {useLocale, useTranslations} from 'next-intl'

import {pagePath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SitePreview from './SitePreview'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectGridProps = {
  block: ExtractPageBuilderType<'projectGrid'>
}

type ProjectItem = NonNullable<ExtractPageBuilderType<'projectGrid'>['projects']>[number]

export default function ProjectGridBlock({block}: ProjectGridProps) {
  const projects = block.projects ?? []
  // With a 2-column grid, an odd number of projects leaves an empty cell on the
  // last row. When an editor has set CTA text in Sanity, fill that orphan with a
  // CTA card so the row reads as intentional.
  const showCta = projects.length % 2 === 1 && Boolean(block.ctaTitle)

  return (
    <section className="pt-[clamp(64px,9vh,110px)]">
      <BlockContainer>
        <div className="flex items-baseline justify-between border-b border-ink pb-2">
          {block.heading && (
            <h2 className="font-medium text-[clamp(28px,3.2vw,48px)] leading-[1.04] tracking-[-0.025em]">
              {block.heading}
            </h2>
          )}
          {block.allProjectsLabel && (
            <ResolvedLink
              link={block.allProjectsLink ?? undefined}
              className="ml-6 whitespace-nowrap font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted transition-colors hover:text-ink"
            >
              {block.allProjectsLabel}
            </ResolvedLink>
          )}
        </div>

        {/* Two-column grid: projects 1 & 2 fill the top row (half each); further
            projects flow naturally. Each card is just the video preview, the
            project name and its links — no supporting copy. */}
        <div className="mt-[clamp(32px,5vh,64px)] grid grid-cols-1 gap-x-[clamp(24px,4vw,72px)] gap-y-[clamp(48px,7vh,96px)] md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project._key} project={project} />
          ))}
          {showCta && (
            <ProjectCtaCard
              title={block.ctaTitle!}
              label={block.ctaLabel ?? undefined}
              link={block.ctaLink ?? undefined}
            />
          )}
        </div>
      </BlockContainer>
    </section>
  )
}

function ProjectCard({project}: {project: ProjectItem}) {
  const t = useTranslations('ProjectGrid')
  // `url` and `previewVideoUrl` are optional fields on the project object;
  // access them defensively so the block keeps compiling before Sanity typegen runs.
  const {url, previewVideoUrl} = project as unknown as {
    url?: string
    previewVideoUrl?: string
  }
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''

  return (
    <div className="group">
      <ResolvedLink
        link={project.link ?? undefined}
        className="block"
        ariaLabel={project.name ? `${t('readCaseStudy')}: ${project.name}` : t('readCaseStudy')}
      >
        <SitePreview
          url={url}
          host={host}
          videoUrl={previewVideoUrl}
          imageId={project.image?.asset?._ref}
          imageAlt={project.image?.alt ?? undefined}
          name={project.name ?? undefined}
        />
      </ResolvedLink>

      <h3 className="mt-6 font-semibold text-[clamp(28px,3vw,44px)] leading-[1.0] tracking-[-0.03em]">
        {project.name}
      </h3>

      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2">
        <ResolvedLink
          link={project.link ?? undefined}
          className="group/case inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em] text-klein"
        >
          {t('readCaseStudy')}
          <span
            aria-hidden
            className="inline-block transition-transform duration-200 group-hover/case:translate-x-1"
          >
            →
          </span>
        </ResolvedLink>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/visit inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em] text-klein"
          >
            {t('visitSite')}
            <span
              aria-hidden
              className="inline-block transition-transform group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        )}
      </div>
    </div>
  )
}

type CtaCardProps = {
  title: string
  label?: string
  link?: React.ComponentProps<typeof ResolvedLink>['link']
}

/** Fills the empty last-row cell when there's an odd number of projects. Content
 *  is editable in Sanity; the link defaults to the contact page when unset. */
function ProjectCtaCard({title, label, link}: CtaCardProps) {
  const locale = useLocale() as Locale

  return (
    <ResolvedLink
      link={link ?? null}
      fallback={pagePath('contact', locale)}
      // The project preview sits inside a browser frame whose chrome bar is ~32px
      // tall (border + py-2.5 + a 10px dot row). Offset the CTA down by that much
      // and give it the video's 16/10 ratio so it lines up with the video area,
      // not the frame.
      // IKB texture layered over the klein background — the solid blue stays
      // visible as a fallback if the image fails to load.
      className="group mt-[32px] flex aspect-[16/10] flex-col justify-end self-start bg-klein bg-cover bg-center p-[clamp(24px,2.4vw,40px)] text-white"
      style={{backgroundImage: "url('/IKB_texture.webp')"}}
    >
      <span>
        <span className="block max-w-[16ch] font-semibold text-[clamp(28px,3vw,44px)] leading-[1.0] tracking-[-0.03em]">
          {title}
        </span>
        {label && (
          <span className="mt-6 inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em]">
            {label}
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        )}
      </span>
    </ResolvedLink>
  )
}
