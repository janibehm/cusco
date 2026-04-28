import {BlockContainer} from '@/app/blocks/BlockLayout'
import LocationMapVisual from '@/app/blocks/location-map/LocationMapVisual'
import {ExtractPageBuilderType} from '@/sanity/lib/types'
import {urlForImage} from '@/sanity/lib/utils'

type LocationMapProps = {
  block: ExtractPageBuilderType<'locationMap'>
}

export default function LocationMapBlock({block}: LocationMapProps) {
  const mapImageUrl = block.mapImage?.asset
    ? urlForImage(block.mapImage as Parameters<typeof urlForImage>[0])?.url()
    : null
  const mapAlt = (block.mapImage as {alt?: string} | undefined)?.alt || 'Kartta'

  return (
    <section className="bg-klein text-white py-[100px] selection:bg-white selection:text-klein">
      <BlockContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[60px] items-center">
          <div>
            {block.eyebrow && (
              <div className="font-mono text-[11.5px] uppercase tracking-[0.04em] text-white/60 mb-[18px]">
                {block.eyebrow}
              </div>
            )}
            {block.heading && (
              <h2 className="font-semibold text-[clamp(40px,5.5vw,88px)] leading-[0.96] tracking-[-0.035em]">
                {block.heading}
              </h2>
            )}
            {block.address && (
              <div className="mt-7 text-base leading-[1.6] text-white/85 whitespace-pre-line">
                {block.address}
              </div>
            )}
            {block.details && (
              <div className="mt-2 text-base leading-[1.6] text-white/85 whitespace-pre-line">
                {block.details}
              </div>
            )}
          </div>
          <LocationMapVisual mapImageUrl={mapImageUrl} mapAlt={mapAlt} coordinates={block.coordinates} />
        </div>
      </BlockContainer>
    </section>
  )
}
