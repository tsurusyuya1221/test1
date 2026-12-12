// 場内の配置データ（単位：メートル。マップの左上が 0,0）
// 区画の位置と広さから「隣の区画までの距離」「トイレまでの距離」を自動で計算する。
// 実際のキャンプ場に当てはめるときは、測量図や航空写真から座標を拾ってここを書き換える。

export const MAP = { width: 200, height: 140 };

// 設備（x, y は左上、w, h は大きさ）
export const FACILITIES = [
  { id: 'office', name: '管理棟（受付・売店・シャワー・トイレ）', short: '管理棟', icon: '受', x: 124, y: 3, w: 20, h: 12, toilet: true, kitchen: false, photo: 'facility' },
  { id: 'parking', name: '第1駐車場（Cエリア・グランピング用 / 20台）', short: 'P1', icon: 'P', x: 152, y: 2, w: 42, h: 16, photo: 'facility-parking' },
  { id: 'parking2', name: '第2駐車場（10台）', short: 'P2', icon: 'P', x: 28, y: 4, w: 28, h: 14, photo: 'facility-parking' },
  { id: 'center', name: '中央炊事棟・トイレ', short: '炊事・トイレ', icon: '炊', x: 138, y: 64, w: 14, h: 10, toilet: true, kitchen: true, photo: 'facility-kitchen' },
  { id: 'west', name: '西炊事棟・トイレ', short: '炊事・トイレ', icon: '炊', x: 10, y: 46, w: 12, h: 10, toilet: true, kitchen: true, photo: 'facility-kitchen' },
  { id: 'lakeside', name: '湖畔トイレ（水洗・温水便座）', short: 'トイレ', icon: 'WC', x: 66, y: 74, w: 9, h: 7, toilet: true, kitchen: false, photo: 'facility-toilet' },
  { id: 'garbage', name: 'ゴミステーション', short: 'ゴミ', icon: '♻', x: 108, y: 6, w: 10, h: 8 },
  { id: 'canoe', name: 'カヌー・SUP乗り場', short: 'カヌー', icon: '舟', x: 178, y: 104, w: 12, h: 7 },
];

// 区画。view: 区画からの眺め / ground: 地面 / sun: 日当たり / tags: 特徴
export const PLOTS = [
  // A 湖畔プレミアム（湖に面して横一列）
  { id: 'A-01', x: 78, y: 91, w: 12, h: 10, view: '湖と西の山並み。夕日が湖に沈むのが見える', ground: '芝生', sun: '日当たり良好', tags: ['角区画', '広め（12m×10m）', '夕日が見える'] },
  { id: 'A-02', x: 96, y: 92, w: 10, h: 10, view: '正面に湖。朝は湖面から霧が立ちのぼる', ground: '芝生', sun: '日当たり良好', tags: ['湖の正面'] },
  { id: 'A-03', x: 112, y: 92, w: 10, h: 10, view: '正面に湖と対岸の森', ground: '芝生', sun: '午後は木陰', tags: ['湖の正面', '午後は木陰'] },
  { id: 'A-04', x: 128, y: 92, w: 10, h: 10, view: '正面に湖。天の川が湖の上に見える方角', ground: '芝生', sun: '日当たり良好', tags: ['湖の正面', '星空に好条件'] },
  { id: 'A-05', x: 144, y: 92, w: 10, h: 10, view: '湖と東の山。朝日が正面から昇る', ground: '芝生', sun: '日当たり良好', tags: ['朝日が見える'] },
  { id: 'A-06', x: 160, y: 91, w: 12, h: 10, view: '湖とカヌー乗り場。湖畔でいちばん開けた眺め', ground: '芝生', sun: '日当たり良好', tags: ['角区画', '広め（12m×10m）', 'カヌー乗り場すぐ'] },
  // B 森のオート（管理棟の近く・2列）
  { id: 'B-01', x: 118, y: 30, w: 10, h: 8, view: 'カラマツ林と管理棟', ground: '砂利＋土', sun: '木漏れ日', tags: ['管理棟すぐ', '広め（10m×8m）'] },
  { id: 'B-02', x: 134, y: 30, w: 8, h: 8, view: 'カラマツ林', ground: '砂利＋土', sun: '木漏れ日', tags: ['管理棟すぐ'] },
  { id: 'B-03', x: 148, y: 30, w: 8, h: 8, view: 'カラマツ林', ground: '砂利＋土', sun: '木漏れ日', tags: [] },
  { id: 'B-04', x: 162, y: 30, w: 8, h: 8, view: 'カラマツ林。木のあいだから湖が少し見える', ground: '砂利＋土', sun: '木漏れ日', tags: ['湖が少し見える'] },
  { id: 'B-05', x: 176, y: 30, w: 8, h: 8, view: 'カラマツ林。木のあいだから湖が少し見える', ground: '砂利＋土', sun: '午前は日なた', tags: ['湖が少し見える'] },
  { id: 'B-06', x: 190, y: 30, w: 8, h: 8, view: '森と東の山', ground: '砂利＋土', sun: '午前は日なた', tags: ['いちばん奥で静か'] },
  { id: 'B-07', x: 118, y: 48, w: 8, h: 8, view: '深い森。木に囲まれて落ち着いた雰囲気', ground: '土', sun: '一日木陰', tags: ['ペット可', '夏も涼しい'] },
  { id: 'B-08', x: 134, y: 48, w: 8, h: 8, view: '深い森', ground: '土', sun: '一日木陰', tags: ['ペット可', '夏も涼しい'] },
  { id: 'B-09', x: 148, y: 48, w: 8, h: 8, view: '深い森と中央炊事棟', ground: '土', sun: '一日木陰', tags: ['ペット可', '炊事棟すぐ'] },
  { id: 'B-10', x: 162, y: 48, w: 8, h: 8, view: '森と中央炊事棟', ground: '土', sun: '一日木陰', tags: ['ペット可', '炊事棟すぐ'] },
  // C 芝生テント（広場に2列。区画のあいだが広い）
  { id: 'C-01', x: 34, y: 34, w: 6, h: 7, view: '芝生の広場と北の山', ground: '芝生', sun: '日当たり良好', tags: ['駐車場に近い'] },
  { id: 'C-02', x: 50, y: 34, w: 6, h: 7, view: '芝生の広場と北の山', ground: '芝生', sun: '日当たり良好', tags: [] },
  { id: 'C-03', x: 66, y: 34, w: 6, h: 7, view: '芝生の広場と北の山', ground: '芝生', sun: '日当たり良好', tags: [] },
  { id: 'C-04', x: 82, y: 34, w: 6, h: 7, view: '芝生の広場と森', ground: '芝生', sun: '日当たり良好', tags: ['森側で風が弱い'] },
  { id: 'C-05', x: 34, y: 58, w: 6, h: 7, view: '芝生の広場と湖の方角', ground: '芝生', sun: '日当たり良好', tags: ['西炊事棟すぐ'] },
  { id: 'C-06', x: 50, y: 58, w: 6, h: 7, view: '広場の真ん中。空が広く星がよく見える', ground: '芝生', sun: '日当たり良好', tags: ['星空に好条件'] },
  { id: 'C-07', x: 66, y: 58, w: 6, h: 7, view: '広場の真ん中。空が広く星がよく見える', ground: '芝生', sun: '日当たり良好', tags: ['星空に好条件'] },
  { id: 'C-08', x: 82, y: 58, w: 6, h: 7, view: '芝生の広場と森', ground: '芝生', sun: '日当たり良好', tags: ['森側で風が弱い'] },
  // D グランピング（湖畔の西側）
  { id: 'D-01', x: 20, y: 90, w: 9, h: 9, view: '湖と西の山。夕暮れがきれい', ground: 'ウッドデッキ', sun: '日当たり良好', tags: ['夕日が見える'] },
  { id: 'D-02', x: 38, y: 92, w: 9, h: 9, view: '正面に湖', ground: 'ウッドデッキ', sun: '日当たり良好', tags: ['湖の正面'] },
  { id: 'D-03', x: 56, y: 90, w: 9, h: 9, view: '湖とAエリアの向こうに対岸の森', ground: 'ウッドデッキ', sun: '日当たり良好', tags: ['湖の正面'] },
];

// 道（線）と湖（面）
export const ROADS = [
  'M200 20 H18 V88',
  'M110 20 V86',
  'M18 86 H182',
  'M116 44 H170',
];
export const LAKE = 'M0 108 C20 102 40 106 60 104 S100 108 120 106 S170 104 200 108 V140 H0 Z';

// ---------- 計算 ----------
const center = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
const gap = (a, b) => {
  const dx = Math.max(0, Math.max(a.x, b.x) - Math.min(a.x + a.w, b.x + b.w));
  const dy = Math.max(0, Math.max(a.y, b.y) - Math.min(a.y + a.h, b.y + b.h));
  return Math.hypot(dx, dy);
};
const dist = (a, b) => Math.hypot(center(a).x - center(b).x, center(a).y - center(b).y);
// 道なりの距離は直線より長いので、1.3倍して5m単位に丸める
const walk = (m) => Math.max(5, Math.round((m * 1.3) / 5) * 5);

export function plotInfo(id) {
  const p = PLOTS.find((x) => x.id === id);
  if (!p) return null;
  const others = PLOTS.filter((x) => x.id !== id);
  const nearestGap = Math.min(...others.map((o) => gap(p, o)));
  const nearest = (pred) => {
    const list = FACILITIES.filter(pred).map((f) => ({ f, m: dist(p, f) })).sort((a, b) => a.m - b.m);
    const m = walk(list[0].m);
    return { name: list[0].f.short === '管理棟' ? '管理棟' : list[0].f.name, m, min: Math.max(1, Math.round(m / 70)) };
  };
  return {
    ...p,
    type: id[0],
    size: `${p.w}m×${p.h}m`,
    area: p.w * p.h,
    neighbor: Math.round(nearestGap),
    toilet: nearest((f) => f.toilet),
    kitchen: nearest((f) => f.kitchen),
    office: nearest((f) => f.id === 'office'),
  };
}

export const plotIdsOf = (typeId) => PLOTS.filter((p) => p.id.startsWith(typeId + '-')).map((p) => p.id);
