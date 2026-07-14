import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
import TeamMembers from '@/app/blocks/team-grid/TeamMembers'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type TeamGridProps = {
  block: ExtractPageBuilderType<'teamGrid'>
}

export default function TeamGridBlock({block}: TeamGridProps) {
  return (
    <section className="py-[120px]">
      <BlockContainer>
        {/* Heading — centered */}
        <div className="mb-12 text-center">
          {block.eyebrow && (
            <div className="mb-5 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {block.eyebrow}
            </div>
          )}
          {block.heading && (
            <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
              {block.heading}
              {block.headingEmphasis && (
                <>
                  {' '}
                  <em className="italic font-normal">{block.headingEmphasis}</em>
                </>
              )}
            </h2>
          )}
        </div>

        {/* Wide image */}
        <div className="relative mb-16 aspect-[21/9] w-full overflow-hidden rounded-[20px] bg-[#0d0d0d]">
          {block.image?.asset ? (
            <SanityImage
              id={block.image.asset._ref}
              alt={block.image.alt || block.heading || ''}
              mode="cover"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <>
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 16px)',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[0.12em] text-white/40">
                [ WIDE IMAGE ]
              </div>
            </>
          )}
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — large statement */}
          {block.body && (
            <p className="max-w-[560px] whitespace-pre-line font-medium text-[clamp(26px,3.2vw,40px)] leading-[1.15] tracking-[-0.02em] text-ink">
              {block.body}
            </p>
          )}

          {/* Right — people (small portrait + name + profession) above contact info */}
          {((block.members && block.members.length > 0) ||
            block.email ||
            block.phone ||
            block.address) && (
            <div className="lg:max-w-[420px]">
              {block.members && block.members.length > 0 && (
                <TeamMembers members={block.members} />
              )}
              {(block.email || block.phone || block.address) && (
                <div className="mt-10 space-y-2.5 border-t border-hair pt-8 text-[15px] leading-[1.55] text-muted">
                  {block.address && <p>{block.address}</p>}
                  {block.email && (
                    <p>
                      <a
                        href={`mailto:${block.email}`}
                        className="underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {block.email}
                      </a>
                    </p>
                  )}
                  {block.phone && (
                    <p>
                      <a
                        href={`tel:${block.phone.replace(/\s/g, '')}`}
                        className="underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {block.phone}
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
