"use client"

import {useEffect, useRef} from 'react'

const SHAPE_SIZE = 140
const SHAPE_GAP = 24
const TRACK_REPEAT_COUNT = 4
const ROWS = [
  ['#002FA7', '#000', '#002FA7', '#000', '#002FA7', '#000', '#002FA7', '#000', '#002FA7', '#000'],
  ['#000', '#002FA7', '#000', '#002FA7', '#000', '#002FA7', '#000', '#002FA7', '#000', '#002FA7'],
] as const
const ROW_CYCLE_WIDTHS = ROWS.map((row) => row.length * (SHAPE_SIZE + SHAPE_GAP))

export default function InfoBandScrollCarousel() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const trackRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return
    }

    let frameId = 0

    const updateTracks = () => {
      const rect = container.getBoundingClientRect()
      const viewHeight = window.innerHeight
      const rawProgress = 1 - rect.bottom / (viewHeight + rect.height)
      const progress = Math.max(0, Math.min(1, rawProgress))
      const speed = rect.width * 0.55
      const firstRowBaseOffset = -ROW_CYCLE_WIDTHS[0]
      const secondRowBaseOffset = -ROW_CYCLE_WIDTHS[1]

      if (trackRefs.current[0]) {
        trackRefs.current[0].style.transform = `translateX(${firstRowBaseOffset - progress * speed}px)`
      }

      if (trackRefs.current[1]) {
        trackRefs.current[1].style.transform = `translateX(${secondRowBaseOffset + progress * speed - speed * 0.3}px)`
      }
    }

    const onScroll = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(updateTracks)
    }

    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full h-[320px] overflow-hidden bg-paper border-t border-hair flex items-center"
    >
      <div className="flex flex-col gap-6 w-full">
        {ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            ref={(element) => {
              trackRefs.current[rowIndex] = element
            }}
            className="flex w-max gap-6 will-change-transform"
            style={{
              transform: `translateX(-${ROW_CYCLE_WIDTHS[rowIndex]}px)`,
            }}
          >
            {Array.from({length: TRACK_REPEAT_COUNT}, () => row).flat().map((color, index) => (
              <div
                key={`${rowIndex}-${index}`}
                className="rounded-full shrink-0"
                style={{
                  width: SHAPE_SIZE,
                  height: SHAPE_SIZE,
                  background: color,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}