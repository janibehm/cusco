import {CtaBandBlock} from 'company-website'
import ctaBand from './fixtures/ctaBand.json'

export const Default = () => <CtaBandBlock block={ctaBand as any} />

export const ShortHeading = () => (
  <CtaBandBlock
    block={{...ctaBand, eyebrow: undefined, heading: 'Say hello', headingEmphasis: undefined} as any}
  />
)
