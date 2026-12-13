// 学習版：会員まわりを Supabase Auth で本当に動かす
//
// 画面からは store.js の関数を呼ぶだけ。store.js が学習版のときだけこのファイルを読み込む。
// ここでやっていること（Supabase がサーバー側で代わりにやってくれること）
//   - 会員の保存（auth.users テーブル）とパスワードの安全な保存
//   - 確認コード（ワンタイムパスワード）の発行とメール送信
//   - ログイン状態（アクセストークン）の発行と自動更新

import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_KEY, AUTH_STORAGE_KEY } from '../lib/mode.js';

export const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { storageKey: AUTH_STORAGE_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
});

const PENDING = { signup: 'rurigamori-live:pendingSignup', reset: 'rurigamori-live:pendingReset' };
const ss = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* noop */ } },
};

// Supabase のユーザー情報を、画面で使う形に変換する
export const toUser = (u) => u && ({
  id: u.id,
  email: u.email,
  ...(u.user_metadata || {}),
  createdAt: u.created_at,
});

// Supabase のエラーを日本語のメッセージにする
function jp(error) {
  const code = error?.code || '';
  const status = error?.status;
  const map = {
    invalid_credentials: 'メールアドレスまたはパスワードが正しくありません。',
    email_not_confirmed: 'メールアドレスの確認がまだ済んでいません。会員登録の画面で確認コードを入力してください。',
    otp_expired: '確認コードが正しくないか、有効期限が切れています。',
    user_already_exists: 'このメールアドレスはすでに登録されています。ログインしてください。',
    email_exists: 'このメールアドレスはすでに登録されています。ログインしてください。',
    weak_password: 'パスワードが弱すぎます。8文字以上で、英字と数字を両方含めてください。',
    same_password: '今と同じパスワードには変更できません。',
    over_email_send_rate_limit: 'メールの送信回数の上限に達しました。しばらく（1時間ほど）待ってからお試しください。',
    over_request_rate_limit: '短時間に操作が集中しました。少し待ってからお試しください。',
    email_address_invalid: 'このメールアドレスは使えません。別のアドレスでお試しください。',
  };
  if (map[code]) return new Error(map[code]);
  if (status === 429) return new Error(map.over_email_send_rate_limit);
  if (!navigator.onLine) return new Error('インターネットに接続されていません。');
  return new Error('処理に失敗しました。時間をおいてもう一度お試しください。（' + (error?.message || '不明なエラー') + '）');
}
const must = ({ data, error }) => { if (error) throw jp(error); return data; };

// 起動時：保存されたログイン状態を確認し、期限切れなら自動で更新する
export async function init() {
  await sb.auth.getSession();
}

export async function startSignup(form) {
  const email = form.email.trim().toLowerCase();
  const data = must(await sb.auth.signUp({
    email,
    password: form.password,
    options: {
      // 名前などの会員情報は user_metadata に入れておく
      data: { name: form.name.trim(), kana: form.kana.trim(), tel: form.tel.trim(), zip: form.zip.trim(), address: form.address.trim() },
      emailRedirectTo: location.origin + location.pathname.replace(/member\/register\/.*$/, ''),
    },
  }));
  // すでに登録済みのアドレスの場合、Supabase はエラーにせず「空のユーザー」を返す（登録の有無を他人に知られないため）
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    throw new Error('このメールアドレスはすでに登録されています。ログインするか、パスワード再設定をご利用ください。');
  }
  ss.set(PENDING.signup, { email });
  return { email, code: null };
}

export const pendingSignup = () => {
  const p = ss.get(PENDING.signup);
  return p && { email: p.email, code: null };
};

export async function verifySignup(code) {
  const p = ss.get(PENDING.signup);
  if (!p) throw new Error('登録の手続きが見つかりません。最初からやり直してください。');
  const data = must(await sb.auth.verifyOtp({ email: p.email, token: code.trim(), type: 'email' }));
  ss.set(PENDING.signup, null);
  return toUser(data.user);
}

export async function login(email, password) {
  const data = must(await sb.auth.signInWithPassword({ email: email.trim().toLowerCase(), password }));
  return toUser(data.user);
}

export async function logout() {
  await sb.auth.signOut();
  return true;
}

export async function updateProfile(changes) {
  const data = must(await sb.auth.updateUser({ data: changes }));
  return toUser(data.user);
}

export async function changePassword(email, current, next) {
  // 本人確認のため、今のパスワードでもう一度ログインしてから変更する
  const { error } = await sb.auth.signInWithPassword({ email, password: current });
  if (error) throw new Error(error.code === 'invalid_credentials' ? '現在のパスワードが正しくありません。' : jp(error).message);
  must(await sb.auth.updateUser({ password: next }));
  return true;
}

// 退会：ブラウザからは会員を消せない（消せたら危険）ので、Supabase 側に用意した
// 「自分自身だけを消せる関数」（delete_user）を呼ぶ。SQL は SUPABASE.md を参照
export async function deleteAccount() {
  const { error } = await sb.rpc('delete_user');
  if (error) {
    if (error.code === 'PGRST202' || /function/i.test(error.message || '')) {
      throw new Error('退会の機能がまだ準備できていません（Supabase 側に delete_user 関数を作る必要があります）。');
    }
    throw jp(error);
  }
  await sb.auth.signOut();
  return true;
}

export async function requestReset(email) {
  const e = email.trim().toLowerCase();
  must(await sb.auth.resetPasswordForEmail(e));
  ss.set(PENDING.reset, { email: e });
  return { email: e, code: null };
}

export async function resetPassword(code, next) {
  const p = ss.get(PENDING.reset);
  if (!p) throw new Error('手続きが見つかりません。メールアドレスの入力からやり直してください。');
  must(await sb.auth.verifyOtp({ email: p.email, token: code.trim(), type: 'recovery' }));
  must(await sb.auth.updateUser({ password: next }));
  await sb.auth.signOut(); // 新しいパスワードでログインし直してもらう
  ss.set(PENDING.reset, null);
  return true;
}
