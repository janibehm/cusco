import {HomeHeroBlock} from 'company-website'
import homeHero from './fixtures/homeHero.json'

// Live home page content. The hero's blue dot and the falling sphere/box are part of the block.
export const Default = () => <HomeHeroBlock block={{...homeHero, video: null} as any} />

export const ShortHeading = () => (
  <HomeHeroBlock
    block={{...homeHero, video: null, heading: 'Websites', headingEmphasis: 'that stand out'} as any}
  />
)
