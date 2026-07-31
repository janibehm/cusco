'use client'

import {useState} from 'react'
import type {PortableTextBlock} from 'next-sanity'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import CaseStudyBody from '@/app/components/CaseStudyBody'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type FaqSectionProps = {
  block: ExtractPageBuilderType<'faqSection'>
}

export default function FaqSectionBlock({block}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-[60px] mb-14">
          <div>
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-6">
                {block.eyebrow}
              </div>
            )}
            {block.heading && (
              <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                {block.heading}
              </h2>
            )}
          </div>
          {block.body && (
            <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[560px] pt-0 lg:pt-4 text-muted">
              {block.body}
            </p>
          )}
        </div>
        {block.items && block.items.length > 0 && (
          <div className="border-t border-ink">
            {block.items.map((item, i) => {
              const isOpen = openIndex === i
              return (
                <div key={item._key} className="border-b border-hair">
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full text-left py-7 flex justify-between items-center gap-6"
                  >
                    <div className="flex gap-7 items-baseline">
                      <span className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                        ·{String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[22px] font-medium tracking-[-0.02em]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center text-lg leading-none shrink-0 transition-all ${
                        isOpen
                          ? 'border-klein bg-klein text-white'
                          : 'border-ink bg-transparent text-ink'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && item.answer && item.answer.length > 0 && (
                    <div className="pb-8 pl-[72px] max-w-[780px] text-muted">
                      <CaseStudyBody value={item.answer as unknown as PortableTextBlock[]} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
