'use client'

import Link from 'next/link'
import {useState} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectsShowcaseProps = {
  block: ExtractPageBuilderType<'projectsShowcase'>
}

type ProjectReference = NonNullable<ExtractPageBuilderType<'projectsShowcase'>['projects']>[number]
type ProjectItem = NonNullable<ProjectReference>

const sectionLabels = [
  {key: 'brief', label: 'Brief'},
  {key: 'process', label: 'Prosessi'},
  {key: 'design', label: 'Design'},
  {key: 'technology', label: 'Teknologia'},
  {key: 'result', label: 'Tulos'},
] as const

export default function ProjectsShowcaseBlock({block}: ProjectsShowcaseProps) {
  const projects = (block.projects ?? []).filter((project): project is ProjectItem => Boolean(project))
  const [openProjectSlug, setOpenProjectSlug] = useState<string | null>(null)

  if (projects.length === 0) {
    return null
  }

  return (
    <div>
      <section className="pt-24 md:pt-[140px] pb-10 md:pb-[60px]">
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

      <section className="border-y border-hair">
        <BlockContainer className="!px-0">
          <div
            className="grid grid-cols-1 md:grid-cols-none"
            style={{gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))'}}
          >
            {projects.map((project, index) => (
              <button
                key={project._id}
                type="button"
                onClick={() => {
                  setOpenProjectSlug(project.slug ?? null)
                  window.setTimeout(() => {
                    const element = document.getElementById(`project-${project.slug}`)
                    if (element) {
                      element.scrollIntoView({behavior: 'smooth', block: 'start'})
                    }
                  }, 50)
                }}
                className="flex items-center justify-between gap-6 px-6 py-5 text-left border-r border-hair last:border-r-0 md:first:pl-0 md:last:pr-0"
                style={{borderRightWidth: index === projects.length - 1 ? 0 : undefined}}
              >
                <div>
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-1.5">
                    {project.number || `${String(index + 1).padStart(2, '0')}`} / {project.year}
                  </div>
                  <div className="text-xl font-medium tracking-[-0.02em]">{project.title}</div>
                  {project.category && (
                    <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mt-1">
                      {project.category}
                    </div>
                  )}
                </div>
                <span className="text-xl text-muted" aria-hidden>
                  ↓
                </span>
              </button>
            ))}
          </div>
        </BlockContainer>
      </section>

      {projects.map((project, index) => {
        const sections = sectionLabels.filter(({key}) => Boolean(project[key]))
        const isOpen = openProjectSlug === project.slug
        const accentColor = project.kleinAccent ? 'bg-klein' : 'bg-neutral'

        return (
          <div key={project._id} id={`project-${project.slug}`}>
            <section className="pt-20 md:pt-[100px] pb-0">
              <BlockContainer>
                <div className="grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr] gap-6 md:gap-8 mb-9 items-baseline">
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                    {project.number || `${String(index + 1).padStart(2, '0')}`} /
                  </div>
                  <div className="flex flex-col gap-6 border-b border-ink pb-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <h2 className="font-semibold text-[clamp(36px,5vw,80px)] leading-[0.96] tracking-[-0.04em]">
                        {project.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 mt-4">
                        <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                          {[project.category, project.year].filter(Boolean).join(' · ')}
                        </span>
                        {(project.tags ?? []).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-hair px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {project.slug && (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 rounded-full border border-hair px-5 py-3 text-sm font-medium transition hover:border-klein hover:text-klein"
                        >
                          Avaa projektisivu
                        </Link>
                      )}
                      {project.websiteUrl && (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 text-sm font-medium transition hover:bg-klein hover:border-klein hover:text-white"
                        >
                          Vieraile sivustolla ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </BlockContainer>

              <div className={`relative min-h-[340px] md:min-h-[560px] ${accentColor}`}>
                {project.coverImage?.asset ? (
                  <SanityImage
                    id={project.coverImage.asset._ref}
                    alt={project.coverImage.alt || project.title || ''}
                    mode="cover"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-white/60 font-mono text-xs tracking-[0.14em]">
                    {project.title?.toUpperCase()} · PROJECT IMAGE
                  </div>
                )}
              </div>
            </section>

            <section className="py-16 md:py-20 lg:py-[100px]">
              <BlockContainer>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
                  <div>
                    {sections.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setOpenProjectSlug(isOpen ? null : project.slug ?? null)}
                        className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em]"
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full border text-sm transition ${
                            isOpen
                              ? 'border-klein bg-klein text-white rotate-45'
                              : 'border-ink text-ink'
                          }`}
                        >
                          +
                        </span>
                        {isOpen ? 'Sulje case study' : 'Lue case study'}
                      </button>
                    )}

                    <div className="flex flex-col gap-6">
                      {(project.technologies ?? []).length > 0 && (
                        <div>
                          <div className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                            Teknologia
                          </div>
                          <div className="flex flex-col gap-1.5">
                            {project.technologies?.map((technology) => (
                              <div key={technology} className="flex items-center gap-2">
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${project.kleinAccent ? 'bg-klein' : 'bg-ink'}`}
                                />
                                <span className="text-sm">{technology}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {project.year && (
                        <div>
                          <div className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                            Vuosi
                          </div>
                          <div className="text-sm">{project.year}</div>
                        </div>
                      )}
                      {project.category && (
                        <div>
                          <div className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                            Toimiala
                          </div>
                          <div className="text-sm">{project.category}</div>
                        </div>
                      )}
                      {project.websiteUrl && (
                        <div>
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-klein underline-offset-4 hover:underline"
                          >
                            {project.websiteUrl.replace(/^https?:\/\//, '')} ↗
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    {project.description && (
                      <p className="mb-10 text-[clamp(18px,1.8vw,24px)] leading-[1.45] tracking-[-0.015em]">
                        {project.description}
                      </p>
                    )}

                    {sections.length > 0 && (
                      <div
                        className="overflow-hidden transition-all duration-500"
                        style={{maxHeight: isOpen ? 2200 : 0}}
                      >
                        <div>
                          {sections.map(({key, label}, sectionIndex) => (
                            <div
                              key={key}
                              className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-5 md:gap-8 border-t border-hair py-7"
                            >
                              <div
                                className={`font-mono text-[11.5px] uppercase tracking-[0.04em] ${
                                  sectionIndex === sections.length - 1 ? 'text-klein' : 'text-muted'
                                }`}
                              >
                                {label}
                              </div>
                              <p className="text-base leading-[1.7] whitespace-pre-line">{project[key]}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {sections.length > 0 && !isOpen && (
                      <button
                        type="button"
                        onClick={() => setOpenProjectSlug(project.slug ?? null)}
                        className="mt-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
                      >
                        <span className="inline-block h-4 w-px bg-hair" />
                        {sections.map(({label}) => label).join(' · ')}
                      </button>
                    )}
                  </div>
                </div>
              </BlockContainer>
            </section>

            {index < projects.length - 1 && <div className="h-px bg-ink" />}
          </div>
        )
      })}
    </div>
  )
}