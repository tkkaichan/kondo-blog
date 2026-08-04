import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'category',
  title: 'カテゴリ',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: '名前',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'スラッグ',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (value?.current && !/^[a-z0-9-]+$/.test(value.current)) {
            return '英小文字・数字・ハイフンのみ使用できます'
          }
          return true
        }),
    }),
  ],
  preview: {
    select: {title: 'title'},
  },
})
