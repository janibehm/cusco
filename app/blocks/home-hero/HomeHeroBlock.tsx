"use client"

import {useEffect, useRef, useState, type RefObject} from 'react'

import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeHeroProps = {
  block: ExtractPageBuilderType<'homeHero'>
}

const SHAPE_SIZE = 88
const SHAPE_GAP = 20

// Solid-white 16:9 poster used when a hero video has no poster set.
const WHITE_POSTER =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='9'%3E%3Crect%20width='16'%20height='9'%20fill='%23ffffff'/%3E%3C/svg%3E"

function HeroShapes({headingRef}: {headingRef: RefObject<HTMLHeadingElement | null>}) {
  const stripRef = useRef<HTMLDivElement>(null)
  const sphereRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const strip = stripRef.current
    const sphere = sphereRef.current
    const box = boxRef.current
    const heading = headingRef.current
    if (!strip || !sphere || !box) return

    const showShapes = () => {
      sphere.style.opacity = '1'
      box.style.opacity = '1'
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showShapes()
      return
    }

    const stripTop = strip.getBoundingClientRect().top
    const headingTop = heading ? heading.getBoundingClientRect().top : stripTop - 120
    // translateY at which a shape's bottom edge touches the top of the heading
    const collisionY = headingTop - stripTop - SHAPE_SIZE
    // start fully above the viewport
    const startY = -(stripTop + SHAPE_SIZE + 60)

    const duration = 1700
    const boxDelay = 160
    const accelerate = 'cubic-bezier(0.5, 0, 1, 0.6)'
    const decelerate = 'cubic-bezier(0, 0.4, 0.4, 1)'

    const sphereFrames: Keyframe[] = [
      {transform: `translateY(${startY}px)`, easing: accelerate, offset: 0},
      {transform: `translateY(${collisionY + 6}px) scale(1)`, easing: 'linear', offset: 0.34},
      {transform: `translateY(${collisionY}px) scale(1.14, 0.8)`, easing: decelerate, offset: 0.37},
      {transform: `translateY(${collisionY - 52}px) scale(0.97, 1.04)`, easing: accelerate, offset: 0.5},
      {transform: 'translateY(-4px) scale(1)', easing: 'linear', offset: 0.64},
      {transform: 'translateY(0) scale(1.12, 0.82)', easing: decelerate, offset: 0.67},
      {transform: 'translateY(-26px) scale(1)', easing: accelerate, offset: 0.79},
      {transform: 'translateY(0) scale(1.05, 0.94)', easing: decelerate, offset: 0.87},
      {transform: 'translateY(-9px) scale(1)', easing: accelerate, offset: 0.93},
      {transform: 'translateY(0) scale(1)', offset: 1},
    ]

    const boxFrames: Keyframe[] = [
      {transform: `translateY(${startY}px) rotate(-160deg)`, easing: accelerate, offset: 0},
      {transform: `translateY(${collisionY + 6}px) scale(1) rotate(-6deg)`, easing: 'linear', offset: 0.34},
      {transform: `translateY(${collisionY}px) scale(1.14, 0.8) rotate(0deg)`, easing: decelerate, offset: 0.37},
      {transform: `translateY(${collisionY - 46}px) scale(0.97, 1.04) rotate(32deg)`, easing: accelerate, offset: 0.5},
      {transform: 'translateY(-4px) scale(1) rotate(84deg)', easing: 'linear', offset: 0.64},
      {transform: 'translateY(0) scale(1.12, 0.82) rotate(90deg)', easing: decelerate, offset: 0.67},
      {transform: 'translateY(-24px) scale(1) rotate(90deg)', easing: accelerate, offset: 0.79},
      {transform: 'translateY(0) scale(1.05, 0.94) rotate(90deg)', easing: decelerate, offset: 0.87},
      {transform: 'translateY(-8px) scale(1) rotate(90deg)', easing: accelerate, offset: 0.93},
      {transform: 'translateY(0) scale(1) rotate(90deg)', offset: 1},
    ]

    showShapes()
    const animations = [
      sphere.animate(sphereFrames, {duration, fill: 'backwards'}),
      box.animate(boxFrames, {duration, delay: boxDelay, fill: 'backwards'}),
    ]

    if (heading) {
      const impactTime = duration * 0.37
      animations.push(
        heading.animate(
          [
            {transform: 'translateY(0)'},
            {transform: 'translateY(6px)', offset: 0.35},
            {transform: 'translateY(0)'},
          ],
          {duration: 150, delay: impactTime, easing: 'ease-out'},
        ),
        heading.animate(
          [
            {transform: 'translateY(0)'},
            {transform: 'translateY(7px)', offset: 0.3},
            {transform: 'translateY(-2px)', offset: 0.7},
            {transform: 'translateY(0)'},
          ],
          {duration: 240, delay: impactTime + boxDelay, easing: 'ease-out'},
        ),
      )
    }

    return () => animations.forEach((animation) => animation.cancel())
  }, [headingRef])

  return (
    <div
      aria-hidden="true"
      ref={stripRef}
      className="absolute left-0 top-full mt-8"
      style={{height: SHAPE_SIZE, width: SHAPE_SIZE * 2 + SHAPE_GAP}}
    >
      <div
        ref={sphereRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: SHAPE_SIZE,
          height: SHAPE_SIZE,
          borderRadius: '50%',
          background: '#002FA7',
          opacity: 0,
          transformOrigin: '50% 100%',
        }}
      />
      <div
        ref={boxRef}
        style={{
          position: 'absolute',
          top: 0,
          left: SHAPE_SIZE + SHAPE_GAP,
          width: SHAPE_SIZE,
          height: SHAPE_SIZE,
          background: '#000',
          opacity: 0,
        }}
      />
    </div>
  )
}

export default function HomeHeroBlock({block}: HomeHeroProps) {
  const highResUrl = block.video?.asset?.url
  const lowResUrl = block.videoLow?.asset?.url
  const hasVideo = Boolean(highResUrl || lowResUrl)
  // Fall back to a solid-white poster if none is set, so a video that can't
  // autoplay (e.g. iOS Low Power Mode) shows white — matching the hero
  // background — rather than a black frame.
  const posterUrl = block.posterUrl
    ? `${block.posterUrl}?w=1920&q=65&auto=format&fit=max`
    : WHITE_POSTER

  const lowResRef = useRef<HTMLVideoElement>(null)
  const highResRef = useRef<HTMLVideoElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [highResReady, setHighResReady] = useState(false)
  // Keep each video (and the iOS play-button overlay) invisible until it is
  // actually playing; the white background shows in the meantime.
  const [lowPlaying, setLowPlaying] = useState(false)
  const [highPlaying, setHighPlaying] = useState(false)

  // React doesn't reliably set the `muted` DOM property before the browser
  // evaluates autoplay, which makes some browsers block it and show a play
  // button. Force muted and kick off playback imperatively; if autoplay is
  // still blocked (e.g. iOS Low Power Mode) start it on the first user
  // interaction instead.
  useEffect(() => {
    const play = () => {
      for (const video of [lowResRef.current, highResRef.current]) {
        if (!video) continue
        video.muted = true
        video.play().catch(() => {})
      }
    }
    play()
    const onInteract = () => {
      play()
      window.removeEventListener('pointerdown', onInteract)
      window.removeEventListener('touchstart', onInteract)
      window.removeEventListener('scroll', onInteract)
    }
    window.addEventListener('pointerdown', onInteract, {passive: true})
    window.addEventListener('touchstart', onInteract, {passive: true})
    window.addEventListener('scroll', onInteract, {passive: true})
    return () => {
      window.removeEventListener('pointerdown', onInteract)
      window.removeEventListener('touchstart', onInteract)
      window.removeEventListener('scroll', onInteract)
    }
  }, [])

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
    <section className="relative flex min-h-[90svh] flex-col overflow-hidden py-20 md:min-h-[100svh] md:py-[120px]">
      {hasVideo && (
        <>
          {lowResUrl && (
            <video
              ref={lowResRef}
              className="hero-video absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-500"
              style={{opacity: lowPlaying ? 1 : 0}}
              src={lowResUrl}
              poster={posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onPlaying={() => setLowPlaying(true)}
            />
          )}
          {highResUrl && (
            <video
              ref={highResRef}
              className="hero-video absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-700"
              style={{opacity: showHighRes && highPlaying ? 1 : 0}}
              src={highResUrl}
              poster={lowResUrl ? undefined : posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onPlaying={() => setHighPlaying(true)}
              onCanPlayThrough={handleHighResReady}
            />
          )}
          <div className="absolute inset-0 -z-10 bg-white/55" />
        </>
      )}
      <BlockContainer className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-center py-10">
          <div className="relative">
            <h1
              ref={headingRef}
              className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em] lg:max-w-[50vw]"
            >
              <span>
                {block.heading}
                <span
                  className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-klein"
                  aria-hidden="true"
                />
              </span>
              {block.headingEmphasis && (
                <>
                  <br />
                  <em className="italic font-normal">{block.headingEmphasis}</em>
                </>
              )}
            </h1>
            <HeroShapes headingRef={headingRef} />
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}
