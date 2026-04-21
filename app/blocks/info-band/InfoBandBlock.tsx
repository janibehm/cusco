import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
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
      {block.image?.asset ? (
        <div className="relative w-full h-[320px]">
          <SanityImage
            id={block.image.asset._ref}
            alt={block.image.alt || ''}
            mode="cover"
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div
          className="h-[320px] w-full bg-paper border-t border-hair flex items-center justify-center text-muted font-mono text-[11px] tracking-[0.12em] uppercase"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 14px)',
          }}
        >
          [ IMAGE ]
        </div>
      )}
    </section>
  )
}
