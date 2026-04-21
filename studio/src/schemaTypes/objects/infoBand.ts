import {defineField, defineType} from 'sanity'
import {PinIcon} from '@sanity/icons'

export const infoBand = defineType({
  name: 'infoBand',
  title: 'Info Band',
  type: 'object',
  icon: PinIcon,
  fields: [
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
    select: {title: 'leftText', subtitle: 'rightText'},
    prepare({title, subtitle}) {
      return {title: title || 'Info Band', subtitle}
    },
  },
})
