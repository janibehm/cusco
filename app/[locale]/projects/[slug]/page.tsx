import type {Metadata} from 'next'
import type {PortableTextBlock} from 'next-sanity'
import {notFound} from 'next/navigation'
import {getTranslations, setRequestLocale} from 'next-intl/server'

import {Link} from '@/i18n/navigation'
import CaseStudyBody from '@/app/components/CaseStudyBody'
import SitePreview from '@/app/blocks/project-grid/SitePreview'
import {allProjectsQuery, getProjectQuery, projectsNavQuery} from '@/sanity/lib/queries'
import {client} from '@/sanity/lib/client'
import {sanityFetch} from '@/sanity/lib/live'
import {hreflangAlternates} from '@/app/seo'
import {routing, type Locale} from '@/i18n/routing'
import {pagePath} from '@/i18n/pages'

type Props = {
  params: Promise<{slug: string; locale: string}>
}

export async function generateStaticParams() {
  const projects = await client.fetch(allProjectsQuery)
  return (
    projects
      ?.filter((project) => project.slug)
      .map((project) => ({
        locale: project.language ?? routing.defaultLocale,
        slug: project.slug as string,
      })) ?? []
  )
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug, locale} = await params
  const project = await client.fetch(getProjectQuery, {slug, language: locale})
  if (!project?._id) return {}
  return {
    title: project.title,
    description: project.description ?? undefined,
    alternates: await hreflangAlternates({
      docId: project._id,
      current: {language: locale, slug},
      toPath: (s) => `/projects/${s}`,
    }),
  }
}

function splitParas(text?: string | null): string[] {
  return (text ?? '').split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
}

// Rich-text case-study fields are Portable Text arrays.
function hasContent(value?: unknown): value is PortableTextBlock[] {
  return Array.isArray(value) && value.length > 0
}

function host(url?: string | null) {
  return url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
}

export default async function ProjectPage({params}: Props) {
  const {slug, locale} = await params
  setRequestLocale(locale)
  const t = await getTranslations('ProjectDetail')
  const projectsHref = pagePath('projects', locale as Locale)
  const contactHref = pagePath('contact', locale as Locale)

  const [{data: project}, {data: allProjects}] = await Promise.all([
    sanityFetch({query: getProjectQuery, params: {slug, language: locale}}),
    sanityFetch({query: projectsNavQuery, params: {language: locale}}),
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
    [t('industry'), project.category ?? ''],
    [t('year'), project.year ?? ''],
    [t('services'), (project.tags ?? []).join(', ')],
    [t('technologies'), (project.technologies ?? []).join(', ')],
  ].filter(([, v]) => Boolean(v)) as [string, string][]

  return (
    <div>
      {/* HERO */}
      <section className="pt-[clamp(110px,14vh,150px)] pb-[clamp(40px,6vh,64px)]">
        <div className="section-container">
          <div className="mb-9 flex items-center justify-between">
            <Link
              href={projectsHref}
              className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted transition-colors hover:text-ink"
            >
              ← {t('backToProjects')}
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
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/visit mt-5 inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted transition-colors hover:text-klein"
            >
              {project.websiteLinkText || t('visitSite')}
              <span
                aria-hidden
                className="inline-block transition-transform group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          )}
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
      {hasContent(project.brief) && (
        <CaseBlock label={t('starting')}>
          <CaseStudyBody value={project.brief} />
        </CaseBlock>
      )}

      {/* SUUNNITTELUN YDIN */}
      {hasContent(project.process) && (
        <CaseBlock label={t('designCore')}>
          <CaseStudyBody value={project.process} />
        </CaseBlock>
      )}

      {/* SUUNNITTELU */}
      {hasContent(project.design) && (
        <CaseBlock label={t('design')}>
          <CaseStudyBody value={project.design} />
        </CaseBlock>
      )}

      {/* MITEN TÄMÄ KASVATTAA MYYNTIÄ */}
      {hasContent(project.result) && (
        <section className="mt-[clamp(80px,12vh,140px)] bg-klein text-white">
          <div className="py-[clamp(90px,13vh,150px)]">
            <div className="section-container">
              <div className="grid grid-cols-1 gap-[clamp(24px,4vw,72px)] lg:grid-cols-[220px_1fr]">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60">
                  {t('salesLabel')}
                </div>
                <div>
                  <h2 className="mb-8 max-w-[820px] font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                    {project.salesHeading || t('salesHeading')}
                  </h2>
                  <CaseStudyBody value={project.result} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TEKNINEN TOTEUTUS */}
      {hasContent(project.technology) && (
        <CaseBlock label={t('technical')}>
          <CaseStudyBody value={project.technology} />
        </CaseBlock>
      )}

      {/* CLOSING CTA */}
      <CaseBlock label={t('summary')}>
        <div className="border-t border-ink pt-[clamp(32px,5vh,48px)]">
          <p className="mb-8 max-w-[780px] text-[clamp(24px,2.6vw,40px)] font-medium leading-[1.1] tracking-[-0.03em]">
            {t('summaryQuestion')}
          </p>
          <Link
            href={contactHref}
            className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-ink bg-ink px-[38px] py-[22px] text-[17px] font-medium text-white tracking-[-0.01em] transition-colors hover:border-klein hover:bg-klein"
          >
            {t('contact')}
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
              {t('nextProject')}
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
                  {t('readCase')} →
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
            ─── {t('ctaEyebrow')} ───
          </div>
          <div className="font-semibold text-[clamp(64px,11vw,180px)] leading-[0.92] tracking-[-0.05em]">
            {t('ctaLine1')}
            <br />
            <em className="font-normal italic">{t('ctaEmphasis')}</em> {t('ctaLine2')}
            <span className="text-klein">.</span>
          </div>
          <div className="mt-14">
            <Link
              href={contactHref}
              className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-white px-[38px] py-[22px] text-[17px] font-medium tracking-[-0.01em] transition-colors hover:border-klein hover:bg-klein"
            >
              {t('ctaButton')}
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
