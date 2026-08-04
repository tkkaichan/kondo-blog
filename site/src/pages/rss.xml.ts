import rss from '@astrojs/rss'
import type {APIContext} from 'astro'
import {getAllPosts, getSiteSettings} from '../lib/sanity'

export async function GET(context: APIContext) {
  const siteSettings = await getSiteSettings()
  const posts = await getAllPosts()

  return rss({
    title: siteSettings.siteTitle,
    description: siteSettings.description || '',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.title,
      description: post.excerpt || '',
      pubDate: new Date(post.publishedAt),
      link: `/posts/${post.slug}/`,
    })),
  })
}
