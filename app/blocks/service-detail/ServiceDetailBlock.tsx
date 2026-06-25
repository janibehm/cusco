'use client'

import {useEffect, useRef, useState} from 'react'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServiceDetailProps = {
  block: ExtractPageBuilderType<'serviceDetail'>
}

type ServiceItem = NonNullable<ExtractPageBuilderType<'serviceDetail'>['services']>[number]

export default function ServiceDetailBlock({block}: ServiceDetailProps) {
  const services = block.services ?? []
  const count = services.length
  const [activeIndex, setActiveIndex] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)

  // Derive the active card from how far we've scrolled into the pinned block:
  // each card gets one viewport-height of scroll.
  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const vh = window.innerHeight
      const top = el.getBoundingClientRect().top
      const index = Math.round(-top / vh)
      setActiveIndex(Math.max(0, Math.min(count - 1, index)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [count])

  const scrollToSection = (index: number) => {
    const el = wrapRef.current
    if (!el) return
    const vh = window.innerHeight
    const top = el.getBoundingClientRect().top
    window.scrollBy({top: top + index * vh, behavior: 'smooth'})
  }

  const active = services[activeIndex]

  return (
    <section>
      {/* the whole block pins to the viewport; one full screen of scroll per service */}
      <div ref={wrapRef} className="relative" style={{height: `${count * 100}vh`}}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <BlockContainer className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.4fr] gap-10 lg:gap-[60px] items-center">
              {/* LEFT: current-section indicator */}
              <div>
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
                        <div className="text-2xl font-medium tracking-[-0.02em]">
                          {service.title}
                        </div>
                      </div>
                      {activeIndex === i && <span className="w-2 h-2 bg-klein rounded-full" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* RIGHT: pinned card that swaps as you scroll */}
              <div>
                {active && (
                  <div key={activeIndex} className="animate-slideUpIn">
                    <ServiceCard service={active} />
                  </div>
                )}
              </div>
            </div>
          </BlockContainer>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({service}: {service: ServiceItem}) {
  return (
    <div>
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
          {service.items.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-[60px_1fr_30px] py-4 border-b border-hair items-center"
            >
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                ·{String(idx + 1).padStart(2, '0')}
              </div>
              <div className="text-[17px]">{item}</div>
              <div className="text-klein">→</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
