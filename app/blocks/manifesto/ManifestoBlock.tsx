import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'
import {AnimatedQuote} from './AnimatedQuote'

type ManifestoProps = {
  block: ExtractPageBuilderType<'manifesto'>
}

export default function ManifestoBlock({block}: ManifestoProps) {
  return (
    <section className="bg-klein text-white pt-[100px] pb-[120px] md:pt-[140px] md:pb-[160px] selection:bg-white selection:text-klein">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-[60px]">
          <div>
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60 mb-6">
                {block.eyebrow}
              </div>
            )}
            {block.note && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60 max-w-[240px] leading-[1.6] whitespace-pre-line">
                {block.note}
              </div>
            )}
          </div>
          <div>
            {block.quote && (
              <AnimatedQuote
                text={block.quote}
                className="text-[clamp(34px,3.9vw,64px)] leading-[1.06] font-normal tracking-[-0.025em] max-w-[980px]"
              />
            )}
            {block.values && block.values.length > 0 && (
              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/[0.18]">
                {block.values.map((value) => (
                  <div key={value._key}>
                    <div className="text-[22px] font-medium mb-2.5 tracking-[-0.02em]">
                      {value.title}
                    </div>
                    <div className="text-sm leading-[1.55] text-white/[0.78]">
                      {value.description}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </BlockContainer>
    </section>
  )
}
