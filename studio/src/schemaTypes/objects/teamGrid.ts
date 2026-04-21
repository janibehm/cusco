import {defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons'

export const teamGrid = defineType({
  name: 'teamGrid',
  title: 'Team Grid',
  type: 'object',
  icon: UsersIcon,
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
      name: 'members',
      title: 'Team Members',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'name', type: 'string', title: 'Name'}),
            defineField({name: 'role', type: 'string', title: 'Role'}),
            defineField({name: 'since', type: 'string', title: 'Since'}),
            defineField({name: 'featured', type: 'boolean', title: 'Featured', initialValue: false}),
            defineField({
              name: 'image',
              type: 'image',
              title: 'Portrait',
              options: {hotspot: true},
              fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
            }),
          ],
          preview: {
            select: {title: 'name', subtitle: 'role', media: 'image'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Team Grid'}
    },
  },
})
