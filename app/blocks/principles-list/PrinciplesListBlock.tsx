import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type PrinciplesListProps = {
  block: ExtractPageBuilderType<'principlesList'>
}

export default function PrinciplesListBlock({block}: PrinciplesListProps) {
  return (
    <section className="bg-paper py-[120px]">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-[60px] mb-14">
          {block.eyebrow && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {block.eyebrow}
            </div>
          )}
          <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
            {block.heading}
            {block.headingEmphasis && (
              <>
                {' '}
                <em className="italic font-normal">{block.headingEmphasis}</em>
              </>
            )}
          </h2>
        </div>
        {block.principles && block.principles.length > 0 && (
          <div className="border-t border-ink">
            {block.principles.map((principle: typeof block.principles[number]) => (
              <div
                key={principle._key}
                className="grid grid-cols-1 md:grid-cols-[100px_1fr_2fr] gap-4 md:gap-10 py-8 border-b border-hair items-baseline"
              >
                <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-klein">
                  /{principle.number}
                </div>
                <div className="text-[clamp(24px,2.5vw,36px)] leading-[1.1] tracking-[-0.02em] font-medium">
                  {principle.title}
                </div>
                <div className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] text-muted max-w-[640px]">
                  {principle.description}
                </div>
              </div>
            ))}
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
