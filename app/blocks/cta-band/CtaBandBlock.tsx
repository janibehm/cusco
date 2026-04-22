import {BlockContainer} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type CtaBandProps = {
  block: ExtractPageBuilderType<'ctaBand'>
}

export default function CtaBandBlock({block}: CtaBandProps) {
  return (
    <section className="bg-ink text-white py-[120px] md:py-[160px]">
      <BlockContainer className="text-center">
        {block.eyebrow && (
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/50 mb-9">
            {block.eyebrow}
          </div>
        )}
        <div className="text-[clamp(64px,11vw,180px)] leading-[0.92] font-semibold tracking-[-0.05em]">
          {block.heading}
          {block.headingEmphasis && (
            <>
              <br />
              <span className="italic font-normal">{block.headingEmphasis}</span>
            </>
          )}
          <span className="text-klein">.</span>
        </div>
        {block.button?.buttonText && (
          <div className="mt-14">
            <ResolvedLink
              link={block.button.link}
              className="group inline-flex items-center gap-3.5 px-[38px] py-[22px] border-[1.5px] border-white rounded-full font-medium text-[17px] tracking-[-0.01em] text-white transition-colors hover:bg-klein hover:border-klein"
            >
              {block.button.buttonText}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </ResolvedLink>
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
