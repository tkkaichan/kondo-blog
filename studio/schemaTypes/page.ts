import {defineField, defineType} from 'sanity'

const isProfilePage = (document: Record<string, unknown> | undefined) =>
  (document?.slug as {current?: string} | undefined)?.current !== 'profile'

export default defineType({
  name: 'page',
  title: '固定ページ',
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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'photo',
      title: '写真（プロフィール用）',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: '代替テキスト', type: 'string'})],
      hidden: ({document}) => isProfilePage(document),
    }),
    defineField({
      name: 'intro',
      title: '一文（サイドバー等に表示される紹介文）',
      type: 'text',
      rows: 3,
      hidden: ({document}) => isProfilePage(document),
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
      hidden: ({document}) => isProfilePage(document),
    }),
  ],
  preview: {
    select: {title: 'title'},
  },
})
