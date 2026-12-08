# FUNtasia Academy 共通UI仕様書
Revision 1 — 2026-12-08
対象: Celtic Ornamentation 第1〜9弾の実装を基準とする次期教材設計。仕様化は実機検証完了を意味しない。

## 13議題
| ID | 領域 | 共通設計方針 |
|---|---|---|
| 01 | Universal Navigation | Academyへの復帰、目次、前後章、現在章を固定ナビゲーションに集約 |
| 02 | Study Workflow | 座学と実習を分離し、相互移動と読書位置復帰を提供 |
| 03 | Academic Reading | 見出し階層、読みやすい行間、本文サイズ調整。本文サイズと楽譜倍率を独立 |
| 04 | Study Navigator | 章IDによる検索、読了、ブックマーク、再開。絞り込みは保存記録を変更しない |
| 05 | Universal Laboratory | 再生・停止・速度・ループを共通操作へ集約。既存音声処理を唯一の処理元とする |
| 06 | Musical Visualization | 楽譜、運指、Piano Roll、追従、横スクロール、拡大 |
| 07 | Acoustic Analysis | 波形、FFT、スペクトログラム、音高履歴への直接移動。教材ごとの対応機能を明示 |
| 08 | Creative Workspace | Repertoire、比較、Composer、練習ガイド。編集と試聴・出力を区別 |
| 09 | Material Export | MIDI、WAV、MusicXML、印刷等の対応形式を明示し、既存出力処理を再利用 |
| 10 | Learning Dashboard | 読了、練習、理解度の指標を区別。保存・復元互換性を維持 |
| 11 | Mobile Experience | 操作対象44pxを目安、横長表示は局所スクロール。狭幅では再生バー固定を解除 |
| 12 | Universal Accessibility | ja/en/de/fr/ru/zh-CN、フォーカス表示、ARIA、キーボード、Reduced Motion |
| 13 | Academy Design System | セージグリーンとアンティークゴールド、統一ボタン状態、カード、余白、印刷 |

## 実装契約
- 教材固有の音楽理論・DSP・素材・保存形式とUIを分離する。未対応機能を空の操作として表示しない。
- 共通操作は既存処理への委譲を基本とし、重複再生や二重保存を避ける。元操作を隠す前に代替操作の初期化成功を確認する。
- 固定パネル高さを実測し、スクロール先やフォーカスを覆わない。モバイルでは画面占有を抑える。
- 章ID・保存キーは安定させる。変更時は移行処理を設計する。
- 翻訳はUIと教材本文を別々に管理し、未翻訳部分を明示する。
- 共通CSS/JSへの抽出は複数教材で実装契約を確認してから行う。現行教材はインライン実装を維持する。

## QA・リリース
1. 基準コミットを保存し、変更対象を限定する。
2. HTML ID、固定・動的参照、JSON、JSモジュール構文とimport解決を検査する。
3. PC/スマートフォンで座学、実習、再生停止、設定同期、検索、記録、出力、6言語、キーボードを確認する。
4. DSP変更時のみ該当音声回帰を追加する。UI変更でも再生・停止の受入は行う。
5. Deployment SHA256を更新し、公開後に配信内容を照合する。

## 復元基準
- Commit: 9b76a64c6e117af4d1ce7d36a57754c717f683a9
- Branch: backup/academy-ui-phase9-2026-12-08
- Lesson blob: 883c9ca9f9318e448a29a7ad059b9e4ba1b665d4
- Manifest blob: eddf1c90d5fcc021535ddec1df0378687ac62916
- Lesson SHA256: b9a05bdd029f195fc7ec1f828aa80b869589a8f675dd35533f14c62f7cec5bc8

## 現在の検証状態
静的ID・参照、翻訳JSON、import宣言を除いたJS本体構文、Manifest4対象の照合、GitHub再取得一致を実施済み。ブラウザ総合実行、全6言語実表示、モバイル実表示、import解決の実行検証は未完了。バックアップは同一GitHubリポジトリ内の復元ブランチであり、独立した外部バックアップではない。

## Final Acceptance — 2026-12-08 JST
ユーザー報告により全8項目実機合格：教材表示・ナビゲーション、座学/実習相互移動、再生/停止/速度/ループ、楽譜/運指/Piano Roll/音響分析、Repertoire/Composer/素材出力、検索/読了/ブックマーク/学習記録、6言語切替、スマートフォン表示/スクロール。
追加静的検査：core.mjs import/export名称26/26、翻訳JSON各115項目×6言語。上記の未完了記載は受入報告前の履歴として保持する。開発側の独立ブラウザ実行・全翻訳内容監査は未実施。教材blobとManifestは変更せず、Phase 9復元ブランチを実機合格教材の保護基準として維持する。今回の11フェーズUI改善工程を完了とする。
