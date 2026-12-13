// 瑠璃ヶ森キャンプフィールド（架空）— 制作サンプル
// ビルド結果はリポジトリの works/camp/ に出力し、GitHub Pages でそのまま公開する
// PUBLIC_AUTH=supabase のときは学習版（Supabase で本物の会員登録）を works/camp-live/ に出力する
import { defineConfig } from 'astro/config';

const DIR = process.env.PUBLIC_AUTH === 'supabase' ? 'camp-live' : 'camp';

export default defineConfig({
  site: 'https://tsurusyuya1221.github.io',
  base: `/test1/works/${DIR}/`,
  outDir: `../works/${DIR}`,
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
