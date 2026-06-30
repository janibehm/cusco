"use client"

import {useRef} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import FloatingShapes from '@/app/components/FloatingShapes'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ContactHeroProps = {
  block: ExtractPageBuilderType<'contactHero'>
}

export default function ContactHeroBlock({block}: ContactHeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const hasVideo = Boolean(block.video?.asset?.url)
  const shouldAnimate = block.enableAnimation !== false && !hasVideo

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-24 md:pt-[140px] pb-10 md:pb-[60px]">
      {hasVideo && (
        <>
          <video
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            src={block.video!.asset!.url}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 -z-10 bg-white/55" />
        </>
      )}
      {shouldAnimate && <FloatingShapes containerRef={heroRef} />}

      <BlockContainer>
        {block.eyebrow && (
          <div className="relative z-[1] font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-7">
            {block.eyebrow}
          </div>
        )}
        <div className="relative z-[1] grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-[60px] items-end">
          <h1 className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]">
            {block.heading}
            {block.headingEmphasis && (
              <>
                <br />
                <em className="italic font-normal">{block.headingEmphasis}</em>
              </>
            )}
          </h1>
          {block.body && (
            <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[460px] pb-0 lg:pb-7">
              {block.body}
            </p>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
