# Webサイト制作ポートフォリオ

Webサイト制作の実績（制作サンプル）を見てもらうためのポートフォリオサイトです。

## 公開URL

**https://tsurusyuya1221.github.io/test1/**

GitHub Pages で公開しています。この URL をそのまま人に送れば、ブラウザやスマホで見てもらえます。

## 制作実績（ポートフォリオ）

実際に依頼の多い業種を想定した、架空のサイト・LPを4本収録しています。各ページの上部に「架空サイト」である旨を表示し、検索結果に出ないよう `noindex` を設定しています。

| 作品 | 公開URL | 内容 |
| --- | --- | --- |
| キャンプ場の公式サイト | https://tsurusyuya1221.github.io/test1/works/camp/ | 全60ページ。会員登録（メール認証）・ログイン・パスワード再設定、空き状況カレンダー、**実寸の場内マップから区画を選んで予約**、全27区画の詳細ページ（広さ・眺め・隣との距離・トイレまでの距離）、設備写真、マイページ（キャンセル料つきキャンセル・会員情報変更・退会）、お問い合わせ、スタッフ用予約管理画面 |
| 整体院の集客LP | https://tsurusyuya1221.github.io/test1/works/seitai/ | 初回価格の訴求、LINE・電話・**Web予約フォーム**（入力→確認→完了）、スマホ下部の固定予約ボタン |
| 建設会社の採用LP | https://tsurusyuya1221.github.io/test1/works/recruit/ | 数字と社員の声で不安を払拭、短い応募フォーム（入力→確認→完了）、求人の構造化データ |
| パーソナルジムの広告LP | https://tsurusyuya1221.github.io/test1/works/gym/ | 比較表・返金保証・分割払いシミュレーター、無料カウンセリング予約（入力→確認→完了） |

3つのLPは、実際に納品するときに必要になるものをそろえています。

- 入力 → 確認 → 完了ページの流れ（`form.js`）。`data-endpoint` に送信先（Formspree など）を書けば実際にメールで届く
- プライバシーポリシーページと、フォームの同意チェック
- フッターの事業者情報（所在地・電話・営業時間）
- OGP（SNSでシェアしたときの画像・説明）、ファビコン、構造化データ（Googleに店舗・求人情報を伝える）

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| `index.html` / `style1.css` | ポートフォリオのトップページ |
| `assets/works/` | 制作実績のスクリーンショット（PC・スマホ） |
| `works/seitai/` `works/recruit/` `works/gym/` | LP（`index.html`・`privacy.html`・`thanks.html`・`form.js`・`style.css`・`og.jpg`） |
| `works/camp/` | キャンプ場サイト（`camp-src` から自動生成。直接編集しない） |
| `camp-src/` | キャンプ場サイトの元データ（Astro） |
| `.nojekyll` | GitHub Pages でファイルを加工せずそのまま公開するための空ファイル |

## キャンプ場サイトの作り方（camp-src）

[Astro](https://astro.build/) で作っています。ヘッダー・フッターなどの共通部分を1か所にまとめ、料金・区画などの情報はデータファイルを直せば全ページに反映されます。

```
cd camp-src
npm install      # 初回だけ
npm run dev      # 編集しながら確認（http://localhost:4321/test1/works/camp/）
npm run build    # works/camp/ に公開用ファイルを書き出す
npm run images   # incoming/ に入れた画像を縮小・WebP変換して配置し、ビルドまで行う
```

| 場所 | 役割 |
| --- | --- |
| `src/pages/` | 各ページ（ファイルの場所がそのままURLになる） |
| `src/data/camp.js` | 施設情報・サイトの種類・料金・オプション・お知らせ・FAQ |
| `src/data/plots.js` | 場内マップ：全区画の位置（m単位）・眺め・地面・設備の位置。距離はここから自動計算 |
| `src/components/SiteMap.astro` | 実寸の場内マップ（SVG） |
| `src/lib/booking.js` | 空き状況・料金計算・キャンセル料の計算 |
| `src/scripts/store.js` | 会員・予約の保存（いまはブラウザ内。Supabase などのデータベースに置き換える場所） |
| `public/images/` | 写真（ファイル名は `IMAGE-PROMPTS.md` を参照） |
| `IMAGE-PROMPTS.md` | 画像生成AI用のプロンプト集と、画像を入れる手順 |

## あとで差し替える場所

- トップページの屋号「Portfolio」と、お問い合わせのメールアドレス（`index.html` の `TODO` コメント）
- 整体院LPの LINE 友だち追加URL（`works/seitai/index.html` の `TODO` コメント）

## 公開前チェック（実施済み）

- リンク 2,961本すべて飛び先あり（リンク切れ 0）
- キャンプ場：会員登録 → 予約 → キャンセル → 管理画面 → お問い合わせ → パスワード再設定 → 再ログインの通しテストを PC（1280px）・スマホ（390px）で実施、エラー 0
- LP 3本：未入力エラー → 同意チェック → 確認画面 → 修正 → 送信 → 完了ページのテストを PC・スマホで実施、エラー 0
- 全ページ PC・スマホ幅で横はみ出しなし
