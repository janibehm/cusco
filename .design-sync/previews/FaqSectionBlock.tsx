import {FaqSectionBlock} from 'company-website'
import faqSection from './fixtures/faqSection.json'

// The first item starts open; clicking a row toggles it.
export const Default = () => <FaqSectionBlock block={faqSection as any} />

export const ShortList = () => (
  <FaqSectionBlock block={{...faqSection, items: faqSection.items.slice(0, 3)} as any} />
)
