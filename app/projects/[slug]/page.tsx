import Link from 'next/link'
import {notFound} from 'next/navigation'

import SanityImage from '@/app/components/SanityImage'
import {allProjectsQuery, getProjectQuery} from '@/sanity/lib/queries'
import {client} from '@/sanity/lib/client'
import {sanityFetch} from '@/sanity/lib/live'
import {GetProjectQueryResult} from '@/sanity.types'

type Props = {
  params: Promise<{slug: string}>
}

const projectSections = [
  {key: 'brief', label: 'Brief'},
  {key: 'process', label: 'Prosessi'},
  {key: 'design', label: 'Design'},
  {key: 'technology', label: 'Teknologia'},
  {key: 'result', label: 'Tulos'},
] as const

export async function generateStaticParams() {
  const projects = await client.fetch(allProjectsQuery)

  return projects?.map((project: {slug: string}) => ({slug: project.slug})) || []
}

export default async function ProjectPage({params}: Props) {
  const {slug} = await params

  const {data: project} = await sanityFetch({
    query: getProjectQuery,
    params: {slug},
  })

  if (!project?._id) {
    notFound()
  }

  const caseStudySections = projectSections.filter(({key}) => Boolean(project[key]))
  const accentColor = project.kleinAccent ? 'bg-klein' : 'bg-neutral'

  return (
    <div className="pt-24 md:pt-[120px] pb-20">
      <div className="section-container">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted hover:text-klein"
        >
          ← Takaisin projekteihin
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-16 items-end mb-10">
          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-4">
              {[project.number, project.category, project.year].filter(Boolean).join(' · ')}
            </div>
            <h1 className="font-semibold text-[clamp(48px,7vw,120px)] leading-[0.94] tracking-[-0.045em]">
              {project.title}
            </h1>
            {(project.tags ?? []).length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hair px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            {project.description && (
              <p className="text-[clamp(17px,1.35vw,20px)] leading-[1.55] tracking-[-0.01em] max-w-[520px]">
                {project.description}
              </p>
            )}
            {project.websiteUrl && (
              <div className="mt-6">
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 text-sm font-medium transition hover:bg-klein hover:border-klein hover:text-white"
                >
                  Vieraile sivustolla ↗
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`relative min-h-[340px] md:min-h-[620px] ${accentColor}`}>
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

      <div className="section-container pt-14 md:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_2fr] gap-10 lg:gap-20">
          <aside className="space-y-8">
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
          </aside>

          <div>
            {caseStudySections.map(({key, label}, index) => (
              <div
                key={key}
                className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-5 md:gap-8 border-t border-hair py-7"
              >
                <div
                  className={`font-mono text-[11.5px] uppercase tracking-[0.04em] ${
                    index === caseStudySections.length - 1 ? 'text-klein' : 'text-muted'
                  }`}
                >
                  {label}
                </div>
                <p className="text-base leading-[1.7] whitespace-pre-line">{project[key]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}