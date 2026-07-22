import {BlockElementIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const serviceHero = defineType({
  name: 'serviceHero',
  title: 'Service Hero',
  type: 'object',
  icon: BlockElementIcon,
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
      name: 'poster',
      title: 'Video Poster',
      type: 'image',
      description:
        'Still image shown instantly while the video loads (recommended — use a frame from the video).',
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Service Hero')}
    },
  },
})