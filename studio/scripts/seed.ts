import {getCliClient} from 'sanity/cli'

const client = getCliClient()

function paragraphs(...texts: string[]) {
  return texts.map((text) => ({
    _type: 'block',
    _key: crypto.randomUUID(),
    style: 'normal',
    markDefs: [],
    children: [{_type: 'span', _key: crypto.randomUUID(), text, marks: []}],
  }))
}

function heading(text: string) {
  return {
    _type: 'block',
    _key: crypto.randomUUID(),
    style: 'h2',
    markDefs: [],
    children: [{_type: 'span', _key: crypto.randomUUID(), text, marks: []}],
  }
}

async function main() {
  console.log('Seeding categories...')
  const categories = [
    {_id: 'category-nou', _type: 'category', title: '農', slug: {_type: 'slug', current: 'nou'}},
    {_id: 'category-shigoto', _type: 'category', title: '仕事', slug: {_type: 'slug', current: 'shigoto'}},
    {_id: 'category-kangaegoto', _type: 'category', title: '考えごと', slug: {_type: 'slug', current: 'kangaegoto'}},
  ]
  for (const cat of categories) {
    await client.createIfNotExists(cat)
  }

  console.log('Seeding posts...')
  const posts = [
    {
      _id: 'post-kuri-no-hana',
      title: '栗の花が落ちる頃に',
      slug: 'kuri-no-hana-ga-ochiru-koro-ni',
      publishedAt: '2026-08-01T09:00:00+09:00',
      excerpt:
        '畑に立つと、去年より草の勢いが強い。肥料も農薬も入れない畑では、土の機嫌がそのまま栗の顔に出る。今年は梅雨が短かったぶん、実の入りが心配だが、それも含めて記録しておきたい。',
      category: 'category-nou',
      body: [
        ...paragraphs(
          '畑に立つと、去年より草の勢いが強い。肥料も農薬も入れない畑では、土の機嫌がそのまま栗の顔に出る。今年は梅雨が短かったぶん、実の入りが心配だが、それも含めて記録しておきたい。',
          '栗の花が落ちると、畑の匂いが変わる。青臭さが抜けて、土の匂いが前に出てくる。この切り替わりの数日間が、一年でいちばん「今年はどうなるか」を考える時間だ。',
        ),
        heading('草の勢いが教えてくれること'),
        ...paragraphs(
          '草がよく伸びる年は、土が動いている年でもある。刈った草を畝間に敷きながら、去年との違いを足の裏で確かめる。数字にはならないが、この感覚の記録こそ、あとから効いてくる。',
          '収穫まで、およそ六十日。ここからは水と草と、あとは待つことが仕事になる。',
        ),
      ],
    },
    {
      _id: 'post-kusa-wo-karanai',
      title: '草を刈らないという選択',
      slug: 'kusa-wo-karanai-toiu-sentaku',
      publishedAt: '2026-07-24T09:00:00+09:00',
      excerpt:
        '草刈りをやめたわけではない。刈る場所と刈らない場所を分けている。刈らない草が土に返す仕事について、一年観察してわかったことを書く。',
      category: 'category-nou',
      body: paragraphs(
        '草刈りをやめたわけではない。刈る場所と刈らない場所を分けている。刈らない草が土に返す仕事について、一年観察してわかったことを書く。',
      ),
    },
    {
      _id: 'post-shikumika',
      title: '仕組み化と手仕事のあいだ',
      slug: 'shikumika-to-teshigoto-no-aida',
      publishedAt: '2026-07-16T09:00:00+09:00',
      excerpt: '営業も畑も、全部を自動化したいわけではない。残すべき手仕事と、機械に渡していい仕事の線引きをどこに置くか。',
      category: 'category-shigoto',
      body: paragraphs(
        '営業も畑も、全部を自動化したいわけではない。残すべき手仕事と、機械に渡していい仕事の線引きをどこに置くか。',
      ),
    },
    {
      _id: 'post-koudoukeizaigaku',
      title: '行動経済学は畑でも効くか',
      slug: 'koudoukeizaigaku-wa-hatake-demo-kikuka',
      publishedAt: '2026-07-09T09:00:00+09:00',
      excerpt: 'ナッジは人間相手の道具だが、自分自身の作業設計にも応用できる。朝いちばんに畑へ行くための仕掛けについて。',
      category: 'category-kangaegoto',
      body: paragraphs(
        'ナッジは人間相手の道具だが、自分自身の作業設計にも応用できる。朝いちばんに畑へ行くための仕掛けについて。',
      ),
    },
    {
      _id: 'post-kansho',
      title: '甘藷の蔓が伸びはじめた',
      slug: 'kansho-no-tsuru-ga-nobihajimeta',
      publishedAt: '2026-07-02T09:00:00+09:00',
      excerpt: '植え付けから一月。蔓返しの季節がやってくる。',
      category: 'category-nou',
      body: paragraphs('植え付けから一月。蔓返しの季節がやってくる。'),
    },
  ]
  for (const p of posts) {
    await client.createIfNotExists({
      _id: p._id,
      _type: 'post',
      title: p.title,
      slug: {_type: 'slug', current: p.slug},
      publishedAt: p.publishedAt,
      excerpt: p.excerpt,
      category: {_type: 'reference', _ref: p.category},
      body: p.body,
    })
  }

  console.log('Seeding profile page...')
  await client.createIfNotExists({
    _id: 'page-profile',
    _type: 'page',
    title: 'プロフィール',
    slug: {_type: 'slug', current: 'profile'},
    comment: '近藤泰樹。熊本・山鹿で栗と甘藷を育てながら、Webとマーケティングの仕組みづくりを仕事にしています。',
    career: [
      {
        _key: crypto.randomUUID(),
        _type: 'careerItem',
        period: '（あとから入力）',
        description: '（あとから入力：経歴を古い順・新しい順など好きな並びで箇条書きにする想定）',
      },
    ],
    snsLinks: [
      {_key: crypto.randomUUID(), label: 'X', url: 'https://x.com/'},
      {_key: crypto.randomUUID(), label: 'Note', url: 'https://note.com/'},
    ],
    initiatives: paragraphs(
      '（あとから入力：栗と甘藷の栽培、Web制作・マーケティングの仕事など、いま取り組んでいることをここに書く想定。）',
    ),
  })

  console.log('Seeding siteSettings...')
  await client.createIfNotExists({
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteTitle: '近藤泰樹',
    description: '近藤泰樹の個人ブログ。熊本・山鹿で栗と甘藷を育てながら、Webとマーケティングの仕組みづくりをしています。',
    navItems: [
      {_key: crypto.randomUUID(), label: 'ホーム', href: '/'},
      {_key: crypto.randomUUID(), label: 'プロフィール', href: '/profile'},
      {_key: crypto.randomUUID(), label: 'ブログ', href: '/blog'},
    ],
    kvCopy: '熊本・山鹿の\n兼業農家。',
    storySections: [
      {
        _key: crypto.randomUUID(),
        enLabel: 'WORK',
        title: '畑と、仕事と、そのほか',
        body: '栗と甘藷を育てながら、平日はWebコンサルティングの会社で働いています。里山に移り住み、子育てをして、畑に出る。書くジャンルは決めていません。土のことでも行動経済学でも、調べて手を動かして分かったことを残していきます。経歴やこれまでの仕事は、プロフィールにまとめています。',
        linkLabel: 'プロフィール',
        linkHref: '/profile',
      },
    ],
    kuriCalendar: {
      position: 58,
      stages: ['剪定', '開花', '着果', '収穫', '貯蔵'],
      status: 'いま — 実の肥大期。収穫まで、およそ六十日。',
    },
  })

  console.log('Done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
