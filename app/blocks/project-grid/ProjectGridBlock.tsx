import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SitePreview from './SitePreview'
import {linkResolver} from '@/sanity/lib/utils'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectGridProps = {
  block: ExtractPageBuilderType<'projectGrid'>
}

type ProjectItem = NonNullable<ExtractPageBuilderType<'projectGrid'>['projects']>[number]

export default function ProjectGridBlock({block}: ProjectGridProps) {
  const projects = block.projects ?? []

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

        {projects.map((project, index) => (
          <div
            key={project._key}
            className={index < projects.length - 1 ? 'border-b border-hair' : ''}
          >
            <ProjectEntry project={project} reverse={index % 2 === 1} />
          </div>
        ))}
      </BlockContainer>
    </section>
  )
}

function ProjectEntry({project, reverse}: {project: ProjectItem; reverse: boolean}) {
  // `url`, `previewVideoUrl` and `tagline` are optional fields on the project object;
  // access them defensively so the block keeps compiling before Sanity typegen runs.
  const {url, tagline, previewVideoUrl} = project as unknown as {
    url?: string
    tagline?: string
    previewVideoUrl?: string
  }
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''

  return (
    <div className="group grid grid-cols-1 items-center gap-[clamp(24px,4vw,72px)] py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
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
        <h3 className="mb-5 font-semibold text-[clamp(34px,4.4vw,68px)] leading-[0.98] tracking-[-0.035em]">
          {project.name}
        </h3>
        {tagline && (
          <p className="max-w-[460px] text-[clamp(18px,1.7vw,23px)] leading-[1.4] tracking-[-0.015em]">
            {tagline}
          </p>
        )}
        {url && (
          <div className="mt-8 border-t border-hair pt-5">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/visit inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em] text-klein"
            >
              Vieraile sivustolla
              <span aria-hidden className="inline-block transition-transform group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        )}
      </div>

      <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
        <ResolvedLink
          link={project.link ?? undefined}
          className="block"
          ariaLabel={project.name ? `Lue case study: ${project.name}` : 'Lue case study'}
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
        <div className="mt-4">
          <ResolvedLink
            link={project.link ?? undefined}
            className="group/case inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em] text-klein"
          >
            Lue case study
            <span
              aria-hidden
              className="inline-block transition-transform duration-200 group-hover/case:translate-x-1"
            >
              →
            </span>
          </ResolvedLink>
        </div>
      </div>
    </div>
  )
}
