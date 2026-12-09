import {FeatureColumnsBlock} from 'company-website'
import featureColumns from './fixtures/featureColumns.json'

export const Default = () => <FeatureColumnsBlock block={featureColumns as any} />

export const WithoutClosingCta = () => (
  <FeatureColumnsBlock
    block={{...featureColumns, ctaText: undefined, button: null, buttonNote: undefined} as any}
  />
)
