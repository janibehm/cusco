import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServiceHeroProps = {
  block: ExtractPageBuilderType<'serviceHero'>
}

function MorphShape() {
  return (
    <div className="relative h-[112px] w-[112px] lg:h-[136px] lg:w-[136px]" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          animation: 'serviceHeroMorph 4.2s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate',
          transformOrigin: 'center',
        }}
      />
    </div>
  )
}

export default function ServiceHeroBlock({block}: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden pt-24 md:pt-[140px] pb-10 md:pb-[60px]">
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
          <div className="relative min-h-[280px] lg:min-h-[360px]">
            <div className="absolute left-1/2 -top-6 flex w-full max-w-[460px] -translate-x-1/2 justify-center lg:-top-12">
              <MorphShape />
            </div>
            {block.body && (
              <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[460px] absolute left-0 right-0 bottom-0 pb-0 lg:pb-7">
                {block.body}
              </p>
            )}
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}