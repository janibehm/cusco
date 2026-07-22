import BackgroundVideo from '@/app/components/BackgroundVideo'
import {BlockContainer} from '@/app/blocks/BlockLayout'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ServiceHeroProps = {
  block: ExtractPageBuilderType<'serviceHero'>
}

const headingClass =
  'font-semibold text-[clamp(56px,9vw,148px)] leading-[0.92] tracking-[-0.045em]'

function withBlueDot(text: string) {
  if (!text.endsWith('.')) return text
  return (
    <>
      {text.slice(0, -1)}
      <span className="text-klein">.</span>
    </>
  )
}

export default function ServiceHeroBlock({block}: ServiceHeroProps) {
  const headingContent = block.headingEmphasis ? (
    <>
      {block.heading}
      <br />
      <em className="font-normal italic">{withBlueDot(block.headingEmphasis)}</em>
    </>
  ) : (
    withBlueDot(block.heading)
  )

  const hasVideo = Boolean(block.video?.asset?.url)
  const posterUrl = block.posterUrl
    ? `${block.posterUrl}?w=1920&q=65&auto=format&fit=max`
    : undefined

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-[140px] pb-16 md:pb-[110px]">
      {hasVideo && (
        <>
          <BackgroundVideo
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            src={block.video!.asset!.url}
            poster={posterUrl}
          />
          <div className="absolute inset-0 -z-10 bg-white/55" />
        </>
      )}
      <BlockContainer className="flex flex-1 flex-col justify-center">
        <div className="relative text-center">
          {/* Eyebrow */}
          {block.eyebrow && (
            <div className="mb-9">
              <span className="shrink-0 font-mono text-[11.5px] uppercase tracking-[0.04em] text-muted">
                {block.eyebrow}
              </span>
            </div>
          )}

          {/* Spotlight heading + spinning 3D cube.
              Mobile: cube sits above the text in flow. lg: absolute lower-right.
              Cube hidden for now. */}
          {/* <div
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
          </div> */}

          <h1 className={`${headingClass} text-ink`}>{headingContent}</h1>

          {block.body && (
            <p className="mx-auto mt-10 max-w-[520px] text-[clamp(17px,1.25vw,19px)] leading-[1.5] tracking-[-0.005em] text-muted">
              {block.body}
            </p>
          )}
        </div>
      </BlockContainer>
    </section>
  )
}
