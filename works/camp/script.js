// 瑠璃ヶ森キャンプフィールド（制作サンプル）

// ===== サイト情報（マップ・料金計算で共通利用） =====
var SITES = {
  A: { name: '湖畔プレミアムサイト', desc: '湖に面した特等席。朝霧と湖に映る星空を独り占めできます。', no: 'A-01〜A-08', near: 'カヌー乗り場・炊事棟', weekday: 5500, holiday: 7000 },
  B: { name: '森のオートサイト（電源付）', desc: 'カラマツの木漏れ日に包まれる人気エリア。管理棟に近く、はじめての方にもおすすめ。', no: 'B-01〜B-24', near: '管理棟・駐車場', weekday: 4400, holiday: 5500 },
  C: { name: '芝生のテントサイト', desc: '一面の芝生が広がる開放的なエリア。車は駐車場に停め、リヤカーで荷物を運びます。', no: 'C-01〜C-16', near: '炊事棟・トイレ', weekday: 3300, holiday: 4000 },
  D: { name: 'グランピングドーム', desc: 'ベッド・エアコン・BBQセット付き。湖を眺めるウッドデッキで、手ぶらのキャンプを。', no: 'D-01〜D-04', near: '湖畔遊歩道', weekday: 22000, holiday: 28000 }
};
var ENTRY_ADULT = 1000;
var ENTRY_CHILD = 500;
var GLAMPING_EXTRA_ADULT = 8800; // グランピング3名目以降（1泊あたり）
var GLAMPING_EXTRA_CHILD = 4400;

function yen(n) { return n.toLocaleString('ja-JP'); }
function toISO(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

// ===== 場内マップ =====
(function () {
  var areas = document.querySelectorAll('.area');
  var reserveBtn = document.getElementById('map-reserve');

  function select(key) {
    var s = SITES[key];
    areas.forEach(function (a) { a.classList.toggle('is-active', a.dataset.area === key); });
    document.getElementById('map-area').textContent = key;
    document.getElementById('map-name').textContent = s.name;
    document.getElementById('map-desc').textContent = s.desc;
    document.getElementById('map-no').textContent = s.no;
    document.getElementById('map-near').textContent = s.near;
    document.getElementById('map-price').textContent = '平日 ' + yen(s.weekday) + '円〜';
    reserveBtn.dataset.site = key;
  }

  areas.forEach(function (a) {
    a.addEventListener('click', function () { select(a.dataset.area); });
    a.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(a.dataset.area); }
    });
  });
  reserveBtn.addEventListener('click', function () {
    document.getElementById('f-site').value = reserveBtn.dataset.site;
    updateEstimate();
  });
  select('A');
})();

// ===== 空き状況カレンダー（デモ用の擬似データ） =====
var today = new Date();
today.setHours(0, 0, 0, 0);
var viewYear = today.getFullYear();
var viewMonth = today.getMonth();
var MAX_MONTHS_AHEAD = 3;

// 日付から毎回同じ結果になる擬似的な空き状況を作る
function statusOf(date) {
  var seed = date.getFullYear() * 400 + date.getMonth() * 31 + date.getDate();
  var r = Math.abs(Math.sin(seed) * 10000) % 1;
  var dow = date.getDay();
  if (dow === 6) return r < 0.55 ? 'full' : 'few';
  if (dow === 5 || dow === 0) return r < 0.5 ? 'few' : 'ok';
  return r < 0.12 ? 'few' : 'ok';
}

function renderCalendar() {
  var days = document.getElementById('cal-days');
  var first = new Date(viewYear, viewMonth, 1);
  var last = new Date(viewYear, viewMonth + 1, 0).getDate();
  var selected = document.getElementById('f-date').value;
  var monthsAhead = (viewYear - today.getFullYear()) * 12 + viewMonth - today.getMonth();

  document.getElementById('cal-title').textContent = viewYear + '年 ' + (viewMonth + 1) + '月';
  document.getElementById('cal-prev').disabled = monthsAhead <= 0;
  document.getElementById('cal-next').disabled = monthsAhead >= MAX_MONTHS_AHEAD;

  days.innerHTML = '';
  for (var i = 0; i < first.getDay(); i++) days.appendChild(document.createElement('span'));

  for (var d = 1; d <= last; d++) {
    var date = new Date(viewYear, viewMonth, d);
    var iso = toISO(date);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-day';
    if (date.getDay() === 0) btn.classList.add('sun');
    if (date.getDay() === 6) btn.classList.add('sat');

    var st = date < today ? 'past' : statusOf(date);
    var mark = { ok: '○', few: '△', full: '×', past: '' }[st];
    var label = { ok: '空きあり', few: '残りわずか', full: '満員', past: '受付終了' }[st];
    btn.innerHTML = '<span class="cal-num">' + d + '</span><i class="st st-' + st + '">' + mark + '</i>';
    btn.setAttribute('aria-label', (viewMonth + 1) + '月' + d + '日 ' + label);
    btn.dataset.date = iso;
    if (st === 'past' || st === 'full') btn.disabled = true;
    if (iso === selected) btn.classList.add('is-selected');
    btn.addEventListener('click', function () {
      document.getElementById('f-date').value = this.dataset.date;
      renderCalendar();
      updateEstimate();
    });
    days.appendChild(btn);
  }
}

document.getElementById('cal-prev').addEventListener('click', function () {
  viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; } renderCalendar();
});
document.getElementById('cal-next').addEventListener('click', function () {
  viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; } renderCalendar();
});

// ===== 料金の目安計算 =====
function updateEstimate() {
  var dateVal = document.getElementById('f-date').value;
  var nights = Number(document.getElementById('f-nights').value);
  var key = document.getElementById('f-site').value;
  var adult = Number(document.getElementById('f-adult').value);
  var child = Number(document.getElementById('f-child').value);
  var total = document.getElementById('est-total');
  var detail = document.getElementById('est-detail');
  var site = SITES[key];

  if (!dateVal) { total.textContent = '—'; detail.textContent = 'チェックイン日を選ぶと計算されます'; return null; }
  if (key === 'D' && adult + child > 4) {
    total.textContent = '—'; detail.textContent = 'グランピングドームは1棟4名様までです'; return null;
  }

  var start = new Date(dateVal + 'T00:00:00');
  var siteFee = 0;
  var holidayNights = 0;
  for (var i = 0; i < nights; i++) {
    var night = new Date(start);
    night.setDate(start.getDate() + i);
    var isHoliday = night.getDay() === 6; // デモでは土曜のみ休日料金
    if (isHoliday) holidayNights++;
    siteFee += isHoliday ? site.holiday : site.weekday;
  }

  var personFee;
  var personLabel;
  if (key === 'D') {
    // 2名分は料金に含む。3名目からは大人を優先して追加料金
    var extraAdult = Math.max(0, adult - 2);
    var extraChild = Math.max(0, child - Math.max(0, 2 - adult));
    personFee = (extraAdult * GLAMPING_EXTRA_ADULT + extraChild * GLAMPING_EXTRA_CHILD) * nights;
    personLabel = '追加人数 ' + yen(personFee) + '円';
  } else {
    personFee = adult * ENTRY_ADULT + child * ENTRY_CHILD;
    personLabel = '入場料 ' + yen(personFee) + '円';
  }

  var sum = siteFee + personFee;
  total.textContent = yen(sum);
  detail.textContent = '区画 ' + yen(siteFee) + '円（' + nights + '泊' + (holidayNights ? '・うち土曜' + holidayNights + '泊' : '') + '）＋ ' + personLabel;
  return sum;
}

['f-date', 'f-nights', 'f-site', 'f-adult', 'f-child'].forEach(function (id) {
  document.getElementById(id).addEventListener('change', function () {
    if (id === 'f-date' && this.value) {
      var d = new Date(this.value + 'T00:00:00');
      viewYear = d.getFullYear(); viewMonth = d.getMonth();
    }
    renderCalendar();
    updateEstimate();
  });
});

// ===== 予約フォーム（デモのため送信しない） =====
var form = document.getElementById('reserve-form');
var dateInput = document.getElementById('f-date');
dateInput.min = toISO(today);
var maxDate = new Date(today.getFullYear(), today.getMonth() + MAX_MONTHS_AHEAD + 1, 0);
dateInput.max = toISO(maxDate);

form.addEventListener('submit', function (e) {
  e.preventDefault();
  var result = form.querySelector('.form-result');
  var invalid = form.querySelector(':invalid');
  var sum = updateEstimate();
  if (invalid || sum === null) {
    result.textContent = invalid ? '未入力または正しくない項目があります。' : document.getElementById('est-detail').textContent;
    result.className = 'form-result field-wide is-error';
    if (invalid) invalid.focus();
    return;
  }
  var start = new Date(dateInput.value + 'T00:00:00');
  if (statusOf(start) === 'full') {
    result.textContent = 'その日は満員です。別の日付をお選びください。';
    result.className = 'form-result field-wide is-error';
    return;
  }
  result.textContent = 'お申し込みを受け付けました（合計 ' + yen(sum) + '円）。※ 制作サンプルのため、実際には送信されていません。';
  result.className = 'form-result field-wide is-success';
});

renderCalendar();
