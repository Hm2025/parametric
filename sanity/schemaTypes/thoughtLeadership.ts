import { defineField, defineType } from 'sanity'

export const thoughtLeadership = defineType({
  name: 'thoughtLeadership',
  title: 'Thought Leadership',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'source',
      title: 'Publication or source',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'externalUrl',
      title: 'Article or publication URL',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publish date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'source',
      media: 'coverImage',
    },
  },
})
