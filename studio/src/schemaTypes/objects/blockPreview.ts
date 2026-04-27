import {defineField} from 'sanity'

export function createBlockPreviewTitleField(options?: {group?: string}) {
  return defineField({
    name: 'previewTitle',
    title: 'Preview name',
    type: 'string',
    description: 'Only used in Studio to label this block in list previews.',
    ...(options?.group ? {group: options.group} : {}),
  })
}

export function resolveBlockPreviewTitle(
  previewTitle: string | undefined,
  title: string | undefined,
  fallback: string,
) {
  return previewTitle || title || fallback
}