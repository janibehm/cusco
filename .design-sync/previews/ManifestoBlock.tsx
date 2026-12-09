import {ManifestoBlock} from 'company-website'
import manifesto from './fixtures/manifesto.json'

export const Default = () => <ManifestoBlock block={manifesto as any} />

export const QuoteOnly = () => <ManifestoBlock block={{...manifesto, values: []} as any} />
