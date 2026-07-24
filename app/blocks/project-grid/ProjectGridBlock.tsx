'use client'

import {useEffect, useRef, useState} from 'react'
import {useTranslations} from 'next-intl'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectGridProps = {
  block: ExtractPageBuilderType<'projectGrid'>
}

type Project = NonNullable<ExtractPageBuilderType<'projectGrid'>['projects']>[number]

/** Media shown in the pinned panel (and inline on mobile): preview video →
 *  live-site iframe → image → placeholder, filling its rounded frame. */
function ProjectMedia({project}: {project: Project}) {
  const {url, previewVideoUrl} = project as unknown as {url?: string; previewVideoUrl?: string}

  if (previewVideoUrl) {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={previewVideoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    )
  }
  if (url) {
    return (
      <iframe
        className="absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
        src={url}
        title={project.name ?? ''}
        loading="lazy"
        scrolling="no"
        style={{pointerEvents: 'none'}}
      />
    )
  }
  if (project.image?.asset) {
    return (
      <SanityImage
        id={project.image.asset._ref}
        alt={project.image.alt ?? project.name ?? ''}
        mode="cover"
        className="absolute inset-0 h-full w-full object-cover"
      />
    )
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.12em] text-white/60">
      ▸ {project.name?.toUpperCase()}
    </div>
  )
}

export default function ProjectGridBlock({block}: ProjectGridProps) {
  const t = useTranslations('ProjectGrid')
  const projects = block.projects ?? []
  const [active, setActive] = useState(0)
  const textRefs = useRef<Array<HTMLDivElement | null>>([])

  // Observe each step's text against the viewport centre line — where the pinned
  // ~16/10 video is vertically centred — so a project goes active when its text
  // reaches the middle of the video.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index)
            if (!Number.isNaN(index)) setActive(index)
          }
        })
      },
      {rootMargin: '-50% 0px -50% 0px', threshold: 0},
    )
    textRefs.current.forEach((node) => node && observer.observe(node))
    return () => observer.disconnect()
  }, [projects.length])

  if (!projects.length) return null

  return (
    <section className="py-[clamp(64px,9vh,110px)]">
      <BlockContainer>
        {(block.heading || block.allProjectsLabel) && (
          <div className="mb-4 flex items-baseline justify-between border-b border-ink pb-2 lg:mb-8">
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

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.45fr)] lg:gap-6">
          {/* LEFT — scrolling project steps. The top/bottom runway lets the
              first and last steps' text reach viewport centre while the video is
              still pinned there, so all steps (not just the middle ones) align
              with the video's centre. ~(50vh − stepHeight/2). */}
          <div className="lg:pt-[21vh] lg:pb-[21vh]">
            {projects.map((project, i) => {
              const {url, tagline} = project as unknown as {url?: string; tagline?: string}
              return (
                <div
                  key={project._key}
                  className="flex min-h-[56vh] flex-col justify-center lg:min-h-[58vh]"
                >
                  <div
                    data-index={i}
                    ref={(node) => {
                      textRefs.current[i] = node
                    }}
                    className={`transition-opacity duration-500 ${
                      active === i ? 'opacity-100' : 'lg:opacity-30'
                    }`}
                  >
                    {project.number && (
                      <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                        {project.number}
                      </span>
                    )}
                    <h3 className="mt-3 font-semibold text-[clamp(40px,6vw,88px)] leading-[0.96] tracking-[-0.04em]">
                      {project.name}
                    </h3>
                    {tagline && (
                      <p className="mt-5 max-w-[440px] text-[clamp(17px,1.5vw,21px)] leading-[1.4] tracking-[-0.01em] text-muted">
                        {tagline}
                      </p>
                    )}
                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
                      <ResolvedLink
                        link={project.link ?? undefined}
                        className="group/case inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.04em] text-klein"
                        ariaLabel={project.name ? `${t('readCaseStudy')}: ${project.name}` : t('readCaseStudy')}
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

                  {/* Inline media under each step on mobile; the pinned panel
                      handles desktop. */}
                  <div className="mt-8 lg:hidden">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink">
                      <ProjectMedia project={project} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* RIGHT — pinned panel cross-fading between project media */}
          <div className="hidden lg:block">
            <div className="sticky top-0 flex h-screen items-center">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink shadow-[0_30px_60px_rgba(0,0,0,0.18)]">
                {projects.map((project, i) => (
                  <div
                    key={project._key}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      active === i ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <ProjectMedia project={project} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}
