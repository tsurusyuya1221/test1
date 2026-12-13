// データの保存・読み出しをまとめたファイル（いまはブラウザの localStorage に保存）
//
// 実運用ではここをデータベース（Supabase など）への通信に置き換える。
// 画面側はこのファイルの関数だけを呼ぶので、差し替えても画面のコードはほぼ変わらない。
// どの関数も Promise を返す形にしてあるのは、通信に置き換えたときと使い方を揃えるため。

import { calcPrice, freePlots, toISO } from '../lib/booking.js';
import { LIVE, AUTH_STORAGE_KEY } from '../lib/mode.js';

// 学習版（Supabase）のときだけ、会員まわりを auth-live.js に任せる。
// 公開版のビルドではこの読み込み自体が消えるので、Supabase のプログラムは含まれない
const live = LIVE ? () => import('./auth-live.js') : null;
if (LIVE && typeof window !== 'undefined') live().then((m) => m.init()).catch(() => {});

const NS = LIVE ? 'rurigamori-live:' : 'rurigamori:'; // 公開版と学習版でデータを混ぜない
const KEY = {
  users: 'rurigamori:users',
  session: 'rurigamori:session',
  reservations: NS + 'reservations',
  pendingSignup: 'rurigamori:pendingSignup',
  pendingReset: 'rurigamori:pendingReset',
  draft: NS + 'draft',
  contact: NS + 'contact',
};

// ---------- 保存の土台（プライベートブラウズ等で使えなくても落ちないようにする） ----------
const memory = {};
function read(key, fallback, storage = 'local') {
  try {
    const s = storage === 'local' ? localStorage : sessionStorage;
    const v = s.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return key in memory ? memory[key] : fallback;
  }
}
function write(key, value, storage = 'local') {
  memory[key] = value;
  try {
    const s = storage === 'local' ? localStorage : sessionStorage;
    if (value === null) s.removeItem(key);
    else s.setItem(key, JSON.stringify(value));
  } catch (e) { /* 保存できない環境ではメモリ上だけで動かす */ }
}

const delay = (v) => new Promise((r) => setTimeout(() => r(v), 250)); // 通信しているように少し待つ
const fail = (message) => Promise.reject(new Error(message));
const randomId = (prefix, len = 8) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  const a = new Uint32Array(len);
  crypto.getRandomValues(a);
  a.forEach((n) => { s += chars[n % chars.length]; });
  return prefix + s;
};
const code6 = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');

// パスワードはそのまま保存せず、ソルト付きでハッシュ化して保存する
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + ':' + password);
  if (crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 0; // 安全でない環境（http）向けの予備。本番では必ず https で動かす
  data.forEach((b) => { h = (h * 31 + b) >>> 0; });
  return 'weak-' + h.toString(16);
}

const users = () => read(KEY.users, []);
const publicUser = (u) => u && ({ id: u.id, email: u.email, name: u.name, kana: u.kana, tel: u.tel, zip: u.zip, address: u.address, createdAt: u.createdAt });

// ---------- 会員 ----------
export function validatePassword(pw) {
  if (pw.length < 8) return 'パスワードは8文字以上にしてください。';
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return 'パスワードは英字と数字を両方含めてください。';
  return '';
}

// 会員登録 1/2：入力内容を仮保存し、確認コードを発行（本来はメールで送る）
export async function startSignup(form) {
  if (LIVE) return (await live()).startSignup(form);
  const email = form.email.trim().toLowerCase();
  if (users().some((u) => u.email === email)) return fail('このメールアドレスはすでに登録されています。ログインしてください。');
  const pwErr = validatePassword(form.password);
  if (pwErr) return fail(pwErr);
  const salt = randomId('', 16);
  const pending = {
    email, salt,
    passHash: await hashPassword(form.password, salt),
    name: form.name.trim(), kana: form.kana.trim(), tel: form.tel.trim(),
    zip: form.zip.trim(), address: form.address.trim(),
    code: code6(), expires: Date.now() + 30 * 60 * 1000,
  };
  write(KEY.pendingSignup, pending, 'session');
  return delay({ email, code: pending.code });
}

export const pendingSignup = () => {
  if (LIVE) { try { const p = JSON.parse(sessionStorage.getItem('rurigamori-live:pendingSignup')); return p && { email: p.email, code: null }; } catch { return null; } }
  const p = read(KEY.pendingSignup, null, 'session');
  return p && { email: p.email, code: p.code };
};

// 会員登録 2/2：確認コードが合えば本登録してログイン状態にする
export async function verifySignup(code) {
  if (LIVE) return (await live()).verifySignup(code);
  const p = read(KEY.pendingSignup, null, 'session');
  if (!p) return fail('登録の手続きが見つかりません。最初からやり直してください。');
  if (Date.now() > p.expires) return fail('確認コードの有効期限が切れました。最初からやり直してください。');
  if (code.trim() !== p.code) return fail('確認コードが正しくありません。');
  const { code: _c, expires: _e, ...rest } = p;
  const user = { id: randomId('U'), ...rest, createdAt: new Date().toISOString() };
  write(KEY.users, [...users(), user]);
  write(KEY.pendingSignup, null, 'session');
  write(KEY.session, { userId: user.id, at: Date.now() });
  return delay(publicUser(user));
}

export async function login(email, password) {
  if (LIVE) return (await live()).login(email, password);
  const u = users().find((x) => x.email === email.trim().toLowerCase());
  if (!u || (await hashPassword(password, u.salt)) !== u.passHash) {
    return fail('メールアドレスまたはパスワードが正しくありません。');
  }
  write(KEY.session, { userId: u.id, at: Date.now() });
  return delay(publicUser(u));
}

export async function logout() {
  if (LIVE) return (await live()).logout();
  write(KEY.session, null);
  return delay(true);
}

// 学習版：Supabase が保存したログイン状態を、すぐ（同期的に）読み出す
function liveCurrentUser() {
  try {
    const s = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY));
    const u = s && (s.user || s.currentSession?.user);
    if (!u) return null;
    return { id: u.id, email: u.email, ...(u.user_metadata || {}), createdAt: u.created_at };
  } catch { return null; }
}

export function currentUser() {
  if (LIVE) return liveCurrentUser();
  const s = read(KEY.session, null);
  if (!s) return null;
  return publicUser(users().find((u) => u.id === s.userId)) || null;
}

export async function updateProfile(changes) {
  const me = currentUser();
  if (!me) return fail('ログインしてください。');
  if (LIVE) return (await live()).updateProfile(changes);
  const list = users().map((u) => (u.id === me.id ? { ...u, ...changes } : u));
  write(KEY.users, list);
  return delay(currentUser());
}

export async function changePassword(current, next) {
  const me = currentUser();
  if (LIVE) {
    if (!me) return fail('ログインしてください。');
    const err = validatePassword(next);
    if (err) return fail(err);
    return (await live()).changePassword(me.email, current, next);
  }
  const u = users().find((x) => x.id === me?.id);
  if (!u) return fail('ログインしてください。');
  if ((await hashPassword(current, u.salt)) !== u.passHash) return fail('現在のパスワードが正しくありません。');
  const err = validatePassword(next);
  if (err) return fail(err);
  const salt = randomId('', 16);
  const passHash = await hashPassword(next, salt);
  write(KEY.users, users().map((x) => (x.id === u.id ? { ...x, salt, passHash } : x)));
  return delay(true);
}

export async function deleteAccount() {
  const me = currentUser();
  if (!me) return fail('ログインしてください。');
  const active = myReservationsSync(me.id).filter((r) => r.status === 'confirmed' && r.checkin >= toISO(new Date()));
  if (active.length) return fail('今後のご予約が残っているため退会できません。先にキャンセルしてください。');
  if (LIVE) return (await live()).deleteAccount();
  write(KEY.users, users().filter((u) => u.id !== me.id));
  write(KEY.session, null);
  return delay(true);
}

// パスワード再設定：コード発行 → コード確認と新パスワード登録
export async function requestReset(email) {
  if (LIVE) return (await live()).requestReset(email);
  const e = email.trim().toLowerCase();
  const exists = users().some((u) => u.email === e);
  // 実運用では、登録の有無に関係なく同じ案内を出す（登録済みかどうかを他人に知られないため）
  const code = exists ? code6() : null;
  write(KEY.pendingReset, exists ? { email: e, code, expires: Date.now() + 30 * 60 * 1000 } : null, 'session');
  return delay({ email: e, code });
}

export async function resetPassword(code, next) {
  if (LIVE) {
    const err = validatePassword(next);
    if (err) return fail(err);
    return (await live()).resetPassword(code, next);
  }
  const p = read(KEY.pendingReset, null, 'session');
  if (!p || Date.now() > p.expires || code.trim() !== p.code) return fail('確認コードが正しくないか、有効期限が切れています。');
  const err = validatePassword(next);
  if (err) return fail(err);
  const salt = randomId('', 16);
  const passHash = await hashPassword(next, salt);
  write(KEY.users, users().map((u) => (u.email === p.email ? { ...u, salt, passHash } : u)));
  write(KEY.pendingReset, null, 'session');
  return delay(true);
}

// ---------- 予約 ----------
export const allReservationsSync = () => read(KEY.reservations, []);
const myReservationsSync = (userId) => allReservationsSync().filter((r) => r.userId === userId);

export function myReservations() {
  const me = currentUser();
  if (!me) return fail('ログインしてください。');
  return delay(myReservationsSync(me.id).sort((a, b) => (a.checkin < b.checkin ? -1 : 1)));
}

export function getReservation(id) {
  const me = currentUser();
  const r = allReservationsSync().find((x) => x.id === id);
  if (!me || !r || r.userId !== me.id) return fail('予約が見つかりません。');
  return delay(r);
}

// 予約確定：保存の直前にもう一度空きを確認し、二重予約を防ぐ
// （データベースに置き換えるときは、同じ区画・同じ日の予約を DB 側の制約でも弾く）
export async function createReservation(draft) {
  const me = currentUser();
  if (!me) return fail('ログインしてください。');
  const list = allReservationsSync();
  const free = freePlots(draft.type, draft.checkin, Number(draft.nights), list);
  if (!free.includes(draft.plot)) {
    return fail(`申し訳ありません。区画 ${draft.plot} はたった今ほかの方の予約が入りました。区画を選び直してください。`);
  }
  const { total, lines } = calcPrice(draft);
  const r = {
    id: randomId('RG-', 6),
    userId: me.id,
    type: draft.type, plot: draft.plot, checkin: draft.checkin, nights: Number(draft.nights),
    adults: Number(draft.adults), children: Number(draft.children), infants: Number(draft.infants || 0),
    car: draft.car || '', arrival: draft.arrival || '', note: draft.note || '',
    options: draft.options || {}, lines, total,
    status: 'confirmed', createdAt: new Date().toISOString(),
  };
  write(KEY.reservations, [...list, r]);
  write(KEY.draft, null, 'session');
  return delay(r);
}

export async function cancelReservation(id, fee) {
  const me = currentUser();
  const list = allReservationsSync();
  const r = list.find((x) => x.id === id);
  if (!me || !r || r.userId !== me.id) return fail('予約が見つかりません。');
  if (r.status !== 'confirmed') return fail('この予約はキャンセルできません。');
  write(KEY.reservations, list.map((x) => (x.id === id ? { ...x, status: 'cancelled', cancelFee: fee, cancelledAt: new Date().toISOString() } : x)));
  return delay(true);
}

// スタッフ用（管理画面）：ステータス変更
export function setReservationStatus(id, status) {
  write(KEY.reservations, allReservationsSync().map((x) => (x.id === id ? { ...x, status } : x)));
  return delay(true);
}
export const allUsersSync = () => (LIVE ? [currentUser()].filter(Boolean) : users().map(publicUser));

// ---------- 予約の途中データ（ページをまたいで持ち回る） ----------
export const getDraft = () => read(KEY.draft, null, 'session');
export const saveDraft = (d) => write(KEY.draft, d, 'session');

// ---------- お問い合わせ（いまは送信せず、完了ページの表示用に一時保存） ----------
// お問い合わせだけは Formspree 経由で制作者のメールに実際に届く
const CONTACT_ENDPOINT = 'https://formspree.io/f/mdezebdj';
export async function sendContact(form) {
  const receipt = { ...form, no: randomId('Q-', 6), at: new Date().toISOString() };
  const body = {
    _subject: `【キャンプ場】${form.kind}（${receipt.no}）`,
    _replyto: form.email,
    _gotcha: form.gotcha || '',
    受付番号: receipt.no,
    種類: form.kind,
    お名前: `${form.name}（${form.kana}）`,
    メールアドレス: form.email,
    電話番号: form.tel || '（未入力）',
    予約番号: form.resno || '（未入力）',
    内容: form.message,
  };
  let res;
  try {
    res = await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
  } catch {
    throw new Error('送信できませんでした。通信環境をご確認のうえ、もう一度お試しください。');
  }
  if (!res.ok) throw new Error('送信できませんでした。時間をおいてもう一度お試しください。');
  write(KEY.contact, receipt, 'session');
  return receipt;
}
export const lastContact = () => read(KEY.contact, null, 'session');
