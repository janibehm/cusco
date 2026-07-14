import {defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const teamGrid = defineType({
  name: 'teamGrid',
  title: 'Team Grid',
  type: 'object',
  icon: UsersIcon,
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
      description: 'Iso lausunto, näytetään vasemmalla palstalla.',
    }),
    defineField({
      name: 'image',
      title: 'Wide image',
      type: 'image',
      description: 'Leveä kuva (esim. tiimi/toimisto), näytetään otsikon alla.',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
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
            defineField({name: 'role', type: 'string', title: 'Role / profession'}),
            defineField({name: 'since', type: 'string', title: 'Since'}),
            defineField({
              name: 'bio',
              type: 'text',
              title: 'Info text',
              rows: 3,
              description: 'Nimen ja ammatin alla näytettävä lisäteksti.',
            }),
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
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      description: 'Näytetään oikealla henkilöiden alla.',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 2,
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Team Grid')}
    },
  },
})
