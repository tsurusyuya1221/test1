import{t as $,a as u,b as f,s as y,d as r,f as h,S as b,i as k,p as g,e as S,g as E,y as I}from"./url.DsfxZYBc.js";import{$ as a,e as t}from"./ui.CsR0aBVS.js";const o=a("#day");o.value=$(u());const d=Object.fromEntries(f().map(e=>[e.id,e])),L={confirmed:"予約確定",checkedin:"チェックイン済み",cancelled:"キャンセル"};function p(){const e=o.value||$(u()),n=r();a("#day-label").textContent=h(e),a("#kpis").innerHTML=b.map(s=>{if(k(s.id,e))return`<div class="kpi"><p class="kpi-name"><span class="dot dot-${s.color}"></span>${t(s.short)}</p><p class="kpi-num">休業</p></div>`;const l=g(s.id).filter(v=>!S(v,e,n)).length,c=Math.round(l/s.plots*100);return`<div class="kpi"><p class="kpi-name"><span class="dot dot-${s.color}"></span>${t(s.short)}</p>
        <p class="kpi-num">${c}<small>%</small></p>
        <div class="meter" role="img" aria-label="稼働率${c}%"><span style="width:${c}%"></span></div>
        <p class="hint">${l}／${s.plots}区画</p></div>`}).join("");const i=n.filter(s=>s.checkin===e&&s.status!=="cancelled");a("#arrivals").innerHTML=i.length?`<ul class="arr-list">${i.map(s=>`<li><b>${t(s.plot)}</b> ${t(d[s.userId]?.name||"退会済み")} 様 ／ ${t(s.arrival)}着 ／ 大人${s.adults}・子${s.children+s.infants}${s.car?" ／ 🚗 "+t(s.car):""}${s.note?`<br><span class="hint">要望：${t(s.note)}</span>`:""}</li>`).join("")}</ul>`:'<p class="empty">会員予約のチェックインはありません。</p>'}function m(){const e=a("#q").value.trim(),n=a("#status-filter").value,i=r().filter(s=>!n||s.status===n).filter(s=>!e||s.id.includes(e.toUpperCase())||(d[s.userId]?.name||"").includes(e)).sort((s,l)=>s.checkin<l.checkin?-1:1);a("#rows").innerHTML=i.length?i.map(s=>`<tr>
        <th scope="row">${t(s.id)}</th>
        <td>${h(s.checkin)}<br><span class="hint">${s.nights}泊</span></td>
        <td><span class="dot dot-${E(s.type).color}"></span>${t(s.plot)}</td>
        <td>${t(d[s.userId]?.name||"退会済み")}<br><span class="hint">${t(d[s.userId]?.tel||"")}</span></td>
        <td>${s.adults+s.children+s.infants}名</td>
        <td class="num">${I(s.total)}</td>
        <td><label class="sr-only" for="st-${t(s.id)}">${t(s.id)}のステータス</label>
          <select class="select select-sm" id="st-${t(s.id)}" data-id="${t(s.id)}">
            ${Object.entries(L).map(([l,c])=>`<option value="${l}" ${l===s.status?"selected":""}>${c}</option>`).join("")}
          </select></td>
      </tr>`).join(""):'<tr><td colspan="7" class="center">予約はまだありません。会員登録して予約すると、ここに表示されます。</td></tr>',a("#member-count").textContent=`登録会員数：${Object.keys(d).length}名 ／ 予約件数：${r().length}件`}a("#rows").addEventListener("change",async e=>{const n=e.target.closest("select[data-id]");n&&(await y(n.dataset.id,n.value),p())});o.addEventListener("change",p);a("#to-today").addEventListener("click",()=>{o.value=$(u()),p()});a("#q").addEventListener("input",m);a("#status-filter").addEventListener("change",m);p();m();
