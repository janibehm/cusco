import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type FeatureColumnsProps = {
  block: ExtractPageBuilderType<'featureColumns'>
}

export default function FeatureColumnsBlock({block}: FeatureColumnsProps) {
  return (
    <section className="bg-black text-white py-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-[60px] mb-14">
          {block.eyebrow && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/50">
              {block.eyebrow}
            </div>
          )}
          <div>
            {block.heading && (
              <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                {block.heading}
                {block.headingAccent && (
                  <>
                    <br />
                    <span className="text-klein">{block.headingAccent}</span>
                  </>
                )}
              </h2>
            )}
          </div>
        </div>
        {block.body && (
          <p className="text-[18px] leading-[1.55] text-white/70 max-w-[720px] mb-16">
            {block.body}
          </p>
        )}
        {block.features && block.features.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/[0.12]">
            {block.features.map((feature, i) => (
              <div
                key={feature._key}
                className={`p-8 md:px-8 md:py-10 ${
                  i < (block.features?.length ?? 0) - 1
                    ? 'border-b md:border-b-0 md:border-r border-white/[0.12]'
                    : ''
                } border-b border-white/[0.12]`}
              >
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/40 mb-4">
                  0{i + 1} / INCLUDED
                </div>
                <div className="text-[22px] font-medium mb-3.5 tracking-[-0.02em]">
                  {feature.title}
                </div>
                <div className="text-sm leading-[1.55] text-white/65">{feature.description}</div>
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-between items-center mt-12">
          {block.price && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/50">
              {block.price}
            </div>
          )}
          {block.button?.buttonText && (
            <ResolvedLink
              link={block.button.link}
              className="inline-flex items-center gap-3.5 px-[38px] py-[22px] border-[1.5px] border-white rounded-full font-medium text-[17px] tracking-[-0.01em] text-white transition-colors hover:bg-klein hover:border-klein"
            >
              {block.button.buttonText}
              <span>→</span>
            </ResolvedLink>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
