import {defineField, defineType} from 'sanity'
import {BoltIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const featureColumns = defineType({
  name: 'featureColumns',
  title: 'Feature Columns',
  type: 'object',
  icon: BoltIcon,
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
    }),
    defineField({
      name: 'headingAccent',
      title: 'Heading Accent',
      type: 'string',
      description: 'Accented part of the heading (shown in klein blue)',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string', title: 'Title'}),
            defineField({name: 'description', type: 'text', title: 'Description', rows: 3}),
          ],
          preview: {
            select: {title: 'title'},
          },
        },
      ],
    }),
    defineField({
      name: 'price',
      title: 'Price Label',
      type: 'string',
    }),
    defineField({
      name: 'ctaText',
      title: 'CTA sentence',
      type: 'text',
      rows: 2,
      description: 'Lyhyt lause lohkon alaosassa, napin yläpuolella.',
    }),
    defineField({
      name: 'button',
      type: 'button',
    }),
    defineField({
      name: 'buttonNote',
      title: 'Button note',
      type: 'string',
      description: 'Lyhyt saateteksti napin alla (esim. vastausaika).',
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Feature Columns')}
    },
  },
})
