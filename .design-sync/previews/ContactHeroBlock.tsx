import {ContactHeroBlock} from 'company-website'
import contactHero from './fixtures/contactHero.json'

export const Default = () => <ContactHeroBlock block={contactHero as any} />

export const WithEyebrowAndShapes = () => (
  <ContactHeroBlock
    block={{...contactHero, eyebrow: '─── Contact ───', enableAnimation: true} as any}
  />
)
