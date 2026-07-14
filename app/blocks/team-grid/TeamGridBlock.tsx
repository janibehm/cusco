import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
import HelsinkiTime from '@/app/blocks/team-grid/HelsinkiTime'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type TeamGridProps = {
  block: ExtractPageBuilderType<'teamGrid'>
}

export default function TeamGridBlock({block}: TeamGridProps) {
  return (
    <section className="bg-klein py-[120px] text-white selection:bg-white selection:text-klein">
      <BlockContainer>
        {/* Heading — centered */}
        <div className="mb-12 text-center">
          {block.eyebrow && (
            <div className="mb-5 font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60">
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

        {/* Two columns — wide statement + narrow contact info */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          {block.body && (
            <p className="whitespace-pre-line font-medium text-[clamp(26px,3.2vw,42px)] leading-[1.14] tracking-[-0.02em] text-white">
              {block.body}
            </p>
          )}

          <div>
            {(block.email || block.phone || block.address) && (
              <div className="space-y-2.5 text-[15px] leading-[1.55] text-white/70">
                {block.address && <p>{block.address}</p>}
              {block.email && (
                <p>
                  <a
                    href={`mailto:${block.email}`}
                    className="underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {block.email}
                  </a>
                </p>
              )}
              {block.phone && (
                <p>
                  <a
                    href={`tel:${block.phone.replace(/\s/g, '')}`}
                    className="underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {block.phone}
                  </a>
                </p>
              )}
            </div>
          )}
            <div className="mt-4">
              <HelsinkiTime />
            </div>
          </div>
        </div>

        {/* Core team */}
        {block.members && block.members.length > 0 && (
          <div className="mt-[clamp(48px,7vh,80px)] border-t border-white/20 pt-[clamp(40px,6vh,64px)]">
            <div className="mb-10 font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60">
              Ydintiimi
            </div>
            <div className="flex flex-col gap-12 sm:flex-row sm:gap-16">
              {block.members.map((member) => (
                <div key={member._key} className="sm:max-w-[320px]">
                  <div className="flex items-center gap-4">
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full bg-white/10">
                      {member.image?.asset ? (
                        <SanityImage
                          id={member.image.asset._ref}
                          alt={member.image.alt || member.name || ''}
                          mode="cover"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0 1px, transparent 1px 10px)',
                          }}
                        />
                      )}
                    </div>
                    <div>
                      <div className="text-[18px] font-medium tracking-[-0.02em] text-white">
                        {member.name}
                      </div>
                      {member.role && (
                        <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-white/60">
                          {member.role}
                        </div>
                      )}
                    </div>
                  </div>
                  {member.bio && (
                    <p className="mt-4 max-w-[340px] text-[15px] leading-[1.55] text-white/70">
                      {member.bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
