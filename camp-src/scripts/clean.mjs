// ビルド後、公開に不要なファイルを取り除く（引数：出力先フォルダ名 camp / camp-live）
import fs from 'node:fs';
const dir = process.argv[2] || 'camp';
for (const f of ['content-assets.mjs', 'content-modules.mjs']) {
  fs.rmSync(new URL(`../../works/${dir}/${f}`, import.meta.url), { force: true });
}
