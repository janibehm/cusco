"use client"

import {useEffect, useRef, useState} from 'react'

const SWEEP_START_POSITION = {
  top: '0%',
  left: '0%',
} as const

const SWEEP_END_POSITION = {
  top: '40%',
  left: '55%',
} as const

type LocationMapVisualProps = {
  mapImageUrl: string | null
  mapAlt: string
  coordinates?: string | null
}

export default function LocationMapVisual({mapImageUrl, mapAlt, coordinates}: LocationMapVisualProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [hasTriggered, setHasTriggered] = useState(false)

  useEffect(() => {
    const container = containerRef.current

    if (!container || hasTriggered) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasTriggered(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.35,
        rootMargin: '0px 0px -10% 0px',
      },
    )

    observer.observe(container)

    return () => {
      observer.disconnect()
    }
  }, [hasTriggered])

  return (
    <div ref={containerRef} className="relative aspect-[4/3] border border-white/40 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {mapImageUrl && (
        <img
          src={mapImageUrl}
          alt={mapAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-screen pointer-events-none"
        />
      )}

      {hasTriggered && (
        <div className="absolute inset-0 pointer-events-none" style={{mixBlendMode: 'difference'}}>
          <div
            className="absolute"
            style={{
              ...SWEEP_END_POSITION,
              animation: 'radarSweep 2.4s cubic-bezier(.65,.05,.36,1) forwards',
            }}
          >
            <div
              className="absolute top-0 -translate-y-1/2 h-[2px] bg-white"
              style={{left: '-200vw', right: '-200vw'}}
            />
            <div
              className="absolute left-0 -translate-x-1/2 w-[2px] bg-white"
              style={{top: '-200vh', bottom: '-200vh'}}
            />
          </div>
        </div>
      )}

      {!hasTriggered && (
        <div className="absolute pointer-events-none" style={SWEEP_START_POSITION}>
          <div
            className="absolute top-0 left-0 w-4 h-4 bg-klein rounded-full"
            style={{
              transform: 'translate(-50%, -50%)',
              boxShadow:
                '0 0 0 4px rgba(0,47,167,0.45), 0 0 0 10px rgba(0,47,167,0.18), 0 0 14px 6px rgba(0,47,167,0.12)',
            }}
          />
        </div>
      )}

      {hasTriggered && (
        <div
          className="absolute pointer-events-none"
          style={{
            ...SWEEP_END_POSITION,
            animation: 'radarSweep 2.4s cubic-bezier(.65,.05,.36,1) forwards',
          }}
        >
          <div
            className="absolute top-0 left-0 w-4 h-4 bg-klein rounded-full"
            style={{
              transform: 'translate(-50%, -50%)',
              boxShadow:
                '0 0 0 4px rgba(0,47,167,0.55), 0 0 0 10px rgba(0,47,167,0.28), 0 0 18px 8px rgba(0,47,167,0.18)',
              animation: 'radarHaloBeat 2.4s ease-in-out 2.4s infinite',
            }}
          />
          <div
            className="absolute top-0 left-0 w-4 h-4 rounded-full border-2 border-klein"
            style={{animation: 'radarPulse 2.4s ease-out 2.4s infinite'}}
          />
          <div
            className="absolute top-0 left-0 w-4 h-4 rounded-full border-2 border-klein"
            style={{animation: 'radarPulse 2.4s ease-out 3.6s infinite'}}
          />
        </div>
      )}

      {coordinates && (
        <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.1em] text-white/70">
          {coordinates}
        </div>
      )}
      <div className="absolute top-3 right-3 font-mono text-[10px] tracking-[0.1em] text-white/70">
        ⊹ STUDIO
      </div>
    </div>
  )
}