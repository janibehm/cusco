import {BlockContainer} from '@/app/blocks/BlockLayout'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type TechStackProps = {
  block: ExtractPageBuilderType<'techStack'>
}

export default function TechStackBlock({block}: TechStackProps) {
  return (
    <section className="py-[120px]">
      <BlockContainer>
        <div className="mb-14">
          {block.eyebrow && (
            <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted mb-6">
              {block.eyebrow}
            </div>
          )}
          {block.heading && (
            <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em] max-w-[12ch]">
              {block.heading}
            </h2>
          )}
          {block.body && (
            <p className="text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] max-w-[560px] mt-7">
              {block.body}
            </p>
          )}
        </div>
        {block.technologies && block.technologies.length > 0 && (
          <div
            className={`grid grid-cols-2 md:grid-cols-3 ${
              block.technologies.length === 7 ? 'lg:grid-cols-7' : 'lg:grid-cols-6'
            } border-t border-ink border-b border-b-ink`}
          >
            {block.technologies.map((tech, i) => (
              <div
                key={tech._key}
                className={`py-10 px-6 text-center ${
                  i < (block.technologies?.length ?? 0) - 1
                    ? 'border-r border-hair'
                    : ''
                }`}
              >
                <div className="h-[60px] flex items-center justify-center mb-5">
                  {tech.icon?.asset ? (
                    <SanityImage
                      id={tech.icon.asset._ref}
                      alt={tech.name || ''}
                      width={44}
                      height={44}
                      className="w-11 h-11 object-contain"
                    />
                  ) : (
                    <div
                      className={`w-11 h-11 ${
                        tech.highlighted ? 'bg-klein' : 'bg-ink'
                      } ${i % 2 === 0 ? 'rounded-none' : 'rounded-full'}`}
                    />
                  )}
                </div>
                <div className="text-lg font-medium">{tech.name}</div>
                {tech.description && (
                  <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-muted mt-1">
                    {tech.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </BlockContainer>
    </section>
  )
}
