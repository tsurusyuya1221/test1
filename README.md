# サービス紹介サイト

Web制作に関する6つのサービスをまとめて紹介する、1ページだけのシンプルなWebサイトです。

## 公開URL

**https://tsurusyuya1221.github.io/test1/**

GitHub Pages で公開します。この URL をそのまま人に送れば、ブラウザやスマホで見てもらえます。

> ※ この URL は、下の「GitHub Pages の公開設定」が済むと表示されるようになります。

## このサイトは何か

お客さまに「どんなことを頼めるのか」をひと目で伝えるためのページです。次の6つのサービスを紹介しています。

1. Webサイト制作
2. EC構築
3. SEO/コンテンツ
4. LP/広告運用
5. ブランド設計
6. 運用・保守

## 制作実績（ポートフォリオ）

実際に依頼の多い業種を想定した、架空のサイト・LPを4本収録しています。各ページの上部に「架空サイト」である旨を表示しています。

| 作品 | 公開URL | 想定した依頼・工夫した点 |
| --- | --- | --- |
| 整体院の集客LP | https://tsurusyuya1221.github.io/test1/works/seitai/ | 地域店舗の来店予約を増やす。初回価格の訴求、LINE・電話への予約導線、スマホ下部の固定予約ボタン |
| 建設会社の採用LP | https://tsurusyuya1221.github.io/test1/works/recruit/ | 未経験者の応募を増やす。数字と社員の声で不安を払拭、短い応募フォーム（入力チェック付き） |
| パーソナルジムの広告LP | https://tsurusyuya1221.github.io/test1/works/gym/ | 広告から無料カウンセリング予約へ。比較表・返金保証・分割払いシミュレーター |
| キャンプ場の公式サイト | https://tsurusyuya1221.github.io/test1/works/camp/ | 実在のキャンプ場サイトを分析して構成した全33ページのサイト。会員登録（メール認証）・ログイン・パスワード再設定、空き状況カレンダーからの区画予約、マイページ（予約確認・キャンセル料つきキャンセル・会員情報変更・退会）、お問い合わせ、スタッフ用予約管理画面 |

- 画像素材は使わず、イラストはSVG・CSSで作成しています（著作権の心配なし）
- フォームはデモのため送信されません（入力チェックと完了メッセージのみ）
- キャンプ場サイトの会員・予約データは、見た人のブラウザ内（localStorage）にだけ保存されます。サーバーには送られません
- 検索結果に出ないよう `noindex` を設定しています

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| `index.html` | サイト本体（ページの中身） |
| `style1.css` | 見た目（カード型レイアウト・PC3列／スマホ1列） |
| `README.md` | このプロジェクトの説明 |
| `works/seitai/` | 制作実績：整体院の集客LP |
| `works/recruit/` | 制作実績：建設会社の採用LP |
| `works/gym/` | 制作実績：パーソナルジムの広告LP |
| `works/camp/` | 制作実績：キャンプ場の公式サイト（`camp-src` から自動生成されたファイル。直接編集しない） |
| `camp-src/` | キャンプ場サイトの元データ（Astro） |
| `.nojekyll` | GitHub Pages でファイルを加工せずそのまま公開するための空ファイル |

## 見かた

`index.html` をブラウザで開くと表示できます。

## キャンプ場サイトの作り方（camp-src）

キャンプ場サイトは [Astro](https://astro.build/) で作っています。ページの共通部分（ヘッダー・フッター）を1か所にまとめ、料金や区画の情報は `src/data/camp.js` だけを直せば全ページに反映されます。

```
cd camp-src
npm install      # 初回だけ
npm run dev      # 編集しながら確認（http://localhost:4321/test1/works/camp/）
npm run build    # works/camp/ に公開用ファイルを書き出す
```

| 場所 | 役割 |
| --- | --- |
| `src/pages/` | 各ページ（ファイルの場所がそのままURLになる） |
| `src/data/camp.js` | 施設情報・サイトの種類・料金・オプション・お知らせ・FAQ |
| `src/lib/booking.js` | 空き状況・料金計算・キャンセル料の計算 |
| `src/scripts/store.js` | 会員・予約の保存（いまはブラウザ内。Supabase などのデータベースに置き換える場所） |
| `public/images/` | 写真を入れる場所（ファイル名は `IMAGE-PROMPTS.md` を参照） |

画像を追加するときは、`IMAGE-PROMPTS.md` のプロンプトで画像生成AIを使い、指定のファイル名で `public/images/` に入れて `npm run build` を実行します。

## あとで直す場所（仮の文言）

事業者名・連絡先などはまだ決まっていないため、仮の文言を入れています。
`index.html` の中で次の印を検索すると、直す場所がすべて見つかります。

- `TODO(仮)` … HTMLコメント（ブラウザには表示されません）
- `【仮】` … 画面に表示される仮の文言

## GitHub Pages の公開設定

1. この変更を `main` ブランチに取り込む（プルリクエストをマージ）
2. リポジトリを公開（Public）にする … 無料プランでは private リポジトリを Pages で公開できません  
   Settings → General → 一番下の「Danger Zone」→ Change repository visibility
3. Settings → Pages → 「Build and deployment」で
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)** を選んで Save
4. 1〜2分待ってから、上の公開URLを開いて表示を確認する

## 公開前チェック（実施済み）

- ページ内リンク 16個すべて飛び先あり（リンク切れ 0）
- `style1.css` の読み込み OK、エラー 0
- HTMLタグの閉じ忘れ 0、id の重複 0
- PC幅（1280px）・スマホ幅（375px / iPhone 13）で横はみ出しなし
- 仮の文言が残っている：`【仮】` 14か所、`TODO(仮)` 5か所 → 内容が決まったら差し替え
