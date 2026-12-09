import {AboutHeroBlock} from 'company-website'
import aboutHero from './fixtures/aboutHero.json'

export const Default = () => <AboutHeroBlock block={{...aboutHero, enableAnimation: false} as any} />

export const WithEyebrowAndBody = () => (
  <AboutHeroBlock
    block={{
      ...aboutHero,
      enableAnimation: false,
      eyebrow: '─── About us ───',
      body: 'A small studio in Punavuori building custom websites where aesthetics meet functionality.',
    } as any}
  />
)

export const WithFloatingShapes = () => <AboutHeroBlock block={{...aboutHero, enableAnimation: true} as any} />
