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
      name: 'ctaTitle',
      title: 'CTA Card Title',
      type: 'string',
      description:
        'Shown in a highlighted card that fills the empty grid cell when there is an odd number of projects. Leave empty to hide the card.',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'CTA Card Link Label',
      type: 'string',
      description: 'e.g. "Start a project". Falls back to a sensible default if empty.',
    }),
    defineField({
      name: 'ctaLink',
      title: 'CTA Card Link',
      type: 'link',
      description: 'Where the CTA card leads. Defaults to the contact page if empty.',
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
            defineField({
              name: 'tagline',
              type: 'text',
              rows: 2,
              title: 'Tagline',
              description: 'Short one-line summary shown next to the project name.',
            }),
            defineField({name: 'category', type: 'string', title: 'Category'}),
            defineField({name: 'year', type: 'string', title: 'Year'}),
            defineField({name: 'tag', type: 'string', title: 'Tag'}),
            defineField({
              name: 'url',
              type: 'url',
              title: 'Live site URL',
              description: 'When set, the preview embeds a live iframe of this site.',
            }),
            defineField({
              name: 'previewVideo',
              type: 'file',
              title: 'Preview Video (upload)',
              options: {accept: 'video/*'},
              description:
                'Upload an MP4/WebM to show a looping video preview instead of the live iframe. Takes precedence over the URL below.',
            }),
            defineField({
              name: 'previewVideoUrl',
              type: 'url',
              title: 'Preview Video URL',
              description: 'Alternative to uploading: paste an MP4/WebM URL. Used only if no video is uploaded above.',
            }),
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
