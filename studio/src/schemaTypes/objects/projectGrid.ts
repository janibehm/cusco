import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const projectGrid = defineType({
  name: 'projectGrid',
  title: 'Project Grid',
  type: 'object',
  icon: ImageIcon,
  fields: [
    createBlockPreviewTitleField(),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'yearRange',
      title: 'Year Range',
      type: 'string',
      description: 'e.g. "2024 — 2026"',
    }),
    defineField({
      name: 'allProjectsLabel',
      title: 'All Projects Label',
      type: 'string',
    }),
    defineField({
      name: 'allProjectsLink',
      title: 'All Projects Link',
      type: 'link',
    }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'number', type: 'string', title: 'Number'}),
            defineField({name: 'name', type: 'string', title: 'Name'}),
            defineField({name: 'category', type: 'string', title: 'Category'}),
            defineField({name: 'year', type: 'string', title: 'Year'}),
            defineField({name: 'tag', type: 'string', title: 'Tag'}),
            defineField({name: 'featured', type: 'boolean', title: 'Featured', initialValue: false}),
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
            select: {title: 'name', subtitle: 'category', media: 'image'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Project Grid')}
    },
  },
})
