import {defineField, defineType} from 'sanity'
import {ComponentIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const servicesOverview = defineType({
  name: 'servicesOverview',
  title: 'Services Overview',
  type: 'object',
  icon: ComponentIcon,
  fields: [
    createBlockPreviewTitleField(),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'readMoreLabel',
      title: 'Read More Label',
      type: 'string',
      description: 'Link label shown on each service card, e.g. "Lue lisää" / "Read more".',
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
            defineField({name: 'description', type: 'text', title: 'Description', rows: 3}),
            defineField({
              name: 'image',
              type: 'image',
              title: 'Image',
              options: {hotspot: true},
              fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
            }),
            defineField({name: 'link', type: 'link', title: 'Link'}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'number'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Services Overview')}
    },
  },
})
