// 画面まわりの小さな共通処理
import { u } from '../lib/url.js';
import { currentUser } from './store.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const param = (k) => new URLSearchParams(location.search).get(k);

// ログイン後に戻る先。サイト内のパスだけを許可する（外部サイトへ飛ばされないように）
export function safeNext(fallback = 'mypage/') {
  const n = param('next');
  const base = u('');
  return n && n.startsWith(base) && !n.startsWith('//') ? n : u(fallback);
}

// ログインが必要なページで呼ぶ。未ログインならログイン画面へ
export function requireLogin() {
  const me = currentUser();
  if (!me) {
    location.replace(u('member/login/') + '?next=' + encodeURIComponent(location.pathname + location.search));
    return null;
  }
  return me;
}

// 入力欄のエラー表示（aria-invalid と aria-describedby でスクリーンリーダーにも伝える）
export function setFieldError(input, message) {
  const id = input.id + '-error';
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('p');
    el.id = id;
    el.className = 'error';
    (input.closest('.field') || input.parentElement).appendChild(el);
  }
  el.textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  const ids = new Set((input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
  message ? ids.add(id) : ids.delete(id);
  input.setAttribute('aria-describedby', [...ids].join(' '));
}

// rules: { 要素ID: (値, form) => エラー文 or '' }
export function validate(form, rules) {
  let first = null;
  for (const [id, rule] of Object.entries(rules)) {
    const input = form.querySelector('#' + id);
    if (!input) continue;
    const value = input.type === 'checkbox' ? input.checked : input.value.trim();
    const msg = rule(value, form);
    setFieldError(input, msg);
    if (msg && !first) first = input;
  }
  if (first) first.focus();
  return !first;
}

export function liveValidate(form, rules) {
  for (const [id, rule] of Object.entries(rules)) {
    const input = form.querySelector('#' + id);
    if (!input) continue;
    const check = () => setFieldError(input, rule(input.type === 'checkbox' ? input.checked : input.value.trim(), form));
    // 入力を終えて次の欄へ移ったときにチェック（未入力のまま通過しただけなら何もしない）
    input.addEventListener('blur', () => {
      if (input.type === 'checkbox' || (input.getAttribute('aria-invalid') === null && !input.value)) return;
      check();
    });
    // エラー表示中は、直した瞬間にエラーを消す（クリック時にレイアウトがずれて押し間違えるのを防ぐ）
    input.addEventListener(input.type === 'checkbox' ? 'change' : 'input', () => {
      if (input.getAttribute('aria-invalid') === 'true') check();
    });
  }
}

export const R = {
  required: (label) => (v) => (v ? '' : `${label}を入力してください。`),
  email: (v) => (!v ? 'メールアドレスを入力してください。' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'メールアドレスの形式が正しくありません。'),
  tel: (v) => (!v ? '電話番号を入力してください。' : /^0\d{1,4}-?\d{1,4}-?\d{3,4}$/.test(v) ? '' : '電話番号は 090-1234-5678 のように入力してください。'),
  kana: (v) => (!v ? 'ふりがなを入力してください。' : /^[ぁ-んー\s　]+$/.test(v) ? '' : 'ふりがなはひらがなで入力してください。'),
  zip: (v) => (!v || /^\d{3}-?\d{4}$/.test(v) ? '' : '郵便番号は 123-4567 のように入力してください。'),
};

// パスワードの表示・非表示ボタン
export function bindPasswordToggles(root = document) {
  $$('[data-pw-toggle]', root).forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.pwToggle);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.textContent = show ? '隠す' : '表示';
      btn.setAttribute('aria-pressed', String(show));
    });
  });
}

// 画面（ビュー）の切り替え。data-view="名前" の要素を1つだけ表示する
export function showView(name) {
  $$('[data-view]').forEach((v) => { v.hidden = v.dataset.view !== name; });
  const steps = $$('.steps li');
  const order = $$('[data-view]').map((v) => v.dataset.view);
  const idx = order.indexOf(name);
  steps.forEach((li, i) => {
    li.className = i < idx ? 'is-done' : i === idx ? 'is-current' : '';
    li.toggleAttribute('aria-current', i === idx);
  });
  window.scrollTo({ top: 0 });
  const heading = $(`[data-view="${name}"] h2`);
  if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
}

export function busy(button, on, text) {
  if (on) { button.dataset.label = button.textContent; button.textContent = text || '処理中…'; }
  else if (button.dataset.label) button.textContent = button.dataset.label;
  button.disabled = on;
}
