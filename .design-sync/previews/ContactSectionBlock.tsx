import {ContactSectionBlock} from 'company-website'
import contactSection from './fixtures/contactSection.json'

// Contact details plus the project enquiry form (services, budget, message).
export const Default = () => <ContactSectionBlock block={contactSection as any} />
