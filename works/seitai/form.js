/* フォームの「入力 → 確認 → 送信 → 完了ページ」の流れ（3つのLPで共通のファイル）
 *
 * 使い方：<form data-flow data-thanks="thanks.html"> を付けるだけ。
 *  - 送信ボタンを押すと入力チェック → 確認画面（入力内容の一覧）を表示
 *  - 「送信する」で完了ページ（data-thanks）へ移動
 *  - data-endpoint="https://formspree.io/f/xxxx" のように送信先を書くと、実際にメールで届くようになる
 *    （書いていない間はデモとして送信せずに完了ページへ進む）
 */
(function () {
  var css = 'form[data-flow][hidden],.flow-confirm[hidden]{display:none!important}.flow-confirm{display:grid;grid-template-columns:1fr!important;gap:18px}.flow-confirm h3{margin:0;font-size:1.15rem}.flow-confirm dl{margin:0;border-top:1px solid rgba(127,127,127,.3)}' +
    '.flow-confirm dl div{display:grid;grid-template-columns:9em 1fr;gap:12px;padding:12px 2px;border-bottom:1px solid rgba(127,127,127,.3)}' +
    '.flow-confirm dt{font-weight:700;opacity:.75}.flow-confirm dd{margin:0;white-space:pre-wrap;word-break:break-all}' +
    '.flow-confirm .flow-btns{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}.flow-confirm .flow-back{background:transparent!important;color:inherit!important;border:1.5px solid currentColor!important;box-shadow:none!important}' +
    '.flow-agree{display:flex;align-items:center;gap:8px;font-size:.9rem}.flow-agree input{width:20px;height:20px;margin:0;accent-color:currentColor}.flow-agree a{color:inherit}' +
    '.flow-note{margin:0;font-size:.8rem;opacity:.75;text-align:center}' +
    '@media (max-width:560px){.flow-confirm dl div{grid-template-columns:1fr;gap:2px}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function labelOf(el) {
    var field = el.closest('.field');
    var span = field && (field.querySelector('.field-label') || field.querySelector('span'));
    var text = span ? span.textContent : el.name;
    return text.replace(/必須|任意/g, '').trim();
  }

  function scrollToEl(el) {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110 });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  document.querySelectorAll('form[data-flow]').forEach(function (form) {
    var result = form.querySelector('.form-result');
    var submit = form.querySelector('[type=submit]');
    var box = document.createElement('div');
    box.className = 'flow-confirm ' + form.className;
    box.hidden = true;
    box.setAttribute('tabindex', '-1');
    form.after(box);

    function rows() {
      var seen = {};
      var out = [];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.name === 'agree' || el.name.charAt(0) === '_' || seen[el.name] || el.type === 'submit') return;
        seen[el.name] = true;
        var value;
        if (el.type === 'radio') {
          var c = form.querySelector('[name="' + el.name + '"]:checked');
          value = c ? c.value : '';
        } else if (el.type === 'checkbox') {
          value = Array.prototype.map.call(form.querySelectorAll('[name="' + el.name + '"]:checked'), function (x) { return x.value; }).join('、');
        } else value = el.value;
        out.push([labelOf(el), value || '（未入力）']);
      });
      return out;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var invalid = form.querySelector(':invalid');
      if (invalid) {
        if (result) {
          result.textContent = invalid.name === 'agree' ? 'プライバシーポリシーへの同意をお願いします。' : '未入力または正しくない項目があります（' + labelOf(invalid) + '）。';
          result.className = 'form-result is-error';
        }
        invalid.focus();
        return;
      }
      if (result) { result.textContent = ''; result.className = 'form-result'; }
      box.innerHTML = '<h3>入力内容の確認</h3><p class="flow-note">内容をご確認のうえ「送信する」を押してください。</p><dl>' +
        rows().map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') +
        '</dl><div class="flow-btns"><button type="button" class="' + submit.className + ' flow-back">修正する</button>' +
        '<button type="button" class="' + submit.className + ' flow-send">送信する</button></div><p class="form-result" role="status" aria-live="polite"></p>';
      form.hidden = true;
      box.hidden = false;
      scrollToEl(box);
      box.focus({ preventScroll: true });

      box.querySelector('.flow-back').onclick = function () {
        box.hidden = true;
        form.hidden = false;
        scrollToEl(form);
      };
      box.querySelector('.flow-send').onclick = function () {
        var btn = this;
        var go = function () { location.href = form.dataset.thanks || 'thanks.html'; };
        btn.disabled = true;
        btn.textContent = '送信中…';
        if (!form.dataset.endpoint) { setTimeout(go, 500); return; }
        // メールが読みやすいよう、項目名を日本語のラベルにして送る
        var data = new FormData();
        ['_subject', '_gotcha'].forEach(function (k) { if (form.elements[k]) data.append(k, form.elements[k].value); });
        rows().forEach(function (r) { data.append(r[0], r[1]); });
        if (form.elements.email && form.elements.email.value) data.append('_replyto', form.elements.email.value);
        fetch(form.dataset.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (res) { if (!res.ok) throw new Error(res.status); go(); })
          .catch(function () {
            btn.disabled = false;
            btn.textContent = '送信する';
            var r = box.querySelector('.form-result');
            r.textContent = '送信できませんでした。時間をおいて再度お試しいただくか、お電話でご連絡ください。';
            r.className = 'form-result is-error';
          });
      };
    });
  });
})();
