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
        <div className="mb-14">
          {block.eyebrow && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/50 mb-6">
              {block.eyebrow}
            </div>
          )}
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
                }`}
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
        {(block.ctaText || block.button?.buttonText) && (
          <div className="mt-[clamp(48px,7vh,72px)] border-t border-white/[0.15] pt-[clamp(48px,7vh,72px)]">
            <div className="flex flex-col items-center text-center">
              {block.ctaText && (
                <h3 className="max-w-[640px] font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                  {block.ctaText}
                </h3>
              )}
              {block.button?.buttonText && (
                <div className="mt-9 flex flex-col items-center gap-3">
                  <ResolvedLink
                    link={block.button.link}
                    className="group inline-flex items-center gap-3.5 rounded-full border-[1.5px] border-white bg-black px-[38px] py-[22px] text-[17px] font-medium text-white tracking-[-0.01em] transition-colors hover:bg-white hover:text-black"
                  >
                    {block.button.buttonText}
                    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </ResolvedLink>
                  {block.buttonNote && (
                    <span className="text-[13px] tracking-[-0.005em] text-white/50">
                      {block.buttonNote}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
