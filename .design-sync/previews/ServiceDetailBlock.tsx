import {ServiceDetailBlock} from 'company-website'
import serviceDetail from './fixtures/serviceDetail.json'

export const Default = () => <ServiceDetailBlock block={serviceDetail as any} />
