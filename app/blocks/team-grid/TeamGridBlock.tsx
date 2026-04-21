import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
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
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-ink border-b border-b-ink">
          {block.members?.map((member, i) => (
            <div
              key={member._key}
              className={`p-8 md:px-8 md:py-10 ${
                i < (block.members?.length ?? 0) - 1 ? 'border-b md:border-b-0 md:border-r border-hair' : ''
              }`}
            >
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden mb-6 ${
                  member.featured ? 'bg-klein' : 'bg-[#0d0d0d]'
                }`}
              >
                {member.image?.asset ? (
                  <SanityImage
                    id={member.image.asset._ref}
                    alt={member.image.alt || member.name || ''}
                    mode="cover"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 16px)',
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white/50 font-mono text-[11px] tracking-[0.12em]">
                      [ PORTRAIT ]
                    </div>
                  </>
                )}
                <div className="absolute top-3.5 left-3.5 text-white/85 font-mono text-[10px] tracking-[0.12em]">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
              <div className="text-[22px] font-medium tracking-[-0.02em] mb-1.5">{member.name}</div>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-2.5">
                {member.role}
              </div>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                {member.since}
              </div>
            </div>
          ))}
        </div>
      </BlockContainer>
    </section>
  )
}
