"use client"

import {useEffect, useRef, useState} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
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
  const highResUrl = block.video?.asset?.url
  const lowResUrl = block.videoLow?.asset?.url
  const hasVideo = Boolean(highResUrl || lowResUrl)
  const posterUrl = block.posterUrl
    ? `${block.posterUrl}?w=1920&q=65&auto=format&fit=max`
    : undefined

  const lowResRef = useRef<HTMLVideoElement>(null)
  const highResRef = useRef<HTMLVideoElement>(null)
  const [highResReady, setHighResReady] = useState(false)

  // When the high-res video can play through, align its position with the
  // low-res one so the crossfade doesn't visibly jump, then reveal it.
  const handleHighResReady = () => {
    const lowRes = lowResRef.current
    const highRes = highResRef.current
    if (highRes && lowRes && highRes.duration) {
      highRes.currentTime = lowRes.currentTime % highRes.duration
    }
    setHighResReady(true)
  }

  // Show the high-res layer once it's ready, or immediately if there's no
  // low-res placeholder to fall back to.
  const showHighRes = highResReady || !lowResUrl

  return (
    <section className="relative flex min-h-[90svh] flex-col overflow-hidden pt-20 md:min-h-[100svh] md:pt-[120px]">
      {hasVideo && (
        <>
          {lowResUrl && (
            <video
              ref={lowResRef}
              className="absolute inset-0 -z-10 h-full w-full object-cover"
              src={lowResUrl}
              poster={posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          )}
          {highResUrl && (
            <video
              ref={highResRef}
              className="absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-700"
              style={{opacity: showHighRes ? 1 : 0}}
              src={highResUrl}
              poster={lowResUrl ? undefined : posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onCanPlayThrough={handleHighResReady}
            />
          )}
          <div className="absolute inset-0 -z-10 bg-white/55" />
        </>
      )}
      <BlockContainer className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-center pt-10 pb-10 lg:justify-end lg:pb-[60px]">
          <HeroShapes />
          <h1 className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em] lg:max-w-[50vw]">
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
