import {defineArrayMember, defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons'

import {isUniqueOtherThanLanguage} from '../../lib/isUniqueOtherThanLanguage'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
        // Scope uniqueness to the language so FI/EN can share a slug.
        isUnique: isUniqueOtherThanLanguage,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'number',
      title: 'Index Number',
      type: 'string',
      description: 'Shown in the projects index strip, for example "01".',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Summary',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'websiteUrl',
      title: 'Website URL',
      type: 'url',
    }),
    defineField({
      name: 'websiteLinkText',
      title: 'Website link text',
      type: 'string',
      description:
        'Label for the "visit site" link under the case-study embed. Leave empty to use the default translation.',
    }),
    defineField({
      name: 'previewVideo',
      title: 'Preview Video (upload)',
      type: 'file',
      options: {accept: 'video/*'},
      description:
        'Upload an MP4/WebM. Shown as a looping video in the home + projects-page previews (case study pages keep the live iframe). Takes precedence over the URL below.',
    }),
    defineField({
      name: 'previewVideoUrl',
      title: 'Preview Video URL',
      type: 'url',
      description: 'Alternative to uploading: paste an MP4/WebM URL. Used only if no video is uploaded above.',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'kleinAccent',
      title: 'Use Klein blue accent',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string'})],
    }),
    defineField({
      name: 'brief',
      title: 'Brief',
      type: 'blockContent',
    }),
    defineField({
      name: 'process',
      title: 'Process',
      type: 'blockContent',
    }),
    defineField({
      name: 'design',
      title: 'Design',
      type: 'blockContent',
    }),
    defineField({
      name: 'technology',
      title: 'Technology',
      type: 'blockContent',
    }),
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'salesHeading',
      title: 'Sales heading',
      type: 'string',
      description:
        'Otsikko "Miten tämä kasvattaa myyntiä" -osiossa. Jätä tyhjäksi käyttääksesi oletustekstiä.',
    }),
    defineField({
      name: 'result',
      title: 'Result',
      type: 'blockContent',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'coverImage',
      year: 'year',
    },
    prepare({title, subtitle, media, year}) {
      return {
        title,
        subtitle: [subtitle, year].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})