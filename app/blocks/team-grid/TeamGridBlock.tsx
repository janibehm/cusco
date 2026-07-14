import {BlockContainer} from '@/app/blocks/BlockLayout'
import TeamMembers from '@/app/blocks/team-grid/TeamMembers'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type TeamGridProps = {
  block: ExtractPageBuilderType<'teamGrid'>
}

export default function TeamGridBlock({block}: TeamGridProps) {
  return (
    <section className="py-[120px]">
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
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-ink">
          {block.members && <TeamMembers members={block.members} />}
          {block.body && (
            <div className="p-8 md:px-8 md:py-10">
              <div className="flex aspect-[4/5] flex-col justify-center">
                <div className="mb-5 font-mono text-[10px] uppercase tracking-[0.12em] text-klein">
                  ⟶ Näin työskentelemme
                </div>
                <p className="text-[clamp(18px,1.5vw,22px)] leading-[1.45] tracking-[-0.01em] text-ink">
                  {block.body}
                </p>
              </div>
            </div>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
