import {PinIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const rectangleCarouselBand = defineType({
  name: 'rectangleCarouselBand',
  title: 'Rectangle Carousel Band',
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
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'leftText', subtitle: 'rightText'},
    prepare({previewTitle, title, subtitle}) {
      return {
        title: resolveBlockPreviewTitle(previewTitle, title, 'Rectangle Carousel Band'),
        subtitle,
      }
    },
  },
})