import {useTranslations} from 'next-intl'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SitePreview from './SitePreview'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectGridProps = {
  block: ExtractPageBuilderType<'projectGrid'>
}

type Project = NonNullable<ExtractPageBuilderType<'projectGrid'>['projects']>[number]

export default function ProjectGridBlock({block}: ProjectGridProps) {
  const projects = block.projects ?? []
  if (!projects.length) return null

  return (
    <section className="pt-[clamp(64px,9vh,110px)]">
      <BlockContainer>
        {(block.heading || block.allProjectsLabel) && (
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
        )}

        <div>
          {projects.map((project, index) => (
            <div
              key={project._key}
              className={index < projects.length - 1 ? 'border-b border-hair' : ''}
            >
              <ProjectRow project={project} reverse={index % 2 === 1} />
            </div>
          ))}
        </div>
      </BlockContainer>
    </section>
  )
}

function ProjectRow({project, reverse}: {project: Project; reverse: boolean}) {
  const t = useTranslations('ProjectGrid')
  // `url` and `previewVideoUrl` are optional fields; access them defensively so
  // the block keeps compiling before Sanity typegen runs.
  const {url, previewVideoUrl} = project as unknown as {url?: string; previewVideoUrl?: string}
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''

  return (
    <div className="grid grid-cols-1 items-center gap-[clamp(24px,4vw,72px)] py-[clamp(48px,7vh,80px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>
        <h3 className="mb-6 font-semibold text-[clamp(40px,5.2vw,80px)] leading-[0.96] tracking-[-0.04em]">
          {project.name}
        </h3>
        <div className="flex flex-col items-start gap-3">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/visit inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em] text-klein"
            >
              {t('visitSite')}
              <span aria-hidden className="inline-block transition-transform group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5">
                ↗
              </span>
            </a>
          )}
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
        </div>
      </div>

      <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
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
            frame={false}
          />
        </ResolvedLink>
      </div>
    </div>
  )
}
