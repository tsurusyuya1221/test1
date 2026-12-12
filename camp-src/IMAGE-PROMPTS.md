# キャンプ場サイト用 画像プロンプト集

瑠璃ヶ森キャンプフィールド（架空）の写真を、画像生成AIで作るためのプロンプトです。
下の英語プロンプトをそのままコピーして、画像生成AIに貼り付けてください（英語のほうが意図どおりに出やすいです）。

## 使い方

1. 下のおすすめAIのどれかを開く
2. 各画像の「プロンプト」をコピーして貼り付け、生成する
3. ダウンロードした画像を `camp-src/incoming/` に入れ、`camp-src` で `npm run images` を実行する（名前付け・縮小・WebP変換・配置・ビルドを自動で行います。くわしくは「第2弾」の手順）
4. 画像がある場所は自動で写真に切り替わり、ない場所はイラストのまま表示されます

## おすすめの無料AI

| AI | 無料で使える範囲 | ひとこと |
| --- | --- | --- |
| **Google Gemini**（gemini.google.com） | 無料アカウントで1日に数枚〜 | 日本語の指示でも通じやすい。写真のリアルさが高い。いちばんのおすすめ |
| **Microsoft Designer / Bing Image Creator** | Microsoftアカウントで無料 | 手軽。縦横比の指定がしやすい |
| **Adobe Firefly**（firefly.adobe.com） | 毎月の無料クレジットあり | 商用利用を前提に作られている。実案件で使うならこれが安心 |
| **ChatGPT**（無料プラン） | 1日に数枚まで | 細かい修正の指示（「もう少し暗く」など）が通じやすい |

※ 無料枠の回数や条件は時期によって変わります。最新の条件は各サービスで確認してください。

## 共通の注意

- **文字やロゴは入れない**指示を入れています。AIが作る文字は崩れやすいため、文字はサイト側で載せます
- 人物は後ろ姿や遠景にしています。AIの顔は不自然になりやすく、実在の人に似てしまうリスクもあるためです
- 横長の画像は **16:9**、カード用は **4:3** で作ってください。AIに比率を指定する欄がなければ、プロンプト末尾の指定で伝わります
- 保存形式は JPG か WebP。ファイルが 1MB を超える場合は、[Squoosh](https://squoosh.app/) などで圧縮してください（表示が速くなります）

---

## 1. メインビジュアル（ファーストビュー）

- ファイル名：`hero.jpg`
- 比率：16:9（横長）
- 使う場所：ページ最上部の背景

**プロンプト**

```
A serene lakeside campsite at night in the Japanese highlands, a single warmly glowing canvas tent beside a calm lake, a small campfire, larch forest silhouettes and distant mountains, the Milky Way clearly visible across a deep blue starry sky, the lake reflecting the stars, quiet and peaceful mood, realistic photograph, wide-angle lens, long exposure, natural colors, no people, no text, no logos, 16:9 aspect ratio
```

日本語の意味：日本の高原にある湖畔のキャンプ場の夜。湖のほとりに暖かく光るテントが1張り、小さな焚き火、カラマツ林と遠くの山のシルエット、天の川がはっきり見える星空、湖面に星が映る。静かで落ち着いた雰囲気のリアルな写真。

---

## 2. Aエリア：湖畔プレミアムサイト

- ファイル名：`site-a.jpg`
- 比率：4:3
- 使う場所：サイト紹介のカード

**プロンプト**

```
A spacious premium campsite pitch right on the shore of a clear mountain lake in Japan, a large modern tent and a tarp with camping chairs facing the water, early morning mist rising from the lake surface, soft golden sunlight, larch trees, realistic photograph, natural colors, no people, no text, 4:3 aspect ratio
```

---

## 3. Bエリア：森のオートサイト（電源付き）

- ファイル名：`site-b.jpg`
- 比率：4:3
- 使う場所：サイト紹介のカード

**プロンプト**

```
An auto-camping site in a sunlit larch forest in Japan, an SUV parked next to a dome tent and a tarp, a small outdoor power outlet post at the edge of the pitch, dappled sunlight through the trees, cozy camping table setup, realistic photograph, natural colors, no people, no text, no logos, 4:3 aspect ratio
```

---

## 4. Cエリア：芝生のテントサイト

- ファイル名：`site-c.jpg`
- 比率：4:3
- 使う場所：サイト紹介のカード

**プロンプト**

```
A wide open green lawn campsite in the Japanese highlands on a clear summer afternoon, a few small tents spaced far apart, a solo camper's compact tent and a wooden cart in the foreground, blue sky with soft clouds, mountains in the background, realistic photograph, bright and fresh, no text, 4:3 aspect ratio
```

---

## 5. Dエリア：グランピングドーム

- ファイル名：`site-d.jpg`
- 比率：4:3
- 使う場所：サイト紹介のカード

**プロンプト**

```
A luxurious white glamping dome tent on a wooden deck by a lake at dusk, warm lights glowing from inside, a cozy bed visible through the window, string lights and a barbecue grill on the deck, purple and orange twilight sky, realistic photograph, inviting atmosphere, no people, no text, no logos, 4:3 aspect ratio
```

---

## 6. アクティビティ：カヌー

- ファイル名：`activity-canoe.jpg`
- 比率：4:3
- 使う場所：アクティビティ紹介

**プロンプト**

```
A red canoe gliding on a calm misty lake in the early morning, two people seen from behind paddling, surrounded by autumn larch forest and mountains, reflections on the water, realistic photograph, peaceful, no text, 4:3 aspect ratio
```

---

## 7. アクティビティ：焚き火

- ファイル名：`activity-fire.jpg`
- 比率：4:3
- 使う場所：アクティビティ紹介

**プロンプト**

```
A close-up of a campfire burning in a stainless steel fire pit at night, sparks rising, a cast iron pot and mugs on a wooden table nearby, warm orange light on the ground, dark forest background with a few stars, realistic photograph, cozy mood, no people, no text, 4:3 aspect ratio
```

---

## 8. アクティビティ：星空

- ファイル名：`activity-stars.jpg`
- 比率：4:3
- 使う場所：アクティビティ紹介

**プロンプト**

```
Silhouettes of a family seen from behind, sitting on camping chairs and looking up at a spectacular Milky Way over a lake, a faint glow from a tent lantern, astrophotography, realistic photograph, deep blue night sky, no text, 4:3 aspect ratio
```

---

## 9. 管理棟・売店

- ファイル名：`facility.jpg`
- 比率：4:3
- 使う場所：場内の設備

**プロンプト**

```
A small wooden log-style reception building and camp shop at a campsite in a Japanese forest, warm lights in the windows, firewood stacked by the entrance, a few outdoor benches, late afternoon light, realistic photograph, welcoming, no readable signs, no text, no logos, 4:3 aspect ratio
```

---

## 第2弾：設備・区画・眺めの写真（11枚）

予約する人が気にする「トイレ・炊事場・駐車場」「1区画の広さ・雰囲気」「区画からの眺め」の写真です。
まだ無い画像は、イラストか近い写真で代わりに表示しています。入れればそのまま差し替わります。

### いちばんラクな手順（名前の付け替えなし）

1. Geminiで**新しいチャット**を開き、下の「まとめて貼るプロンプト」をそのまま貼って送る
2. 1枚ずつ出てくるので、**上から順番に**ダウンロードする（「次」と送ると次の1枚が出ます）
3. ダウンロードした画像をまとめて `camp-src/incoming/` フォルダに入れる（フォルダが無ければ作る）
4. ターミナルで `camp-src` に移動して `npm run images` を実行  
   → ダウンロードした順に正しいファイル名を付け、縮小・WebP変換して `public/images/` に保存し、ビルドまで自動で行います
5. Claudeに「画像を入れたのでコミットして」と伝える

※ 正しいファイル名（例：`facility-toilet.png`）を付けた画像は、順番に関係なくその名前で入ります。

### まとめて貼るプロンプト（Geminiにそのまま貼る）

```
これからキャンプ場の紹介サイト用の写真を11枚作ってください。1回の返信で1枚ずつ、番号順に生成し、私が「次」と送ったら次の画像に進んでください。
共通ルール：日本の長野の高原にある湖畔のキャンプ場（カラマツ林・芝生・湖・遠くの山）。リアルな写真、自然な色、文字・看板・ロゴは入れない、人物は入れないか後ろ姿の遠景のみ。比率は指定がなければ4:3。

1. facility-parking：舗装されたきれいなキャンプ場の駐車場。白い区画線、数台の車（ロゴなし）、周りにカラマツ林、奥に木造の管理棟、晴れた午前。
2. facility-toilet：キャンプ場の小さな木造トイレ棟の外観。清潔感があり、入口に足元灯、周りは芝生と木、夕方のやわらかい光。
3. facility-kitchen：屋根付きの木造の炊事棟。ステンレスのシンクが横に並び、蛇口からお湯の湯気、まな板を置ける作業台、清潔で明るい、背景に森。
4. facility-shower：キャンプ場の管理棟の中の、清潔な個室シャワールーム。木の壁と白いタイル、シャンプーのボトル（ラベルなし）、明るい照明。
5. plot-a：湖のほとりにある10m×10mの芝生の区画を少し高い位置から見た写真。区画の四隅に低い木の杭とロープ、中にテントとタープとチェア、隣の区画のテントが6mほど離れて見える。朝。
6. plot-b：カラマツ林の中の8m×8mの砂利のオートキャンプ区画。区画に横付けしたSUV（ロゴなし）、ドームテント、電源ポスト、木の杭で区切られ、隣の区画が木の間に見える。木漏れ日。
7. plot-c：広い芝生広場にある6m×7mの小さなテント区画。木の杭で区切られ、ソロ用の小さなテント1張りとチェア、隣の区画とは10mほど離れている。晴れた昼。
8. view-a：湖畔の区画のテントの入口から見た眺め。正面に静かな湖と対岸の森と山、朝霧、手前にチェアとコーヒーカップ。16:9。
9. view-b：森の区画から見た眺め。高いカラマツの幹の間から、少しだけ湖がきらきら見える。手前にランタンを吊るした木。16:9。
10. view-c：芝生の区画から見た眺め。広い芝生と、その先に北の山並み、大きな青空。手前に小さなテントの端。16:9。
11. view-d：グランピングドームのウッドデッキから見た夕暮れの湖。デッキの手すりとチェア、湖に映る夕焼け。16:9。
```

### 1枚ずつ作るとき（英語プロンプト）

| ファイル名 | 使う場所 | プロンプト |
| --- | --- | --- |
| `facility-parking` | 設備ページ | `A clean paved parking lot at a Japanese highland campsite, white parking lines, a few cars without logos, larch forest around, a small log reception building in the back, sunny morning, realistic photograph, no text, 4:3` |
| `facility-toilet` | 設備ページ | `Exterior of a small clean wooden restroom building at a campsite in a Japanese forest, footlights at the entrance, lawn and trees around, soft evening light, realistic photograph, no signs, no text, 4:3` |
| `facility-kitchen` | 設備ページ | `A covered wooden outdoor camp kitchen with a row of stainless steel sinks, steam from hot water taps, clean wooden counters, bright, forest background, realistic photograph, no text, 4:3` |
| `facility-shower` | 設備ページ | `A clean private shower room inside a campsite lodge, wooden walls and white tiles, unlabeled shampoo bottles, bright warm lighting, realistic photograph, no text, 4:3` |
| `plot-a` | 区画ページ（Aエリア） | `Slightly elevated view of a 10 by 10 meter lawn campsite pitch on a lakeshore, low wooden stakes and rope marking the corners, a tent, tarp and chairs inside, the neighboring pitch about 6 meters away, morning, realistic photograph, no people, no text, 4:3` |
| `plot-b` | 区画ページ（Bエリア） | `An 8 by 8 meter gravel auto-camping pitch in a larch forest, an SUV without logos parked beside a dome tent, a small electric hookup post, wooden stakes marking the pitch, neighboring pitch visible between trees, dappled sunlight, realistic photograph, no people, no text, 4:3` |
| `plot-c` | 区画ページ（Cエリア） | `A small 6 by 7 meter tent pitch on a wide lawn, marked with wooden stakes, one small solo tent and a chair, the next pitch about 10 meters away, sunny midday, realistic photograph, no people, no text, 4:3` |
| `view-a` | 区画ページ（眺め） | `View from a tent entrance on a lakeside campsite, calm lake, forest and mountains on the far shore, morning mist, a camping chair and coffee mug in the foreground, realistic photograph, no people, no text, 16:9` |
| `view-b` | 区画ページ（眺め） | `View from a forest campsite, glimpses of a sparkling lake between tall larch trunks, a lantern hanging on a tree in the foreground, realistic photograph, no people, no text, 16:9` |
| `view-c` | 区画ページ（眺め） | `View from a lawn campsite, wide green lawn leading to northern mountains under a big blue sky, the edge of a small tent in the foreground, realistic photograph, no people, no text, 16:9` |
| `view-d` | 区画ページ（眺め） | `View from the wooden deck of a glamping dome at dusk, deck railing and chairs, sunset reflected on a calm lake, realistic photograph, no people, no text, 16:9` |

### 画像の自動生成について（調べた結果）

- Claude Code から Canva の画像生成も試しましたが、取り出せるのが**小さなサムネイル（約200px）だけ**で、サイトに使える大きさにできませんでした（試作したデザイン1件・画像1件がCanvaアカウントに残っています。不要なら削除してください）
- 無料の画像生成サービスは、透かし（ウォーターマーク）が入る・画質が低いため不採用にしました
- 完全自動にするなら **Gemini API（Imagen）のAPIキー**を用意してもらえれば、「プロンプト → 生成 → 縮小 → 配置 → ビルド」を1コマンドにできます（有料・1枚数円程度。詳しくは README の「今後の流れ」）

---

## うまくいかないときの直し方（追加の指示）

- 写真っぽくない → `ultra realistic, shot on a full-frame camera, 35mm lens` を足す
- 明るすぎる・暗すぎる → `slightly darker` / `brighter exposure` を足す
- 日本らしくない → `in Nagano, Japan` のように具体的な地名を足す
- 文字が出てしまう → `absolutely no text, no letters, no signs` を足す
