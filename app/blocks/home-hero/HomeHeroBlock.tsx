"use client"

import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeHeroProps = {
  block: ExtractPageBuilderType<'homeHero'>
}

export default function HomeHeroBlock({block}: HomeHeroProps) {
  const hasVideo = Boolean(block.video?.asset?.url)

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20 md:pt-[120px]">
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
      <BlockContainer className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-end pt-10 pb-10 lg:pb-[60px]">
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
      </BlockContainer>
    </section>
  )
}
