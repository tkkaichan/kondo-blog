import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: '投稿',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'タイトル',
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
    defineField({
      name: 'publishedAt',
      title: '公開日時',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'カテゴリ',
      type: 'reference',
      to: [{type: 'category'}],
    }),
    defineField({
      name: 'excerpt',
      title: '抜粋',
      type: 'text',
      rows: 3,
      description: '一覧・OGP descriptionに使用',
    }),
    defineField({
      name: 'mainImage',
      title: 'メイン画像',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: '代替テキスト',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'caption',
          title: 'キャプション',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: '本文',
      type: 'array',
      of: [
        {type: 'block'},
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: '代替テキスト',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
        {type: 'code', title: 'コードブロック'},
      ],
    }),
  ],
  orderings: [
    {
      title: '公開日時（新しい順）',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', date: 'publishedAt', media: 'mainImage'},
    prepare({title, date, media}) {
      return {
        title,
        subtitle: date ? new Date(date).toLocaleDateString('ja-JP') : '未公開',
        media,
      }
    },
  },
})
