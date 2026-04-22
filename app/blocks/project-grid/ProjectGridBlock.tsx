'use client'

import {useState} from 'react'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProjectGridProps = {
  block: ExtractPageBuilderType<'projectGrid'>
}

export default function ProjectGridBlock({block}: ProjectGridProps) {
  return (
    <section className="pt-[100px] pb-[60px]">
      <BlockContainer>
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-10 gap-4">
          {block.heading && (
            <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
              {block.heading}{' '}
              {block.yearRange && (
                <span className="font-mono text-xs text-muted align-top ml-3">
                  {block.yearRange}
                </span>
              )}
            </h2>
          )}
          {block.allProjectsLabel && (
            <ResolvedLink
              link={block.allProjectsLink ?? undefined}
              className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted"
            >
              {block.allProjectsLabel}
            </ResolvedLink>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {block.projects?.map((project, idx) => (
            <ProjectCard key={project._key} project={project} index={idx} />
          ))}
        </div>
      </BlockContainer>
    </section>
  )
}

type ProjectItem = NonNullable<
  ExtractPageBuilderType<'projectGrid'>['projects']
>[number]

function ProjectCard({project, index}: {project: ProjectItem; index: number}) {
  const [hover, setHover] = useState(false)
  const featured = project.featured || index === 0

  return (
    <ResolvedLink link={project.link ?? undefined}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="cursor-pointer"
      >
        <div
          className={`relative aspect-[4/3] overflow-hidden border border-hair ${featured ? 'bg-klein' : 'bg-[#0d0d0d]'}`}
        >
          {project.image?.asset ? (
            <SanityImage
              id={project.image.asset._ref}
              alt={project.image.alt || project.name || ''}
              mode="cover"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 18px)',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-white/50 font-mono text-xs tracking-[0.1em]">
                [ {project.name?.toUpperCase()} ]
              </div>
            </>
          )}
          {project.tag && (
            <div className="absolute top-4 left-4 px-2.5 py-1.5 bg-white text-klein font-mono text-[10px] tracking-[0.12em]">
              ● {project.tag}
            </div>
          )}
          <div
            className={`absolute right-4 bottom-4 w-11 h-11 rounded-full border border-white/50 flex items-center justify-center transition-all duration-200 ${
              hover
                ? featured
                  ? 'bg-white text-klein'
                  : 'bg-ink text-white'
                : 'bg-transparent text-transparent'
            }`}
          >
            ↗
          </div>
        </div>
        <div className="flex justify-between pt-3.5">
          <div>
            <div className="text-lg font-medium tracking-[-0.015em]">{project.name}</div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mt-1">
              {project.category}
            </div>
          </div>
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
            № {project.number} / {project.year}
          </div>
        </div>
      </div>
    </ResolvedLink>
  )
}
