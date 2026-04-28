import {BlockContainer} from '@/app/blocks/BlockLayout'
import InfoBandScrollCarousel from '@/app/blocks/info-band/InfoBandScrollCarousel'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type InfoBandProps = {
  block: ExtractPageBuilderType<'infoBand'>
}

export default function InfoBandBlock({block}: InfoBandProps) {
  return (
    <section className="border-t border-ink border-b border-b-ink">
      <BlockContainer className="pt-6 pb-6 flex justify-between">
        {block.leftText && (
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
            {block.leftText}
          </div>
        )}
        {block.rightText && (
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
            {block.rightText}
          </div>
        )}
      </BlockContainer>
      <InfoBandScrollCarousel />
    </section>
  )
}
