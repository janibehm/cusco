'use client'

import {useState} from 'react'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServiceDetailProps = {
  block: ExtractPageBuilderType<'serviceDetail'>
}

export default function ServiceDetailBlock({block}: ServiceDetailProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const services = block.services ?? []
  const active = services[activeIndex]

  return (
    <section className="py-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.4fr] gap-10 lg:gap-[60px]">
          <div>
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-6">
                {block.eyebrow}
                {active && `.${activeIndex + 1}`}
              </div>
            )}
            {services.map((service, i) => (
              <button
                key={service._key}
                onClick={() => setActiveIndex(i)}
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
                  {activeIndex === i && (
                    <span className="w-2 h-2 bg-klein rounded-full" />
                  )}
                </div>
              </button>
            ))}
          </div>
          {active && (
            <div key={activeIndex} className="animate-fadeIn">
              {active.subtitle && (
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein mb-4">
                  {active.subtitle}
                </div>
              )}
              {active.heading && (
                <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em] mb-7 max-w-[680px]">
                  {active.heading}
                </h2>
              )}
              {active.description && (
                <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[640px] mb-10">
                  {active.description}
                </p>
              )}
              {active.items && active.items.length > 0 && (
                <div className="border-t border-hair">
                  {active.items.map((item, idx) => (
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
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
