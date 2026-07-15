'use client'

import {useEffect, useState} from 'react'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProcessGridProps = {
  block: ExtractPageBuilderType<'processGrid'>
}

// The hover highlight only applies on hover-capable desktop screens.
const DESKTOP_HOVER = '(hover: hover) and (min-width: 1024px)'

export default function ProcessGridBlock({block}: ProcessGridProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Below the desktop breakpoint (or on touch) force the first step to stay
  // highlighted — no hover means it must not get stuck on another step.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_HOVER)
    const sync = () => {
      if (!mq.matches) setActiveIndex(0)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section className="bg-paper py-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-[60px] mb-14">
          {block.eyebrow && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {block.eyebrow}
            </div>
          )}
          <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
            {block.heading}
            {block.headingEmphasis && (
              <>
                {' '}
                <em className="italic font-normal">{block.headingEmphasis}</em>
              </>
            )}
          </h2>
        </div>
        {block.steps && block.steps.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-ink">
            {block.steps.map((step: typeof block.steps[number], i: number) => {
              const isActive = activeIndex === i
              return (
                <div
                  key={step._key}
                  onMouseEnter={() => {
                    // Only change the highlight on hover-capable desktop
                    // screens; otherwise the first step stays highlighted.
                    if (window.matchMedia(DESKTOP_HOVER).matches) setActiveIndex(i)
                  }}
                  className={`relative p-8 transition-colors duration-300 ease-out cursor-default ${
                    (i + 1) % 3 !== 0 ? 'md:border-r border-hair' : ''
                  } ${i < (block.steps?.length ?? 0) - 3 ? 'border-b border-hair' : ''} ${
                    isActive ? 'bg-klein text-white' : ''
                  }`}
                >
                  <div className="flex justify-between mb-6">
                    <div
                      className={`font-mono text-[11.5px] uppercase tracking-[0.04em] transition-colors duration-300 ${
                        isActive ? 'text-white/70' : 'text-muted'
                      }`}
                    >
                      {step.number}
                    </div>
                    <div
                      className={`font-mono text-[11.5px] uppercase tracking-[0.04em] transition-colors duration-300 ${
                        isActive ? 'text-white/70' : 'text-muted'
                      }`}
                    >
                      {step.duration}
                    </div>
                  </div>
                  <div
                    className={`text-[clamp(24px,2.5vw,36px)] leading-[1.1] tracking-[-0.02em] font-medium mb-3 transition-transform duration-300 ease-out ${
                      isActive ? 'translate-x-1' : ''
                    }`}
                  >
                    {step.title}
                  </div>
                  <div
                    className={`text-sm leading-[1.55] transition-colors duration-300 ${
                      isActive ? 'text-white/85' : 'text-muted'
                    }`}
                  >
                    {step.description}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
