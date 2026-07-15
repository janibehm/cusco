"use client"

import {useRef} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import FloatingShapes from '@/app/components/FloatingShapes'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutHeroProps = {
  block: ExtractPageBuilderType<'aboutHero'>
}

export default function AboutHeroBlock({block}: AboutHeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const bodyRef = useRef<HTMLParagraphElement | null>(null)
  const hasVideo = Boolean(block.video?.asset?.url)
  const shouldAnimate = block.enableAnimation !== false && !hasVideo

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-[140px] pb-10 md:pb-[60px]"
    >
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
      {shouldAnimate && <FloatingShapes containerRef={heroRef} avoidRefs={[headingRef, bodyRef]} />}

      <BlockContainer className="flex flex-1 flex-col justify-center">
        {block.eyebrow && (
          <div className="relative z-[1] mb-7 text-center font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
            {block.eyebrow}
          </div>
        )}
        <div className="relative z-[1] flex flex-col items-center text-center">
          {/* max-width in `ch` (not text-balance) makes the title wrap at the
              same character count at every size, so it folds identically on
              mobile and desktop. */}
          <h1
            ref={headingRef}
            className="mx-auto max-w-[14ch] font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]"
          >
            {block.heading}
            {block.headingEmphasis && (
              <>
                <br />
                <em className="italic font-normal">{block.headingEmphasis}</em>
              </>
            )}
          </h1>
          {block.body && (
            <p
              ref={bodyRef}
              className="mt-8 max-w-[460px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em]"
            >
              {block.body}
            </p>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
