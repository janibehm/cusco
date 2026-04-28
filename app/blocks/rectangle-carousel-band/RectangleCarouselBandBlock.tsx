import {BlockContainer} from '@/app/blocks/BlockLayout'
import RectangleCarouselBandScrollCarousel from '@/app/blocks/rectangle-carousel-band/RectangleCarouselBandScrollCarousel'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RectangleCarouselBandProps = {
  block: ExtractPageBuilderType<'rectangleCarouselBand'>
}

export default function RectangleCarouselBandBlock({block}: RectangleCarouselBandProps) {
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
      <RectangleCarouselBandScrollCarousel />
    </section>
  )
}