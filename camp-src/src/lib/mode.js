// どちらの版を作るかの切り替え
//
// - 公開版（デモ）：会員・予約はすべてブラウザの中だけで動く。確認コードは画面に表示する
// - 学習版（Supabase）：会員登録・ログイン・パスワード再設定を Supabase Auth で本当に行う。
//   確認コードは登録したメールアドレスに届く。予約はこれまでどおりブラウザ内に保存する
//
// `PUBLIC_AUTH=supabase` を付けてビルドすると学習版になる（npm run build で両方作られる）

export const LIVE = import.meta.env.PUBLIC_AUTH === 'supabase';

// Supabase の接続先。どちらも「ブラウザに置いてよい」公開用の値（管理者用の secret キーは絶対に置かない）。
// データの守りは Supabase 側の RLS（行レベルセキュリティ）で行う
export const SUPABASE_URL = 'https://ewyvnpqsklvshvlgriji.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_7QDOsTNvPslqeJBJion-9Q_X1y1A6jo';

// ログイン状態（セッション）を保存する場所の名前
export const AUTH_STORAGE_KEY = 'rurigamori-live-auth';
