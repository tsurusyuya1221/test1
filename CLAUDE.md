# このリポジトリでの作業ルール

## main へのマージ（オーナーの常時許可）
- リポジトリのオーナーから、**main へのプルリクエスト作成とマージは毎回確認なしで行ってよい**と許可をもらっている（2026-12-13）。
- 作業が終わったら、次の順で最後まで進める。
  1. コミット
  2. 作業ブランチへ push
  3. プルリクエスト作成
  4. main にマージ
  5. GitHub Pages の公開完了と、公開サイトに変更が出ているかを確認
- マージの前に、ビルドと動作テスト（PC・スマホ幅）を通しておくこと。テストが通らないものはマージしない。
- マージ方式は通常の merge（squash / rebase はしない）。

## 構成メモ
- `index.html` / `style1.css`：ポートフォリオのトップ
- `works/seitai`・`works/recruit`・`works/gym`：LP。フォームは `form.js` と Formspree（`data-endpoint`）で送信
- `camp-src/`：キャンプ場サイト（Astro）。`npm run build` で `works/camp/` に出力する。`works/camp/` を直接編集しない
- 架空サイトである旨の表示と noindex は残すこと
