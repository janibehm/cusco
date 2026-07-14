import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons'
import {createBlockPreviewTitleField, resolveBlockPreviewTitle} from './blockPreview'

export const contactSection = defineType({
  name: 'contactSection',
  title: 'Contact Section',
  type: 'object',
  icon: EnvelopeIcon,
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
      rows: 3,
    }),
    defineField({
      name: 'person',
      title: 'Contact person',
      type: 'object',
      description: 'Näytetään vasemman palstan alaosassa (kuva + nimi + rooli + teksti).',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'name', type: 'string', title: 'Name'}),
        defineField({name: 'role', type: 'string', title: 'Role'}),
        defineField({name: 'bio', type: 'text', title: 'Text', rows: 3}),
        defineField({
          name: 'image',
          type: 'image',
          title: 'Photo',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
        }),
      ],
    }),
    defineField({
      name: 'contactItems',
      title: 'Contact Info',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', title: 'Label'}),
            defineField({name: 'value', type: 'text', title: 'Value', rows: 2}),
            defineField({name: 'highlighted', type: 'boolean', title: 'Highlighted', initialValue: false}),
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        },
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', title: 'Label'}),
            defineField({name: 'url', type: 'url', title: 'URL'}),
          ],
          preview: {
            select: {title: 'label'},
          },
        },
      ],
    }),
    defineField({
      name: 'availabilityTitle',
      title: 'Availability Title',
      type: 'string',
    }),
    defineField({
      name: 'availabilityDescription',
      title: 'Availability Description',
      type: 'string',
    }),
    defineField({
      name: 'availabilityDetail',
      title: 'Availability Detail',
      type: 'string',
    }),
    defineField({
      name: 'serviceOptions',
      title: 'Service Options',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Selectable service tags for the contact form',
    }),
    defineField({
      name: 'budgetOptions',
      title: 'Budget Options',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Selectable budget ranges for the contact form',
    }),
  ],
  preview: {
    select: {previewTitle: 'previewTitle', title: 'heading'},
    prepare({previewTitle, title}) {
      return {title: resolveBlockPreviewTitle(previewTitle, title, 'Contact Section')}
    },
  },
})
