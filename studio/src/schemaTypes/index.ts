import {page} from './documents/page'
import {project} from './documents/project'
import {post} from './documents/post'
import {person} from './documents/person'
import {settings} from './singletons/settings'
import {link} from './objects/link'
import {blockContent} from './objects/blockContent'
import {blockContentTextOnly} from './objects/blockContentTextOnly'
import button from './objects/button'
import {hero} from './objects/hero'
import {callToAction} from './objects/callToAction'
import {homeHero} from './objects/homeHero'
import {pageHero} from './objects/pageHero'
import {contactHero} from './objects/contactHero'
import {aboutHero} from './objects/aboutHero'
import {serviceHero} from './objects/serviceHero'
import {manifesto} from './objects/manifesto'
import {projectGrid} from './objects/projectGrid'
import {projectsShowcase} from './objects/projectsShowcase'
import {servicesOverview} from './objects/servicesOverview'
import {ctaBand} from './objects/ctaBand'
import {infoBand} from './objects/infoBand'
import {rectangleCarouselBand} from './objects/rectangleCarouselBand'
import {teamGrid} from './objects/teamGrid'
import {featureColumns} from './objects/featureColumns'
import {serviceDetail} from './objects/serviceDetail'
import {processGrid} from './objects/processGrid'
import {techStack} from './objects/techStack'
import {principlesList} from './objects/principlesList'
import {faqSection} from './objects/faqSection'
import {locationMap} from './objects/locationMap'
import {contactSection} from './objects/contactSection'

// Export an array of all the schema types
// https://www.sanity.io/docs/studio/schema-types

export const schemaTypes = [
  // Singletons
  settings,
  // Documents
  page,
  project,
  post,
  person,
  // Objects
  button,
  blockContent,
  blockContentTextOnly,
  link,
  hero,
  callToAction,
  homeHero,
  pageHero,
  contactHero,
  aboutHero,
  serviceHero,
  manifesto,
  projectGrid,
  projectsShowcase,
  servicesOverview,
  ctaBand,
  infoBand,
  rectangleCarouselBand,
  teamGrid,
  featureColumns,
  serviceDetail,
  processGrid,
  techStack,
  principlesList,
  faqSection,
  locationMap,
  contactSection,
]
