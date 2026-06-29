import type {CSSProperties} from 'react'

// A single row of alternating black / blue spheres, sized and spaced to match
// the rest of the page (the gap mirrors the hero shapes' 20px gap). The row
// drifts left forever via `.animate-info-band` (see globals.css).
const SHAPE_SIZE = 96
const SHAPE_GAP = 20
const TRACK_REPEAT_COUNT = 5
// One cycle keeps an even shape count so the black / blue pattern stays seamless
// across the loop seam. The animation shifts by exactly one cycle width.
const CYCLE_LENGTH = 10
const CYCLE_WIDTH = CYCLE_LENGTH * (SHAPE_SIZE + SHAPE_GAP)

export default function InfoBandScrollCarousel() {
  return (
    <div className="w-full h-[120px] overflow-hidden bg-white flex items-center">
      <div
        className="flex w-max items-center animate-info-band will-change-transform"
        style={{gap: SHAPE_GAP, '--info-band-cycle': `${CYCLE_WIDTH}px`} as CSSProperties}
      >
        {Array.from({length: TRACK_REPEAT_COUNT * CYCLE_LENGTH}, (_, index) => (
          <div
            key={index}
            className="rounded-full shrink-0"
            style={{
              width: SHAPE_SIZE,
              height: SHAPE_SIZE,
              background: index % 2 === 0 ? '#000' : '#002FA7',
            }}
          />
        ))}
      </div>
    </div>
  )
}
