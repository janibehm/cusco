import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type PageHeroProps = {
  block: ExtractPageBuilderType<'pageHero'>
}

export default function PageHeroBlock({block}: PageHeroProps) {
  return (
    <section className="pt-24 md:pt-[140px] pb-10 md:pb-[60px]">
      <BlockContainer>
        {block.eyebrow && (
          <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-7">
            {block.eyebrow}
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-[60px] items-end">
          <h1 className="font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]">
            {block.heading}
            {block.headingEmphasis && (
              <>
                <br />
                <em className="italic font-normal">{block.headingEmphasis}</em>
              </>
            )}
          </h1>
          {block.body && (
            <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[460px] pb-0 lg:pb-7">
              {block.body}
            </p>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
