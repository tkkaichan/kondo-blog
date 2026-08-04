# REQUIREMENTS.md — 近藤泰樹 個人ブログ 技術要件書

## 0. 技術スタック（確定）

| 領域 | 採用 | 備考 |
|---|---|---|
| CMS | Sanity（無料 Freeプラン） | 投稿・固定ページ・サイト設定を管理。プロジェクトID `72k8fyik` |
| フレームワーク | Astro（最新安定版） | 完全静的出力（SSG）。SSR/アイランドは原則不使用 |
| ホスティング | Vercel（無料 Hobbyプラン） | GitHub連携ビルド（Root Directory: `site`）。当初案のCloudflare Pagesから変更（Claudeとの直接連携のため） |
| 検索 | Pagefind | ビルド時にインデックス生成。外部サービス不要 |
| フォント | Google Fonts（Zen Kaku Gothic New） | サブセット・self-host化を検討 |
| ドメイン | TBD | 決まり次第 Cloudflare で設定 |
| サイト名 | TBD | siteSettings で管理 |

運用コスト目標：**月額0円**（ドメイン代のみ）。

## 1. リポジトリ構成

モノレポ1つで管理（他のClaudeアカウント・マシンから git clone で継続作業できること）。

```
kondo-blog/
├── CLAUDE.md            ← Claude Code向け作業指針（ルート必須）
├── README.md            ← セットアップ手順・環境依存メモ
├── .gitignore
├── docs/
│   ├── DESIGN.md        ← デザイン設計書
│   ├── REQUIREMENTS.md  ← 本ファイル
│   └── design-preview.html ← デザインカンプ（実装の見本）
├── studio/              ← Sanity Studio（スキーマ定義）
└── site/                ← Astroサイト本体
```

## 2. サイトマップ（確定・v2）

```
/                     写真基調トップ（KV＋語りセクション＋最新記事3件） [フルブリード1カラム]
/blog                 記事一覧（ページネーション 10件/頁）             [2カラム]
/posts/[slug]         記事詳細                                      [2カラム]
/category/[slug]      カテゴリ別一覧                                 [2カラム]
/archive/[year]/[month]  月別アーカイブ                              [2カラム]
/profile              プロフィール（固定ページ）                       [1カラム]
/[slug]               その他固定ページ（汎用ルート）                    [1カラム]
/search               検索（Pagefind UI）                           [2カラム]
/rss.xml              RSSフィード（自動生成）
/sitemap.xml          サイトマップ（@astrojs/sitemap）
```

- 記事URLのslugは英字。Sanity側で必須入力・小文字英数とハイフンのみにバリデーション
- ヘッダーメニュー：ホーム／プロフィール／ブログ（siteSettingsから編集可能なリンク配列）
- トップの構成詳細は docs/DESIGN.md §6 を正とする

## 3. Sanityスキーマ

### post（投稿）
| フィールド | 型 | 備考 |
|---|---|---|
| title | string | 必須 |
| slug | slug | 必須。英字小文字・ハイフンのみ |
| publishedAt | datetime | 必須。アーカイブ生成に使用 |
| category | reference(category) | 1件参照（シンプル運用） |
| excerpt | text | 一覧・OGP description 用。任意 |
| mainImage | image | 任意。alt必須 |
| body | Portable Text | 画像・引用・コードブロック対応 |

### page（固定ページ）
| フィールド | 型 | 備考 |
|---|---|---|
| title | string | 必須 |
| slug | slug | 必須（profile 等） |
| body | Portable Text | |

### category（カテゴリ）
| フィールド | 型 |
|---|---|
| title | string |
| slug | slug |

初期カテゴリ案（後から変更可）：農／仕事／考えごと

### siteSettings（シングルトン）
| フィールド | 用途 |
|---|---|
| siteTitle / description | サイト名・説明（TBD、後から入力） |
| navItems[] | ヘッダーメニュー（label + href） |
| kvImage / kvCopy | トップKVの写真と縦書きキャッチ（季節ごとに差し替え） |
| storySections[] | トップ語りセクション（enLabel + title + body + image + link）。並び替え・追加可 |
| profileWidget | サイドバー小窓の文言・写真 |
| snsLinks[] | X / Note 等（label + url） |
| kuriCalendar | 栗の暦バー：現在位置（0–100%）＋工程ラベル配列＋現況の一文 |

## 4. ウィジェット（サイドバー）

上から順に。すべて「罫線＋ラベル＋リスト」の同型で実装し、
**コンポーネントを1ファイル追加すれば新ウィジェットを増やせる構造**にする
（`site/src/components/widgets/` に集約、配列で並び順管理）。

1. プロフィール小窓（写真小＋一文＋SNSリンク）… siteSettingsから
2. 検索窓（Pagefind）
3. 最新記事（5件）
4. カテゴリ一覧（記事数付き）
5. 月別アーカイブ（年月＋件数）
6. 栗の暦バー（DESIGN.md §6）

モバイルでは記事本文の下に同順で積む。

## 5. ビルド・デプロイ

- GitHub リポジトリ（tkkaichan/kondo-blog）→ Vercel 連携（mainブランチ push で自動ビルド。Root Directory: `site`）
- Sanity 公開時 webhook（`vercel-deploy-on-publish`）→ Vercel Deploy Hook を叩いて再ビルド（設定済み）
- ビルドコマンド：`astro build && pagefind --site dist`
- Sanity Studio は `studio/` から `sanity deploy`（https://taiki-kondo-blog.sanity.studio/）で運用。GitHub push では自動反映されないため手動デプロイが必要
- 環境変数：SANITY_PROJECT_ID / SANITY_DATASET。**APIキー類は .env で管理し、リポジトリにコミットしない**（.gitignore 必須）。Vercel Deploy Hook URLも同様に秘匿する

## 6. SEO / 配信

- 各ページに title / meta description / canonical / OGP（og:image は mainImage、なければ既定画像）
- JSON-LD：記事に BlogPosting、プロフィールに Person
- RSS 全文 or 抜粋は抜粋（excerpt）で開始
- 画像は Astro の Image 最適化（Sanity CDN の変換パラメータ併用可）

## 7. 非機能要件

- Lighthouse Performance / Accessibility / Best Practices / SEO ≥ 95
- JSゼロを基本（Pagefind と栗の暦バー描画のみ最小限のJS可）
- 全ページ静的生成。ビルド時間はCloudflare無料枠（月500ビルド）内で余裕を持つ

## 8. マイルストーン

1. **M1 骨組み**：Astro＋Sanity接続、post/page/category/siteSettingsスキーマ、/blog一覧と記事詳細が出る
2. **M2 WordPress型完成**：カテゴリ・アーカイブ・固定ページ・サイドバー全ウィジェット・検索
3. **M3 トップページ**：写真基調トップ（KV・語りセクション・最新記事）を DESIGN.md §6 とカンプ通りに実装
4. **M4 仕上げ**：栗の暦バー、RSS/sitemap/OGP/JSON-LD、Lighthouse調整
5. **M5 公開**：ドメイン設定、Sanity webhook、実写真・初回記事投入
