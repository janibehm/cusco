"use client"

import {useEffect, useState} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeHeroProps = {
  block: ExtractPageBuilderType<'homeHero'>
}

function HeroShapes() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setReady(true), 80)
    return () => window.clearTimeout(timeoutId)
  }, [])

  const size = 88

  return (
    <div aria-hidden="true" style={{marginBottom: 32}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 20, height: size, overflow: 'visible'}}>
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            background: '#002FA7',
            flexShrink: 0,
            transform: ready ? 'translateY(0)' : 'translateY(-180px)',
            opacity: ready ? 1 : 0,
            transition: ready
              ? 'transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms ease'
              : 'none',
          }}
        />
        <div
          style={{
            width: size,
            height: size,
            flexShrink: 0,
            background: '#000',
            transform: ready ? 'translateX(0) rotate(0deg)' : 'translateX(320px) rotate(270deg)',
            opacity: ready ? 1 : 0,
            transition: ready
              ? 'transform 750ms cubic-bezier(0.25, 0.46, 0.45, 0.94) 120ms, opacity 200ms ease 120ms'
              : 'none',
          }}
        />
      </div>
    </div>
  )
}

export default function HomeHeroBlock({block}: HomeHeroProps) {
  return (
    <section className="pt-20 md:pt-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-[60px] items-end pb-10 lg:pb-[60px]">
          <div>
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-7">
                {block.eyebrow}
              </div>
            )}
            <h1 className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]">
              {block.heading}
              {block.headingEmphasis && (
                <>
                  <br />
                  <em className="italic font-normal">{block.headingEmphasis}</em>
                </>
              )}
            </h1>
          </div>
          <div className="pb-0 lg:pb-[18px]">
            <HeroShapes />

            {block.body && (
              <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[460px]">
                {block.body}
              </p>
            )}
            <div className="flex flex-wrap gap-3.5 mt-8">
              {block.primaryButton?.buttonText && (
                <ResolvedLink
                  link={block.primaryButton.link ?? undefined}
                  className="group inline-flex items-center gap-3.5 px-[38px] py-[22px] border-[1.5px] border-ink rounded-full font-medium text-[17px] tracking-[-0.01em] transition-colors hover:bg-ink hover:text-white"
                >
                  {block.primaryButton.buttonText}
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                </ResolvedLink>
              )}
              {block.secondaryButton?.buttonText && (
                <ResolvedLink
                  link={block.secondaryButton.link ?? undefined}
                  className="inline-flex items-center gap-3.5 px-[38px] py-[22px] border-[1.5px] border-hair rounded-full font-medium text-[17px] tracking-[-0.01em] text-muted transition-colors hover:bg-ink hover:text-white hover:border-ink"
                >
                  {block.secondaryButton.buttonText}
                </ResolvedLink>
              )}
            </div>
          </div>
        </div>

        {block.stats && block.stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-ink border-b border-b-hair py-4">
            {block.stats.map((stat: typeof block.stats[number]) => (
              <div key={stat._key}>
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2">
                  {stat.code} / {stat.label}
                </div>
                <div className="text-sm font-medium">{stat.value}</div>
              </div>
            ))}
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
