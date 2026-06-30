import React from 'react'

import {dataAttr} from '@/sanity/lib/utils'
import {PageBuilderSection} from '@/sanity/lib/types'

import HomeHeroBlock from '@/app/blocks/home-hero/HomeHeroBlock'
import PageHeroBlock from '@/app/blocks/page-hero/PageHeroBlock'
import ContactHeroBlock from '@/app/blocks/contact-hero/ContactHeroBlock'
import AboutHeroBlock from '@/app/blocks/about-hero/AboutHeroBlock'
import ServiceHeroBlock from '@/app/blocks/service-hero/ServiceHeroBlock'
import ManifestoBlock from '@/app/blocks/manifesto/ManifestoBlock'
import ProjectGridBlock from '@/app/blocks/project-grid/ProjectGridBlock'
import ProjectsShowcaseBlock from '@/app/blocks/projects-showcase/ProjectsShowcaseBlock'
import ServicesOverviewBlock from '@/app/blocks/services-overview/ServicesOverviewBlock'
import CtaBandBlock from '@/app/blocks/cta-band/CtaBandBlock'
import InfoBandBlock from '@/app/blocks/info-band/InfoBandBlock'
import RectangleCarouselBandBlock from '@/app/blocks/rectangle-carousel-band/RectangleCarouselBandBlock'
import TeamGridBlock from '@/app/blocks/team-grid/TeamGridBlock'
import FeatureColumnsBlock from '@/app/blocks/feature-columns/FeatureColumnsBlock'
import ServiceDetailBlock from '@/app/blocks/service-detail/ServiceDetailBlock'
import ProcessGridBlock from '@/app/blocks/process-grid/ProcessGridBlock'
import TechStackBlock from '@/app/blocks/tech-stack/TechStackBlock'
import PrinciplesListBlock from '@/app/blocks/principles-list/PrinciplesListBlock'
import FaqSectionBlock from '@/app/blocks/faq-section/FaqSectionBlock'
import LocationMapBlock from '@/app/blocks/location-map/LocationMapBlock'
import ContactSectionBlock from '@/app/blocks/contact-section/ContactSectionBlock'

type BlockProps = {
  index: number
  block: PageBuilderSection
  pageId: string
  pageType: string
}

type BlocksType = {
  [key: string]: React.FC<BlockProps>
}

const Blocks = {
  homeHero: HomeHeroBlock,
  pageHero: PageHeroBlock,
  contactHero: ContactHeroBlock,
  aboutHero: AboutHeroBlock,
  serviceHero: ServiceHeroBlock,
  manifesto: ManifestoBlock,
  projectGrid: ProjectGridBlock,
  projectsShowcase: ProjectsShowcaseBlock,
  servicesOverview: ServicesOverviewBlock,
  ctaBand: CtaBandBlock,
  infoBand: InfoBandBlock,
  rectangleCarouselBand: RectangleCarouselBandBlock,
  teamGrid: TeamGridBlock,
  featureColumns: FeatureColumnsBlock,
  serviceDetail: ServiceDetailBlock,
  processGrid: ProcessGridBlock,
  techStack: TechStackBlock,
  principlesList: PrinciplesListBlock,
  faqSection: FaqSectionBlock,
  locationMap: LocationMapBlock,
  contactSection: ContactSectionBlock,
} as BlocksType

/**
 * Used by the <PageBuilder>, this component renders a the component that matches the block type.
 */
export default function BlockRenderer({block, index, pageId, pageType}: BlockProps) {
  // Block does exist
  if (typeof Blocks[block._type] !== 'undefined') {
    return (
      <div
        key={block._key}
        data-sanity={dataAttr({
          id: pageId,
          type: pageType,
          path: `pageBuilder[_key=="${block._key}"]`,
        }).toString()}
      >
        {React.createElement(Blocks[block._type], {
          key: block._key,
          block: block,
          index: index,
          pageId: pageId,
          pageType: pageType,
        })}
      </div>
    )
  }
  // Block doesn't exist yet
  return React.createElement(
    () => (
      <div className="w-full bg-gray-100 text-center text-gray-500 p-20 rounded">
        A &ldquo;{block._type}&rdquo; block hasn&apos;t been created
      </div>
    ),
    {key: block._key},
  )
}
