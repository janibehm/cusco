import {ProcessGridBlock} from 'company-website'
import processGrid from './fixtures/processGrid.json'

export const Default = () => <ProcessGridBlock block={processGrid as any} />
