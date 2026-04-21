import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons'

export const processGrid = defineType({
  name: 'processGrid',
  title: 'Process Grid',
  type: 'object',
  icon: CalendarIcon,
  fields: [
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
      name: 'headingEmphasis',
      title: 'Heading Emphasis',
      type: 'string',
      description: 'Italic/light part of the heading',
    }),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'number', type: 'string', title: 'Number'}),
            defineField({name: 'duration', type: 'string', title: 'Duration'}),
            defineField({name: 'title', type: 'string', title: 'Title'}),
            defineField({name: 'description', type: 'text', title: 'Description', rows: 2}),
            defineField({name: 'highlighted', type: 'boolean', title: 'Highlighted', initialValue: false}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'duration'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Process Grid'}
    },
  },
})
