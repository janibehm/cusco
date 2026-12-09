import {ServiceHeroBlock} from 'company-website'
import serviceHero from './fixtures/serviceHero.json'

// A trailing period in the heading gets the Klein-blue dot automatically.
export const Default = () => <ServiceHeroBlock block={{...serviceHero, video: null} as any} />

export const WithEyebrowAndBody = () => (
  <ServiceHeroBlock
    block={{
      ...serviceHero,
      video: null,
      eyebrow: '─── Services ───',
      body: 'Design, development and everything around them — one team from the first sketch to launch and beyond.',
    } as any}
  />
)

export const WithBackgroundVideo = () => <ServiceHeroBlock block={serviceHero as any} />
