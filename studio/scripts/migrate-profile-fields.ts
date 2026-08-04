import {getCliClient} from 'sanity/cli'

const client = getCliClient()

// 一回限りの移行スクリプト：siteSettings.profileWidget / siteSettings.snsLinks を
// page(slug: "profile") の photo / intro / snsLinks に移す。
// 実行後は不要（削除してよい）。
async function main() {
  const siteSettings = await client.fetch<{
    _id: string
    profileWidget?: {photo?: unknown; text?: string}
    snsLinks?: {label: string; url: string}[]
  } | null>(`*[_type == "siteSettings"][0]{_id, profileWidget, snsLinks}`)

  if (!siteSettings) {
    console.log('siteSettings ドキュメントが見つかりません。何もしません。')
    return
  }

  const profilePage = await client.fetch<{_id: string} | null>(
    `*[_type == "page" && slug.current == "profile"][0]{_id}`,
  )

  if (!profilePage) {
    console.log('page(slug: profile) が見つかりません。何もしません。')
    return
  }

  const {profileWidget, snsLinks} = siteSettings
  const patch: Record<string, unknown> = {}

  if (profileWidget?.photo) patch.photo = profileWidget.photo
  if (profileWidget?.text) patch.intro = profileWidget.text
  if (snsLinks?.length) {
    patch.snsLinks = snsLinks.map((s) => ({_key: crypto.randomUUID(), _type: 'snsLink', ...s}))
  }

  if (Object.keys(patch).length === 0) {
    console.log('移行対象のデータがありません。')
    return
  }

  console.log(`page ${profilePage._id} に移行:`, patch)
  await client.patch(profilePage._id).set(patch).commit()

  console.log(`siteSettings ${siteSettings._id} から profileWidget / snsLinks を削除`)
  await client.patch(siteSettings._id).unset(['profileWidget', 'snsLinks']).commit()

  console.log('Done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
