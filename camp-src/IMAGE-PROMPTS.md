# キャンプ場サイト用 画像プロンプト集

瑠璃ヶ森キャンプフィールド（架空）の写真を、画像生成AIで作るためのプロンプトです。
下の英語プロンプトをそのままコピーして、画像生成AIに貼り付けてください（英語のほうが意図どおりに出やすいです）。

## 使い方

1. 下のおすすめAIのどれかを開く
2. 各画像の「プロンプト」をコピーして貼り付け、生成する
3. 気に入った1枚をダウンロードし、**指定のファイル名**に変えて`camp-src/public/images/` フォルダに入れ、`camp-src` で `npm run build` を実行する（画像がある場所は自動で写真に切り替わり、ない場所はイラストのまま表示されます）
4. 全部そろったら、サイトに組み込みます（Claudeに「画像を入れたので組み込んで」と伝えてください）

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

## うまくいかないときの直し方（追加の指示）

- 写真っぽくない → `ultra realistic, shot on a full-frame camera, 35mm lens` を足す
- 明るすぎる・暗すぎる → `slightly darker` / `brighter exposure` を足す
- 日本らしくない → `in Nagano, Japan` のように具体的な地名を足す
- 文字が出てしまう → `absolutely no text, no letters, no signs` を足す
