import {getCliClient} from 'sanity/cli'

const client = getCliClient()

// 一回限りの移行スクリプト：page(slug: "profile") の intro / body を
// comment（一言） / initiatives（取り組み）に移す。career（経歴）は新規追加なので空のまま。
// 実行後は不要（削除してよい）。
async function main() {
  const profilePage = await client.fetch<{
    _id: string
    intro?: string
    body?: unknown
  } | null>(`*[_type == "page" && slug.current == "profile"][0]{_id, intro, body}`)

  if (!profilePage) {
    console.log('page(slug: profile) が見つかりません。何もしません。')
    return
  }

  const patch: Record<string, unknown> = {}
  const unset: string[] = []

  if (profilePage.intro !== undefined) {
    patch.comment = profilePage.intro
    unset.push('intro')
  }
  if (profilePage.body !== undefined) {
    patch.initiatives = profilePage.body
    unset.push('body')
  }

  if (Object.keys(patch).length === 0) {
    console.log('移行対象のデータがありません。')
    return
  }

  console.log(`page ${profilePage._id} を移行: set=`, patch, 'unset=', unset)
  await client.patch(profilePage._id).set(patch).unset(unset).commit()

  console.log('Done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
