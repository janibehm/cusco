'use client'

import {useEffect, useRef, useState} from 'react'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServiceDetailProps = {
  block: ExtractPageBuilderType<'serviceDetail'>
}

type ServiceItem = NonNullable<ExtractPageBuilderType<'serviceDetail'>['services']>[number]

export default function ServiceDetailBlock({block}: ServiceDetailProps) {
  const services = block.services ?? []
  const count = services.length
  const [activeIndex, setActiveIndex] = useState(0)
  const activeRef = useRef(0)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])

  // Scroll-sync (noetic sticky-stack model): the active card is whichever
  // card's centre is nearest the viewport centre. The left nav is sticky and
  // highlights it; the right column is a normal scrolling stack of cards.
  useEffect(() => {
    const update = () => {
      const viewportCenter = window.innerHeight / 2
      let next = 0
      let closest = Number.POSITIVE_INFINITY
      cardRefs.current.forEach((node, index) => {
        if (!node) return
        const rect = node.getBoundingClientRect()
        const center = (rect.top + rect.bottom) / 2
        const distance = Math.abs(center - viewportCenter)
        if (distance < closest) {
          closest = distance
          next = index
        }
      })
      if (next !== activeRef.current) {
        activeRef.current = next
        setActiveIndex(next)
      }
    }
    update()
    window.addEventListener('scroll', update, {passive: true})
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [count])

  const scrollToSection = (index: number) => {
    cardRefs.current[index]?.scrollIntoView({behavior: 'smooth', block: 'center'})
  }

  return (
    <section className="py-[clamp(72px,11vw,160px)]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.4fr] gap-10 lg:gap-[60px] items-start">
          {/* LEFT: sticky section indicator (desktop only) */}
          <div className="hidden self-start lg:block lg:sticky lg:top-[88px]">
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-6">
                {block.eyebrow}
                {count > 0 && `.${activeIndex + 1}`}
              </div>
            )}
            {services.map((service, i) => (
              <button
                key={service._key}
                onClick={() => scrollToSection(i)}
                className={`block text-left w-full py-5 border-b border-hair transition-colors ${
                  i === 0 ? 'border-t border-t-ink' : ''
                } ${activeIndex === i ? 'text-ink' : 'text-muted'}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-1.5">
                      {service.number}
                    </div>
                    <div className="text-2xl font-medium tracking-[-0.02em]">{service.title}</div>
                  </div>
                  {activeIndex === i && <span className="w-2 h-2 bg-klein rounded-full" />}
                </div>
              </button>
            ))}
          </div>

          {/* RIGHT: a scrolling stack of cards; the active one stays lit, the
              rest dim back on desktop (full opacity on mobile for readability). */}
          <div className="flex flex-col gap-[clamp(64px,14vh,150px)]">
            {services.map((service, i) => (
              <div
                key={service._key}
                id={service.number ? `palvelu-${service.number}` : undefined}
                ref={(node) => {
                  cardRefs.current[i] = node
                }}
                className={`scroll-mt-28 transition-opacity duration-500 ${
                  activeIndex === i ? 'opacity-100' : 'opacity-100 lg:opacity-30'
                } ${i % 2 === 0 ? 'bg-paper rounded-2xl -mx-6 px-6 py-10 md:-mx-8 md:px-8 md:py-12' : ''}`}
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}

function ServiceCard({service}: {service: ServiceItem}) {
  const [openKey, setOpenKey] = useState<string | null>(null)

  return (
    <div>
      {service.image?.asset && (
        <div className="relative mb-8 aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-2xl bg-paper">
          <SanityImage
            id={service.image.asset._ref}
            alt={service.image.alt || service.title || ''}
            mode="cover"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      )}
      {service.subtitle && (
        <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein mb-4">
          {service.subtitle}
        </div>
      )}
      {service.heading && (
        <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em] mb-7 max-w-[680px]">
          {service.heading}
        </h2>
      )}
      {service.description && (
        <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[640px] mb-10">
          {service.description}
        </p>
      )}
      {service.items && service.items.length > 0 && (
        <div className="border-t border-hair">
          {service.items.map((item, idx) => {
            const key = item._key ?? String(idx)
            const isOpen = openKey === key
            const hasDescription = Boolean(item.description)
            return (
              <div key={key} className="border-b border-hair">
                <button
                  type="button"
                  onClick={() => hasDescription && setOpenKey(isOpen ? null : key)}
                  aria-expanded={isOpen}
                  className={`grid w-full grid-cols-[60px_1fr_30px] items-center py-4 text-left transition-colors ${
                    hasDescription ? 'hover:text-klein' : 'cursor-default'
                  }`}
                >
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                    ·{String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="text-[17px]">{item.label}</div>
                  {hasDescription && (
                    <div
                      aria-hidden
                      className={`justify-self-end text-xl leading-none text-klein transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </div>
                  )}
                </button>
                {hasDescription && (
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[640px] pb-5 pl-[60px] pr-[30px] text-[clamp(15px,1.1vw,17px)] leading-[1.55] text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
