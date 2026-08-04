import {defineField, defineType} from 'sanity'

const isProfileDoc = (document: Record<string, unknown> | undefined) =>
  (document?.slug as {current?: string} | undefined)?.current === 'profile'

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
      hidden: ({document}) => !isProfileDoc(document),
    }),
    defineField({
      name: 'comment',
      title: '一言（サイドバー等に表示される短い紹介文）',
      type: 'text',
      rows: 2,
      hidden: ({document}) => !isProfileDoc(document),
    }),
    defineField({
      name: 'career',
      title: '経歴（時系列で古い順・新しい順、好きな順に並べる）',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'careerItem',
          fields: [
            defineField({
              name: 'period',
              title: '時期（例：2018）',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: '内容',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {title: 'description', subtitle: 'period'},
          },
        },
      ],
      hidden: ({document}) => !isProfileDoc(document),
    }),
    defineField({
      name: 'initiatives',
      title: '取り組み',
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
      hidden: ({document}) => !isProfileDoc(document),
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
      hidden: ({document}) => isProfileDoc(document),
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
      hidden: ({document}) => !isProfileDoc(document),
    }),
  ],
  preview: {
    select: {title: 'title'},
  },
})
