import {defineField, defineType} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const locationMap = defineType({
  name: 'locationMap',
  title: 'Location Map',
  type: 'object',
  icon: EarthGlobeIcon,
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
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'details',
      title: 'Details',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'coordinates',
      title: 'Coordinates',
      type: 'string',
      description: 'e.g. "60.16°N · 24.94°E"',
    }),
    defineField({
      name: 'mapImage',
      title: 'Map Image',
      type: 'image',
      description: 'Upload an SVG (or other image) to display inside the grid',
      options: {accept: 'image/svg+xml,image/*'},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt text',
        }),
      ],
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Location Map')}
    },
  },
})
