import {useLocale} from 'next-intl'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
import {Link} from '@/i18n/navigation'
import {pagePath} from '@/i18n/pages'
import type {Locale} from '@/i18n/routing'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServicesOverviewProps = {
  block: ExtractPageBuilderType<'servicesOverview'>
}

export default function ServicesOverviewBlock({block}: ServicesOverviewProps) {
  const locale = useLocale() as Locale
  const servicesPath = pagePath('services', locale)
  return (
    <section className="pt-[120px] pb-[100px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-[60px] mb-14 lg:items-center">
          {block.heading && (
            <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
              {block.heading}
            </h2>
          )}
          {block.body && (
            <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[600px] text-muted">
              {block.body}
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-y-12 border-t border-ink border-b border-b-ink">
          {block.services?.map((service, i) => (
            <Link
              key={service._key}
              href={service.number ? `${servicesPath}#palvelu-${service.number}` : servicesPath}
              className="block h-full"
            >
              <div
                className={`cursor-pointer px-0 py-8 md:px-8 md:py-10 flex flex-col h-full border-hair ${
                  i < (block.services?.length ?? 0) - 1 ? 'border-b md:border-b-0' : ''
                } ${
                  // No divider on the last column — it would sit on the grid's right edge.
                  i < (block.services?.length ?? 0) - 1 && i % 3 !== 2 ? 'md:border-r' : ''
                }`}
              >
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-4">
                  {service.number}
                </div>
                {service.image?.asset ? (
                  <div className="relative w-full h-[200px] mb-6 overflow-hidden rounded-2xl md:rounded-none">
                    <SanityImage
                      id={service.image.asset._ref}
                      alt={service.image.alt || service.title || ''}
                      mode="cover"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="w-full h-[200px] bg-paper border border-hair rounded-2xl md:rounded-none flex items-center justify-center text-muted font-mono text-[11px] tracking-[0.12em] uppercase mb-6"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 14px)',
                    }}
                  >
                    [ {service.title?.toUpperCase()} ]
                  </div>
                )}
                <div className="text-[clamp(28px,3.2vw,48px)] leading-[1.04] tracking-[-0.025em] font-medium mt-0 mb-3.5">
                  {service.title}
                </div>
                <div className="text-[15px] leading-[1.55] text-muted max-w-[320px]">
                  {service.description}
                </div>
                <div className="mt-auto pt-6">
                  <span className="group/service inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein">
                    {block.readMoreLabel || 'Lue lisää'}
                    <span
                      aria-hidden
                      className="inline-block transition-transform duration-200 group-hover/service:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </BlockContainer>
    </section>
  )
}
