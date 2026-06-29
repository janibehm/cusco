import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServiceHeroProps = {
  block: ExtractPageBuilderType<'serviceHero'>
}

const headingClass =
  'font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]'

export default function ServiceHeroBlock({block}: ServiceHeroProps) {
  const headingContent = (
    <>
      {block.heading}
      {block.headingEmphasis && (
        <>
          <br />
          <em className="font-normal italic">{block.headingEmphasis}</em>
        </>
      )}
    </>
  )

  const hasVideo = Boolean(block.video?.asset?.url)

  return (
    <section className="relative overflow-hidden pt-24 md:pt-[140px] pb-16 md:pb-[110px]">
      {hasVideo && (
        <>
          <video
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            src={block.video!.asset!.url}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 -z-10 bg-white/55" />
        </>
      )}
      <BlockContainer>
        {/* Eyebrow + hairline rule */}
        <div className="mb-9 flex items-center gap-5">
          {block.eyebrow && (
            <span className="shrink-0 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
              {block.eyebrow}
            </span>
          )}
          <span className="h-px flex-1 bg-hair" />
        </div>

        {/* Spotlight heading + spinning 3D cube.
            Mobile: cube sits above the text in flow. lg: absolute lower-right. */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="cube-scene mb-10 flex justify-center lg:absolute lg:right-[24%] lg:top-[88%] lg:mb-0 lg:block lg:-translate-y-1/2"
          >
            <div className="cube">
              <div className="cube__face cube__face--front" />
              <div className="cube__face cube__face--back" />
              <div className="cube__face cube__face--right" />
              <div className="cube__face cube__face--left" />
              <div className="cube__face cube__face--top" />
              <div className="cube__face cube__face--bottom" />
            </div>
          </div>

          <div className="relative lg:max-w-[74%]">
            <h1 className={headingClass} style={{color: '#D6D6D6'}}>
              {headingContent}
            </h1>
            <h1
              aria-hidden="true"
              className={`${headingClass} spotlight-text pointer-events-none absolute inset-0 text-ink`}
            >
              {headingContent}
            </h1>
          </div>
        </div>

        {block.body && (
          <p className="mt-10 max-w-[520px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] text-muted">
            {block.body}
          </p>
        )}
      </BlockContainer>
    </section>
  )
}
