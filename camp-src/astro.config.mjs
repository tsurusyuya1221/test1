// 瑠璃ヶ森キャンプフィールド（架空）— 制作サンプル
// ビルド結果はリポジトリの works/camp/ に出力し、GitHub Pages でそのまま公開する
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tsurusyuya1221.github.io',
  base: '/test1/works/camp/',
  outDir: '../works/camp',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
