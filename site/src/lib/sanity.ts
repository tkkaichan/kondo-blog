import {createClient, type SanityClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import {mockData} from './mockData'

const projectId = import.meta.env.SANITY_PROJECT_ID
const dataset = import.meta.env.SANITY_DATASET || 'production'

export const isSanityConfigured = Boolean(projectId)

let client: SanityClient | null = null
if (isSanityConfigured) {
  client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    // ビルドは公開時webhookで都度キックされる低頻度バッチなので、CDNキャッシュの反映遅延による
    // 「公開直後の画像が古いまま焼き込まれる」レース条件を避けるため常に最新データを取得する。
    useCdn: false,
  })
}

const builder = client ? imageUrlBuilder(client) : null

/**
 * Sanityの画像アセットにもプレースホルダのpicsum文字列URLにも両対応する。
 * プレースホルダ運用（CLAUDE.md指示）が本番切り替え後も同じ呼び出しで動くようにするため。
 */
export function urlFor(source: unknown, width?: number) {
  if (!source) return ''
  if (typeof source === 'string') return source
  if (builder) {
    let img = builder.image(source as never)
    if (width) img = img.width(width)
    return img.auto('format').url()
  }
  return ''
}

async function fetchOrMock<T>(query: string, params: Record<string, unknown>, mock: T): Promise<T> {
  if (!client) return mock
  return client.fetch<T>(query, params)
}

export async function getSiteSettings() {
  return fetchOrMock(
    `*[_type == "siteSettings"][0]{
      siteTitle, description, navItems,
      kvImage, kvCopy,
      storySections,
      kuriCalendar
    }`,
    {},
    mockData.siteSettings,
  )
}

export async function getAllPosts() {
  return fetchOrMock(
    `*[_type == "post"] | order(publishedAt desc){
      title, "slug": slug.current, publishedAt, excerpt, mainImage,
      "category": category->{title, "slug": slug.current}
    }`,
    {},
    mockData.posts,
  )
}

export async function getRecentPosts(limit: number) {
  const posts = await getAllPosts()
  return posts.slice(0, limit)
}

export async function getPostBySlug(slug: string) {
  return fetchOrMock(
    `*[_type == "post" && slug.current == $slug][0]{
      title, "slug": slug.current, publishedAt, excerpt, mainImage, body,
      "category": category->{title, "slug": slug.current}
    }`,
    {slug},
    mockData.posts.find((p) => p.slug === slug) ?? null,
  )
}

export async function getPostsByCategory(categorySlug: string) {
  const posts = await getAllPosts()
  return posts.filter((p) => p.category?.slug === categorySlug)
}

export async function getAllCategories() {
  const cats = await fetchOrMock(
    `*[_type == "category"]{title, "slug": slug.current}`,
    {},
    mockData.categories,
  )
  const posts = await getAllPosts()
  return cats.map((c) => ({
    ...c,
    count: posts.filter((p) => p.category?.slug === c.slug).length,
  }))
}

export async function getArchive() {
  const posts = await getAllPosts()
  const map = new Map<string, number>()
  for (const p of posts) {
    const d = new Date(p.publishedAt)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    map.set(key, (map.get(key) ?? 0) + 1)
  }
  return Array.from(map.entries())
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([key, count]) => {
      const [year, month] = key.split('-')
      return {year, month, count}
    })
}

export async function getPostsByArchive(year: string, month: string) {
  const posts = await getAllPosts()
  return posts.filter((p) => {
    const d = new Date(p.publishedAt)
    return String(d.getFullYear()) === year && String(d.getMonth() + 1).padStart(2, '0') === month
  })
}

export async function getPageBySlug(slug: string) {
  return fetchOrMock(
    `*[_type == "page" && slug.current == $slug][0]{
      title, "slug": slug.current, body, photo, comment, career, initiatives, snsLinks
    }`,
    {slug},
    mockData.pages.find((p) => p.slug === slug) ?? null,
  )
}

export async function getAllPageSlugs() {
  return fetchOrMock(`*[_type == "page"]{"slug": slug.current}`, {}, mockData.pages.map((p) => ({slug: p.slug})))
}
