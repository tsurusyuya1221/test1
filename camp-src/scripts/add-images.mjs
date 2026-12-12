// 生成した画像をサイトに入れるための補助スクリプト
//
// 使い方:
//   1. camp-src/incoming/ フォルダに画像を入れる（jpg / png / webp）
//   2. camp-src で  npm run images  を実行
//   3. 横幅1600pxまでに縮小・WebPに変換して public/images/ に保存し、そのままビルドまで行う
//
// ファイル名の決め方:
//   - 「facility-toilet.png」のように正しい名前が付いていれば、その名前で入れる
//   - 名前が「Gemini_Generated_Image_xxx.png」のままの画像は、IMAGE-PROMPTS.md の
//     「第2弾」の順番（下の ORDER）で、ダウンロードした順（古い順）に名前を割り当てる
//     → Geminiで上から順に作って、順番どおりにダウンロードすれば名前を変えなくてよい
//   - 割り当て結果は画面に表示されるので、違っていたら incoming/ で名前を直して再実行
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import sharp from 'sharp';

const ORDER = [
  'facility-parking', 'facility-toilet', 'facility-kitchen', 'facility-shower',
  'plot-a', 'plot-b', 'plot-c',
  'view-a', 'view-b', 'view-c', 'view-d',
];
const KNOWN = new Set([...ORDER, 'hero', 'site-a', 'site-b', 'site-c', 'site-d', 'activity-canoe', 'activity-fire', 'activity-stars', 'facility']);

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const inDir = path.join(root, 'incoming');
const outDir = path.join(root, 'public', 'images');
const doneDir = path.join(inDir, 'done');
fs.mkdirSync(inDir, { recursive: true });

const files = fs.readdirSync(inDir)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .map((f) => ({ f, base: path.parse(f).name.toLowerCase(), mtime: fs.statSync(path.join(inDir, f)).mtimeMs }));

if (!files.length) {
  console.log(`incoming/ に画像がありません。生成した画像を ${inDir} に入れてから実行してください。`);
  process.exit(0);
}

const named = files.filter((x) => KNOWN.has(x.base));
const unnamed = files.filter((x) => !KNOWN.has(x.base)).sort((a, b) => a.mtime - b.mtime);
const taken = new Set(named.map((x) => x.base));
const free = ORDER.filter((n) => !taken.has(n) && !fs.existsSync(path.join(outDir, `${n}.webp`)));
unnamed.forEach((x, i) => { x.target = free[i]; });
named.forEach((x) => { x.target = x.base; });

fs.mkdirSync(doneDir, { recursive: true });
for (const x of [...named, ...unnamed]) {
  if (!x.target) { console.log(`- ${x.f}: 割り当てる名前が残っていないのでスキップ（名前を付けて再実行してください）`); continue; }
  const src = path.join(inDir, x.f);
  const dest = path.join(outDir, `${x.target}.webp`);
  await sharp(src).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
  fs.renameSync(src, path.join(doneDir, x.f));
  console.log(`✓ ${x.f}  →  public/images/${x.target}.webp  (${Math.round(fs.statSync(dest).size / 1024)}KB)`);
}

const missing = ORDER.filter((n) => !fs.existsSync(path.join(outDir, `${n}.webp`)));
console.log(missing.length ? `\nまだ無い画像（イラスト・代わりの写真で表示中）: ${missing.join(', ')}` : '\n第2弾の画像はすべてそろいました。');
console.log('\nビルドします…');
execSync('npm run build', { cwd: root, stdio: 'inherit' });
