import type {Post, PageDoc, CategoryRef, SiteSettings} from './types'

function paragraphs(...texts: string[]) {
  return texts.map((text) => ({
    _type: 'block',
    style: 'normal',
    markDefs: [],
    children: [{_type: 'span', text, marks: []}],
  }))
}

function heading(text: string) {
  return {
    _type: 'block',
    style: 'h2',
    markDefs: [],
    children: [{_type: 'span', text, marks: []}],
  }
}

const categories: CategoryRef[] = [
  {title: '農', slug: 'nou'},
  {title: '仕事', slug: 'shigoto'},
  {title: '考えごと', slug: 'kangaegoto'},
]

const posts: Post[] = [
  {
    title: '栗の花が落ちる頃に',
    slug: 'kuri-no-hana-ga-ochiru-koro-ni',
    publishedAt: '2026-08-01T09:00:00+09:00',
    excerpt:
      '畑に立つと、去年より草の勢いが強い。肥料も農薬も入れない畑では、土の機嫌がそのまま栗の顔に出る。今年は梅雨が短かったぶん、実の入りが心配だが、それも含めて記録しておきたい。',
    mainImage: 'https://picsum.photos/seed/kuri-post1/1200/800',
    category: categories[0],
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
    title: '草を刈らないという選択',
    slug: 'kusa-wo-karanai-toiu-sentaku',
    publishedAt: '2026-07-24T09:00:00+09:00',
    excerpt:
      '草刈りをやめたわけではない。刈る場所と刈らない場所を分けている。刈らない草が土に返す仕事について、一年観察してわかったことを書く。',
    mainImage: 'https://picsum.photos/seed/kuri-post2/1200/800',
    category: categories[0],
    body: paragraphs(
      '草刈りをやめたわけではない。刈る場所と刈らない場所を分けている。刈らない草が土に返す仕事について、一年観察してわかったことを書く。',
    ),
  },
  {
    title: '仕組み化と手仕事のあいだ',
    slug: 'shikumika-to-teshigoto-no-aida',
    publishedAt: '2026-07-16T09:00:00+09:00',
    excerpt:
      '営業も畑も、全部を自動化したいわけではない。残すべき手仕事と、機械に渡していい仕事の線引きをどこに置くか。',
    mainImage: 'https://picsum.photos/seed/kuri-post3/1200/800',
    category: categories[1],
    body: paragraphs(
      '営業も畑も、全部を自動化したいわけではない。残すべき手仕事と、機械に渡していい仕事の線引きをどこに置くか。',
    ),
  },
  {
    title: '行動経済学は畑でも効くか',
    slug: 'koudoukeizaigaku-wa-hatake-demo-kikuka',
    publishedAt: '2026-07-09T09:00:00+09:00',
    excerpt: 'ナッジは人間相手の道具だが、自分自身の作業設計にも応用できる。朝いちばんに畑へ行くための仕掛けについて。',
    mainImage: 'https://picsum.photos/seed/kuri-post4/1200/800',
    category: categories[2],
    body: paragraphs(
      'ナッジは人間相手の道具だが、自分自身の作業設計にも応用できる。朝いちばんに畑へ行くための仕掛けについて。',
    ),
  },
  {
    title: '甘藷の蔓が伸びはじめた',
    slug: 'kansho-no-tsuru-ga-nobihajimeta',
    publishedAt: '2026-07-02T09:00:00+09:00',
    excerpt: '植え付けから一月。蔓返しの季節がやってくる。',
    mainImage: 'https://picsum.photos/seed/kuri-post5/1200/800',
    category: categories[0],
    body: paragraphs('植え付けから一月。蔓返しの季節がやってくる。'),
  },
]

const pages: PageDoc[] = [
  {
    title: 'プロフィール',
    slug: 'profile',
    photo: 'https://picsum.photos/seed/portrait/200/200',
    comment: '近藤泰樹。熊本・山鹿で栗と甘藷を育てながら、Webとマーケティングの仕組みづくりを仕事にしています。',
    career: [
      {period: '（あとから入力）', description: '（あとから入力：経歴を古い順・新しい順など好きな並びで箇条書きにする想定）'},
    ],
    snsLinks: [
      {label: 'X', url: 'https://x.com/'},
      {label: 'Note', url: 'https://note.com/'},
    ],
    initiatives: [
      ...paragraphs(
        '（あとから入力：栗と甘藷の栽培、Web制作・マーケティングの仕事など、いま取り組んでいることをここに書く想定。）',
      ),
    ],
  },
]

const siteSettings: SiteSettings = {
  siteTitle: '近藤泰樹',
  description: '近藤泰樹の個人ブログ。熊本・山鹿で栗と甘藷を育てながら、Webとマーケティングの仕組みづくりをしています。',
  navItems: [
    {label: 'ホーム', href: '/'},
    {label: 'プロフィール', href: '/profile'},
    {label: 'ブログ', href: '/blog'},
  ],
  kvImage: 'https://picsum.photos/seed/kuri-field/1800/1000',
  kvCopy: '熊本・山鹿の\n兼業農家。',
  storySections: [
    {
      enLabel: 'WORK',
      title: '畑と、仕事と、そのほか',
      body: '栗と甘藷を育てながら、平日はWebコンサルティングの会社で働いています。里山に移り住み、子育てをして、畑に出る。書くジャンルは決めていません。土のことでも行動経済学でも、調べて手を動かして分かったことを残していきます。経歴やこれまでの仕事は、プロフィールにまとめています。',
      image: 'https://picsum.photos/seed/work-desk/900/675',
      linkLabel: 'プロフィール',
      linkHref: '/profile',
    },
  ],
  kuriCalendar: {
    position: 58,
    stages: ['剪定', '開花', '着果', '収穫', '貯蔵'],
    status: 'いま — 実の肥大期。収穫まで、およそ六十日。',
  },
}

export const mockData = {
  categories,
  posts,
  pages,
  siteSettings,
}
