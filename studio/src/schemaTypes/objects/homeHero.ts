import {defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const homeHero = defineType({
  name: 'homeHero',
  title: 'Home Hero',
  type: 'object',
  icon: StarIcon,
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
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'button',
    }),
    defineField({
      name: 'secondaryButton',
      title: 'Secondary Button',
      type: 'button',
    }),
    defineField({
      name: 'video',
      title: 'Video (high-res)',
      type: 'file',
      description: 'Full-quality video shown in the hero once it has buffered',
      options: {
        accept: 'video/*',
      },
    }),
    defineField({
      name: 'videoLow',
      title: 'Video (low-res)',
      type: 'file',
      description:
        'Small, low-resolution version that plays instantly while the high-res video loads in the background.',
      options: {
        accept: 'video/*',
      },
    }),
    defineField({
      name: 'poster',
      title: 'Video Poster',
      type: 'image',
      description:
        'Still image shown instantly while the video loads (recommended — use a frame from the video).',
    }),
    defineField({
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'code', type: 'string', title: 'Code'}),
            defineField({name: 'label', type: 'string', title: 'Label'}),
            defineField({name: 'value', type: 'string', title: 'Value'}),
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Home Hero')}
    },
  },
})
