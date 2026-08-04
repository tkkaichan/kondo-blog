# CLAUDE.md — Claude Code 作業指針

このリポジトリは近藤泰樹の個人ブログ（Sanity + Astro + Vercel）。

## 必読ドキュメント
- `docs/DESIGN.md` … デザインの唯一の基準。**特に §1 禁止事項と §2 差別化要素は毎回の実装前に確認すること**
- `docs/REQUIREMENTS.md` … 技術要件・サイトマップ・スキーマ・マイルストーン

## 作業ルール
- デザイン判断で迷ったら DESIGN.md に戻る。書かれていないことは実装前にユーザーへ確認する
- border-radius / box-shadow / グラデーション / 絵文字 / カードUI は禁止（DESIGN.md §1）
- 色は #FFF / #1A1A1A / #8A8A8A / #DDD のみ（KV上の白文字を除く）。新しい色を追加しない
- 明朝（Shippori Mincho）はトップのKVキャッチと語り見出しのみ。他は Zen Kaku Gothic New
- APIキー・トークンは .env のみ。チャットやコミットに含めない
- コミットは小さく、日本語メッセージ可
- 複数マシン・複数アカウントで作業するため、環境依存の設定は README に記録する

## 現在地
- 設計フェーズ完了（2026.08）。トップ＝写真基調（DESIGN.md §6・カンプ「トップ（確定）」タブ）、/blog以下＝クラシックWP型で確定
- M1〜M3実装済み（2026.08.04）：Astroサイト一式（トップ／ブログ一覧／記事詳細／カテゴリ／アーカイブ／プロフィール／検索／RSS/sitemap）、Sanityスキーマ・Studio・初期コンテンツ、Vercel本番デプロイ、Sanity webhook→Vercel Deploy Hookの自動再ビルドまで完了
- 未着手：本人撮影写真への差し替え（現状picsumプレースホルダ）、yuzuriha.companyサブドメイン設定、M4（Lighthouse調整・JSON-LD仕上げ）
- サイト名・ドメイン・肩書・経歴文言は TBD。プレースホルダで進め、siteSettings から差し替え可能にしておく
