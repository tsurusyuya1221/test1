// 予約まわりの共通ロジック（料金・空き状況・キャンセル料）
// ページのビルド時とブラウザ上の両方から使う
import { SITE_TYPES, siteById, plotsOf, HOLIDAYS, ENTRY_FEE, OPTIONS, CANCEL_POLICY, CAMP } from '../data/camp.js';

// ---------- 日付 ----------
export const pad = (n) => String(n).padStart(2, '0');
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromISO = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
export const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];
export const formatDate = (s) => {
  const d = typeof s === 'string' ? fromISO(s) : s;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${WEEK[d.getDay()]}）`;
};
export const yen = (n) => n.toLocaleString('ja-JP') + '円';

// 予約できる最終日（3か月先の月末ではなく、3か月後の同日まで）
export const lastBookableDate = () => {
  const t = today();
  return new Date(t.getFullYear(), t.getMonth() + CAMP.bookingMonthsAhead, t.getDate());
};

// 休日料金の夜か（土曜・祝前日）
export function isHolidayNight(date) {
  const d = typeof date === 'string' ? fromISO(date) : date;
  if (d.getDay() === 6) return true;
  return HOLIDAYS.includes(toISO(addDays(d, 1)));
}

// 冬季（12〜3月）に休業するサイトか
export function isClosed(typeId, date) {
  const t = siteById(typeId);
  const m = (typeof date === 'string' ? fromISO(date) : date).getMonth() + 1;
  return !!t.winterClosed && (m === 12 || m <= 3);
}

// ---------- 空き状況 ----------
// 他のお客さまの予約（デモ用の擬似データ）。日付と区画から毎回同じ結果になる
function seededTaken(plot, iso) {
  let h = 0;
  const key = plot + iso;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  const r = (h % 1000) / 1000;
  const d = fromISO(iso);
  const dow = d.getDay();
  let p = 0.12;
  if (dow === 6 || isHolidayNight(d)) p = 0.72;
  else if (dow === 5 || dow === 0) p = 0.35;
  if (plot.startsWith('A')) p += 0.08; // 湖畔は人気
  return r < p;
}

// reservations: 保存済みの予約一覧（キャンセル済みは除外して判定）
export function isPlotFree(plot, iso, reservations = [], ignoreId = null) {
  if (seededTaken(plot, iso)) return false;
  return !reservations.some(
    (r) => r.status !== 'cancelled' && r.id !== ignoreId && r.plot === plot && nightsOf(r).includes(iso)
  );
}

export const nightsOf = (r) => Array.from({ length: r.nights }, (_, i) => toISO(addDays(fromISO(r.checkin), i)));

export function freePlots(typeId, checkin, nights, reservations = []) {
  const dates = Array.from({ length: nights }, (_, i) => toISO(addDays(fromISO(checkin), i)));
  if (dates.some((d) => isClosed(typeId, d))) return [];
  return plotsOf(typeId).filter((p) => dates.every((d) => isPlotFree(p, d, reservations)));
}

// カレンダー用：その日の残り区画数と表示記号
export function dayStatus(typeId, iso, reservations = []) {
  const d = fromISO(iso);
  if (d < today() || d > lastBookableDate()) return { mark: '', state: 'out', left: 0 };
  if (isClosed(typeId, iso)) return { mark: '休', state: 'closed', left: 0 };
  const total = siteById(typeId).plots;
  const left = plotsOf(typeId).filter((p) => isPlotFree(p, iso, reservations)).length;
  if (left === 0) return { mark: '×', state: 'full', left };
  if (left <= Math.max(1, Math.floor(total * 0.25))) return { mark: '△', state: 'few', left };
  return { mark: '○', state: 'ok', left };
}

// ---------- 料金 ----------
// draft: { type, checkin, nights, adults, children, infants, options: {id: qty} }
export function calcPrice(draft) {
  const t = siteById(draft.type);
  const lines = [];
  let siteFee = 0;
  let holidayNights = 0;
  for (let i = 0; i < draft.nights; i++) {
    const night = addDays(fromISO(draft.checkin), i);
    const h = isHolidayNight(night);
    if (h) holidayNights++;
    siteFee += h ? t.holiday : t.weekday;
  }
  lines.push({ label: `${t.name}（${draft.nights}泊${holidayNights ? `・うち休日${holidayNights}泊` : ''}）`, amount: siteFee });

  const adults = Number(draft.adults || 0);
  const children = Number(draft.children || 0);
  if (t.includedPeople) {
    const extraAdult = Math.max(0, adults - t.includedPeople);
    const extraChild = Math.max(0, children - Math.max(0, t.includedPeople - adults));
    const extra = (extraAdult * t.extra.adult + extraChild * t.extra.child) * draft.nights;
    if (extra) lines.push({ label: `追加人数（大人${extraAdult}・小学生${extraChild}）`, amount: extra });
  } else {
    const entry = adults * ENTRY_FEE.adult + children * ENTRY_FEE.child;
    lines.push({ label: `入場料（大人${adults}・小学生${children}）`, amount: entry });
  }

  for (const o of OPTIONS) {
    const q = Number((draft.options || {})[o.id] || 0);
    if (q > 0) lines.push({ label: `${o.name} ×${q}`, amount: o.price * q });
  }
  const total = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, total };
}

// 人数チェック
export function peopleError(draft) {
  const t = siteById(draft.type);
  const n = Number(draft.adults || 0) + Number(draft.children || 0) + Number(draft.infants || 0);
  if (Number(draft.adults || 0) < 1) return '大人1名以上でご予約ください。';
  if (n > t.capacity) return `${t.short}は1区画${t.capacity}名様までです。`;
  return '';
}

// ---------- キャンセル料 ----------
export function cancelFee(reservation, now = today()) {
  const days = Math.round((fromISO(reservation.checkin) - now) / 86400000);
  let rate = 0;
  let label = CANCEL_POLICY[0].label;
  if (days <= 0) [rate, label] = [100, CANCEL_POLICY[3].label];
  else if (days === 1) [rate, label] = [50, CANCEL_POLICY[2].label];
  else if (days <= 3) [rate, label] = [30, CANCEL_POLICY[1].label];
  return { rate, label, amount: Math.floor((reservation.total * rate) / 100), days };
}

export { SITE_TYPES };
