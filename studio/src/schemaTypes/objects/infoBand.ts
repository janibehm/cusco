import {defineField, defineType} from 'sanity'
import {PinIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const infoBand = defineType({
  name: 'infoBand',
  title: 'Info Band',
  type: 'object',
  icon: PinIcon,
  fields: [
    createBlockPreviewTitleField(),
    defineField({
      name: 'leftText',
      title: 'Left Text',
      type: 'string',
    }),
    defineField({
      name: 'rightText',
      title: 'Right Text',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'leftText', subtitle: 'rightText'},
    prepare({previewTitle, title, subtitle}) {
      return {
        title: resolveBlockPreviewTitle(previewTitle, title, 'Info Band'),
        subtitle,
      }
    },
  },
})
