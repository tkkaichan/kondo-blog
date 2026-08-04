import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'サイト設定',
  type: 'document',
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'サイト名',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: '説明',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'navItems',
      title: 'ヘッダーメニュー',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'navItem',
          fields: [
            defineField({name: 'label', title: 'ラベル', type: 'string'}),
            defineField({name: 'href', title: 'リンク先', type: 'string'}),
          ],
          preview: {
            select: {title: 'label', subtitle: 'href'},
          },
        },
      ],
    }),
    defineField({
      name: 'kvImage',
      title: 'KV写真（トップ）',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', title: '代替テキスト', type: 'string'}),
      ],
    }),
    defineField({
      name: 'kvCopy',
      title: 'KVキャッチコピー（縦書き）',
      type: 'text',
      rows: 2,
      description: '改行は<br>ではなく実際の改行で入力',
    }),
    defineField({
      name: 'storySections',
      title: '語りセクション（トップ）',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'storySection',
          fields: [
            defineField({name: 'enLabel', title: '英文ラベル', type: 'string', description: '例: FARM'}),
            defineField({name: 'title', title: '見出し', type: 'string'}),
            defineField({name: 'body', title: '本文', type: 'text', rows: 4}),
            defineField({
              name: 'image',
              title: '写真',
              type: 'image',
              options: {hotspot: true},
              fields: [defineField({name: 'alt', title: '代替テキスト', type: 'string'})],
            }),
            defineField({name: 'linkLabel', title: 'リンク文言', type: 'string'}),
            defineField({name: 'linkHref', title: 'リンク先', type: 'string'}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'enLabel'},
          },
        },
      ],
    }),
    defineField({
      name: 'profileWidget',
      title: 'プロフィール小窓（サイドバー）',
      type: 'object',
      fields: [
        defineField({
          name: 'photo',
          title: '写真',
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', title: '代替テキスト', type: 'string'})],
        }),
        defineField({name: 'text', title: '一文', type: 'text', rows: 3}),
      ],
    }),
    defineField({
      name: 'snsLinks',
      title: 'SNSリンク',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'snsLink',
          fields: [
            defineField({name: 'label', title: 'ラベル', type: 'string'}),
            defineField({name: 'url', title: 'URL', type: 'url'}),
          ],
          preview: {
            select: {title: 'label', subtitle: 'url'},
          },
        },
      ],
    }),
    defineField({
      name: 'kuriCalendar',
      title: '栗の暦バー',
      type: 'object',
      fields: [
        defineField({
          name: 'position',
          title: '現在位置（0〜100）',
          type: 'number',
          validation: (Rule) => Rule.min(0).max(100),
        }),
        defineField({
          name: 'stages',
          title: '工程ラベル',
          type: 'array',
          of: [{type: 'string'}],
          description: '例: 剪定, 開花, 着果, 収穫, 貯蔵',
        }),
        defineField({
          name: 'status',
          title: '現況の一文',
          type: 'string',
          description: '例: いま — 実の肥大期。収穫まで、およそ六十日。',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'サイト設定'}
    },
  },
})
