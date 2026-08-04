# kondo-blog

近藤泰樹の個人ブログ。Sanity（CMS）＋ Astro（SSG）＋ Cloudflare Pages（ホスティング・無料枠）。

- 設計書：`docs/DESIGN.md`（デザイン）／`docs/REQUIREMENTS.md`（技術要件・マイルストーン）
- デザインカンプ：`docs/design-preview.html`（ブラウザで開いて確認）
- Claude Code はルートの `CLAUDE.md` を参照して作業する

## 新しいマシン／アカウントで作業を始めるとき

1. `git clone`（このリポジトリはGitHubプライベートrepoで共有）
2. Node.js LTS をインストール
3. 環境変数を作成（`.env` はコミットされないので毎マシンで作る）
   - `site/.env`
     - `SANITY_PROJECT_ID=`（SanityのプロジェクトID）
     - `SANITY_DATASET=production`
   - `studio/.env` … 同上（Studio側の命名規約に合わせる）
4. `cd site && npm install` ／ `cd studio && npm install`
5. Claude Code を **リポジトリのルートで**起動し、「git log と CLAUDE.md を確認して続きから」と指示

## 運用メモ

- 記事公開：Sanity Studio で publish → webhook が Cloudflare Pages のビルドを起動 → 数十秒で反映
- デプロイ：main ブランチへの push でも自動ビルド
- 秘密情報（APIキー・トークン類）はチャット・コミットに絶対に含めない

## 環境依存メモ（随時追記）

- （例：Windows機では〜〜 など、マシン固有の注意をここに書き足す）
