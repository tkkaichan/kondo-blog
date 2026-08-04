# kondo-blog

近藤泰樹の個人ブログ。Sanity（CMS）＋ Astro（SSG）＋ Vercel（ホスティング）。

- 設計書：`docs/DESIGN.md`（デザイン）／`docs/REQUIREMENTS.md`（技術要件・マイルストーン）
- デザインカンプ：`docs/design-preview.html`（ブラウザで開いて確認）
- Claude Code はルートの `CLAUDE.md` を参照して作業する

## 本番環境

- サイト：https://kondo-blog-taikikondos-projects.vercel.app/ （Vercelプロジェクト `kondo-blog`、`taikikondos-projects`チーム。カスタムドメイン未設定のため現状は要ログイン）
- Sanity Studio：https://taiki-kondo-blog.sanity.studio/ （プロジェクトID `72k8fyik`、データセット `production`）
- ドメインは将来 yuzuriha.company のサブドメインを予定（未設定）

## 新しいマシン／アカウントで作業を始めるとき

1. `git clone`（GitHub: tkkaichan/kondo-blog、public repo）
2. Node.js LTS をインストール
3. 環境変数を作成（`.env` はコミットされないので毎マシンで作る）
   - `site/.env`
     - `SANITY_PROJECT_ID=72k8fyik`
     - `SANITY_DATASET=production`
   - `studio/.env`
     - `SANITY_STUDIO_PROJECT_ID=72k8fyik`
     - `SANITY_STUDIO_DATASET=production`
4. `cd site && npm install` ／ `cd studio && npm install`
5. Sanity Studioへの書き込み（スキーマデプロイ・コンテンツ操作）には `npx sanity login` が別途必要
6. Claude Code を **リポジトリのルートで**起動し、「git log と CLAUDE.md を確認して続きから」と指示

## 運用メモ

- 記事公開：Sanity Studio で publish → Sanity webhook（`vercel-deploy-on-publish`）が Vercel Deploy Hook を叩いて自動再ビルド → 数十秒〜1分で反映
- デプロイ：main ブランチへの push でも自動ビルド（VercelがGitHub連携済み。Root Directory は `site`）
- Sanity Studioの更新自体（スキーマ変更等）は `cd studio && npx sanity deploy` を手動実行する必要がある（GitHub push では自動反映されない）
- 秘密情報（APIキー・トークン類・Vercel Deploy Hook URL）はチャット・コミットに絶対に含めない

## 環境依存メモ（随時追記）

- （例：Windows機では〜〜 など、マシン固有の注意をここに書き足す）
