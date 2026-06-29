import {ImageIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const projectsShowcase = defineType({
  name: 'projectsShowcase',
  title: 'Projects Showcase',
  type: 'object',
  icon: ImageIcon,
  fields: [
    createBlockPreviewTitleField(),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'headingEmphasis',
      title: 'Heading Emphasis',
      type: 'string',
      description: 'Italic/light part of the heading',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'video',
      title: 'Background Video',
      type: 'file',
      description: 'Optional full-background video for the hero',
      options: {accept: 'video/*'},
    }),
    defineField({
      name: 'button',
      title: 'Primary Button',
      type: 'button',
    }),
    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      description: 'Heading for the bottom call-to-action. Defaults to "Aloita oma projekti."',
    }),
    defineField({
      name: 'ctaButton',
      title: 'CTA Button',
      type: 'button',
      description: 'Button for the bottom call-to-action.',
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'project'}],
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Projects Showcase')}
    },
  },
})