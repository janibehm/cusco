import {defineField, defineType} from 'sanity'
import {StackCompactIcon} from '@sanity/icons'

export const techStack = defineType({
  name: 'techStack',
  title: 'Tech Stack',
  type: 'object',
  icon: StackCompactIcon,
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
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'name', type: 'string', title: 'Name'}),
            defineField({name: 'description', type: 'string', title: 'Description'}),
            defineField({name: 'highlighted', type: 'boolean', title: 'Highlighted', initialValue: false}),
            defineField({
              name: 'icon',
              type: 'image',
              title: 'Icon',
              options: {hotspot: true},
            }),
          ],
          preview: {
            select: {title: 'name', subtitle: 'description', media: 'icon'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Tech Stack'}
    },
  },
})
