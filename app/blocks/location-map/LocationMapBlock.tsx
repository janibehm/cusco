import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'
import {urlForImage} from '@/sanity/lib/utils'

type LocationMapProps = {
  block: ExtractPageBuilderType<'locationMap'>
}

export default function LocationMapBlock({block}: LocationMapProps) {
  const mapImageUrl = block.mapImage?.asset
    ? urlForImage(block.mapImage as Parameters<typeof urlForImage>[0])?.url()
    : null
  const mapAlt = (block.mapImage as {alt?: string} | undefined)?.alt || 'Kartta'

  return (
    <section className="bg-klein text-white py-[100px] selection:bg-white selection:text-klein">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[60px] items-center">
          <div>
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60 mb-[18px]">
                {block.eyebrow}
              </div>
            )}
            {block.heading && (
              <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                {block.heading}
              </h2>
            )}
            {block.address && (
              <div className="mt-7 text-base leading-[1.6] text-white/85 whitespace-pre-line">
                {block.address}
              </div>
            )}
            {block.details && (
              <div className="mt-2 text-base leading-[1.6] text-white/85 whitespace-pre-line">
                {block.details}
              </div>
            )}
          </div>
          <div className="relative aspect-[4/3] border border-white/40 overflow-hidden">
            {/* Grid pattern (below the map) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Map illustration (above the grid) */}
            {mapImageUrl && (
              <img
                src={mapImageUrl}
                alt={mapAlt}
                className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-screen pointer-events-none"
              />
            )}

            {/* Difference layer: scan-lines auto-contrast against map (white→black, blue→white) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{mixBlendMode: 'difference'}}
            >
              <div
                className="absolute"
                style={{
                  top: '40%',
                  left: '55%',
                  animation: 'radarSweep 2.4s cubic-bezier(.65,.05,.36,1) forwards',
                }}
              >
                {/* Horizontal scan line */}
                <div
                  className="absolute top-0 -translate-y-1/2 h-[2px] bg-white"
                  style={{left: '-200vw', right: '-200vw'}}
                />
                {/* Vertical scan line */}
                <div
                  className="absolute left-0 -translate-x-1/2 w-[2px] bg-white"
                  style={{top: '-200vh', bottom: '-200vh'}}
                />
              </div>
            </div>

            {/* Target pin (klein-blue, no blend — sits on top of everything) */}
            <div
              className="absolute pointer-events-none"
              style={{
                top: '40%',
                left: '55%',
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

            {block.coordinates && (
              <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.1em] text-white/70">
                {block.coordinates}
              </div>
            )}
            <div className="absolute top-3 right-3 font-mono text-[10px] tracking-[0.1em] text-white/70">
              ⊹ STUDIO
            </div>
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}
