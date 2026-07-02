import {defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons'

import {isUniqueOtherThanLanguage} from '../../lib/isUniqueOtherThanLanguage'

/**
 * Page schema. Define and edit the fields for the 'page' content type.
 * Learn more: https://www.sanity.io/docs/studio/schema-types
 */

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'name',
        maxLength: 96,
        // Scope uniqueness to the language so FI/EN can share a slug.
        isUnique: isUniqueOtherThanLanguage,
      },
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
    }),
    defineField({
      name: 'pageBuilder',
      title: 'Page builder',
      type: 'array',
      of: [
        {type: 'homeHero'},
        {type: 'pageHero'},
        {type: 'contactHero'},
        {type: 'aboutHero'},
        {type: 'serviceHero'},
        {type: 'manifesto'},
        {type: 'projectGrid'},
        {type: 'projectsShowcase'},
        {type: 'servicesOverview'},
        {type: 'ctaBand'},
        {type: 'infoBand'},
        {type: 'rectangleCarouselBand'},
        {type: 'teamGrid'},
        {type: 'featureColumns'},
        {type: 'serviceDetail'},
        {type: 'processGrid'},
        {type: 'techStack'},
        {type: 'principlesList'},
        {type: 'faqSection'},
        {type: 'locationMap'},
        {type: 'contactSection'},
      ],
    }),
  ],
})
