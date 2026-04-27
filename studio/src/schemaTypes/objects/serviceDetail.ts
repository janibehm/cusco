import {defineField, defineType} from 'sanity'
import {MenuIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const serviceDetail = defineType({
  name: 'serviceDetail',
  title: 'Service Detail',
  type: 'object',
  icon: MenuIcon,
  fields: [
    createBlockPreviewTitleField(),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'services',
      title: 'Services',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'number', type: 'string', title: 'Number'}),
            defineField({name: 'title', type: 'string', title: 'Title'}),
            defineField({name: 'subtitle', type: 'string', title: 'Subtitle'}),
            defineField({name: 'heading', type: 'string', title: 'Heading'}),
            defineField({name: 'description', type: 'text', title: 'Description', rows: 4}),
            defineField({
              name: 'items',
              type: 'array',
              title: 'Service Items',
              of: [{type: 'string'}],
            }),
          ],
          preview: {
            select: {title: 'title', subtitle: 'subtitle'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'eyebrow'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Service Detail')}
    },
  },
})
