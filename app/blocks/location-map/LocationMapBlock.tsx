import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type LocationMapProps = {
  block: ExtractPageBuilderType<'locationMap'>
}

export default function LocationMapBlock({block}: LocationMapProps) {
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
            {/* Grid pattern */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            {/* Crosshairs */}
            <div className="absolute top-[40%] left-0 right-0 h-[2px] bg-white/50" />
            <div className="absolute top-0 bottom-0 left-[55%] w-[2px] bg-white/50" />
            {/* Pin dot */}
            <div
              className="absolute top-[40%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full"
              style={{
                boxShadow: '0 0 0 6px rgba(255,255,255,0.25), 0 0 0 14px rgba(255,255,255,0.12)',
              }}
            />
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
