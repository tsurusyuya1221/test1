// ビルド後、公開に不要なファイルを取り除く
import fs from 'node:fs';
for (const f of ['content-assets.mjs', 'content-modules.mjs']) {
  fs.rmSync(new URL(`../../works/camp/${f}`, import.meta.url), { force: true });
}
