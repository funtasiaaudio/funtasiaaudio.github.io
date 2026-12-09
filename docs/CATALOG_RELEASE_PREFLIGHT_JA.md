# FUNtasia Audio カタログ公開前チェック

リリースのたびに **カタログの更新と検査を1つの公開候補にまとめる**。別の開発チャットにも、この手順をそのまま渡せる。

1. 公式 GitHub Release のタグ、ダウンロードファイル名、URL、実バイト数、SHA-256 を確認。サイズは表示用の丸めた MB から逆算しない。分割ファイルは全パートを確認。
2. 6言語の商品カードと詳細ページ、Fantasia の場合は専用一覧も更新。簡体字の画像説明は商品名だけにせず、実際の絵に合う短い説明を書く。
3. カード順と件数に合わせ、両一覧の構造化データと画面の件数、配布ファイルの照合表 `docs/zh-cn-audio-release-pins.json` を更新。新しい詳細ページは sitemap に含める。
4. まず以下を **同じ公開候補** で実行。既存検査は緩めない。

   ```sh
   node scripts/check-zh-cn-audio-release-metadata.mjs
   node scripts/check-zh-cn.mjs
   node scripts/check-zh-cn-studio-subpages.mjs
   node scripts/seo-maintenance.mjs --check
   ```

5. GitHub の候補ブランチで SEO・簡体字・配布ZIP照合を確認。カタログだけの変更では簡体字ブラウザー検査が PR で自動起動しないため、Actions の「Simplified Chinese Studio browser QA」を候補ブランチ指定で手動実行する。すべて通ってから main に反映し、実際に開くページと配布への導線を確認する。

開発チャットへ渡す一言：

> カタログだけ先に公開せず、この公開前チェックで6言語のカード・詳細・Fantasia一覧・構造化データ・配布情報を揃えて。候補ブランチで検査が通ってから main に反映してほしい。
