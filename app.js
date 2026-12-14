/* Học cùng Heo — học thuộc hệ thống tài khoản TT200 */
{
const ACC = (window.ACCOUNTS || []).slice();
const BY = Object.fromEntries(ACC.map(a => [a.so, a]));
const KIDS = {};
ACC.forEach(a => { if (a.cha) (KIDS[a.cha] = KIDS[a.cha] || []).push(a); });

const LOAI = {
  1: { t: 'Tài sản (chủ yếu ngắn hạn)', s: 'Tiền, phải thu, hàng tồn kho', tang: 'Tăng bên Nợ' },
  2: { t: 'Tài sản (chủ yếu dài hạn)', s: 'TSCĐ, đầu tư, XDCB, trả trước', tang: 'Tăng bên Nợ' },
  3: { t: 'Nợ phải trả', s: 'Phải trả, thuế, lương, vay, quỹ', tang: 'Tăng bên Có' },
  4: { t: 'Vốn chủ sở hữu', s: 'Vốn góp, quỹ, lợi nhuận', tang: 'Tăng bên Có' },
  5: { t: 'Doanh thu', s: 'Doanh thu và giảm trừ doanh thu', tang: 'Tăng bên Có' },
  6: { t: 'Chi phí sản xuất, kinh doanh', s: 'Mua hàng, giá thành, giá vốn, chi phí', tang: 'Tăng bên Nợ' },
  7: { t: 'Thu nhập khác', s: 'Chỉ có TK 711', tang: 'Tăng bên Có' },
  8: { t: 'Chi phí khác', s: 'TK 811 và 821', tang: 'Tăng bên Nợ' },
  9: { t: 'Xác định kết quả kinh doanh', s: 'Chỉ có TK 911', tang: 'Kết chuyển cuối kỳ' }
};
const DU = { N: 'Dư Nợ', C: 'Dư Có', L: 'Lưỡng tính', '0': 'Không có số dư' };
const DU_LONG = { N: 'Số dư bên Nợ', C: 'Số dư bên Có', L: 'Lưỡng tính: có thể dư Nợ hoặc dư Có', '0': 'Không có số dư cuối kỳ' };

const PLAN = [
  { t: 'Tài sản', d: 'Loại 1 và 2, tài khoản cấp 1', loai: [1, 2], cap: '1' },
  { t: 'Nợ phải trả và vốn', d: 'Loại 3 và 4, tài khoản cấp 1', loai: [3, 4], cap: '1' },
  { t: 'Doanh thu, chi phí, kết quả', d: 'Loại 5 đến 9, tài khoản cấp 1', loai: [5, 6, 7, 8, 9], cap: '1' },
  { t: 'Cấp 2 của tài sản, nợ, vốn', d: 'Loại 1 đến 4, tài khoản cấp 2 và 3', loai: [1, 2, 3, 4], cap: '2' },
  { t: 'Cấp 2 còn lại và ôn tổng', d: 'Loại 5 đến 9 cấp 2, rồi trắc nghiệm toàn bộ', loai: [5, 6, 7, 8, 9], cap: '2' }
];

const MSG = {
  ok: ['Ủn ỉn! Đúng rồi nè 🐷', 'Heo vỗ tay bép bép 👏', 'Giỏi quá, thưởng một củ khoai 🍠', 'Chuẩn không cần chỉnh!', 'Heo tự hào về bạn ghê 💕', 'Thêm một tài khoản vào bụng heo 🐽', 'Đỉnh của chóp luôn!', 'Nhớ dai như heo nhớ giờ ăn 🍚'],
  bad: ['Không sao, heo cũng hay quên mà 🐷', 'Sai một lần, nhớ cả đời nha', 'Ủn ỉn, lần sau chắc chắn đúng!', 'Bình tĩnh, ăn miếng bánh rồi học tiếp 🍰', 'Heo tin bạn, thử lại nào 💪', 'Quên xíu thôi, heo nhắc lại đó'],
  streak: ['5 câu liền! Heo bay lên trời rồi 🐷✨', 'Chuỗi đúng dài quá, heo xỉu ngang 😵‍💫', 'Ai cản nổi bạn nữa đây 🔥'],
  hello: ['Hôm nay học vài tài khoản rồi đi ăn nha 🍜', 'Mỗi ngày 20 thẻ, 5 ngày là thuộc 💪', 'Heo đợi bạn nãy giờ đó 🐷', 'Học xíu thôi, heo ngồi học cùng nè 📚', 'Nhớ số trước, nhớ tên sau nha', 'Uống nước chưa? Rồi mình học 💧']
};
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = s => document.querySelector(s);
const app = $('#app');

/* ---------- pig drawings ---------- */
function pig(mood = 'happy', size) {
  const eyes = {
    happy: '<path d="M37 52q7-8 14 0M69 52q7-8 14 0" fill="none" stroke="#5a1a35" stroke-width="4" stroke-linecap="round"/>',
    wow: '<circle cx="44" cy="50" r="6" fill="#5a1a35"/><circle cx="76" cy="50" r="6" fill="#5a1a35"/><circle cx="46" cy="48" r="2" fill="#fff"/><circle cx="78" cy="48" r="2" fill="#fff"/>',
    sad: '<circle cx="44" cy="52" r="5" fill="#5a1a35"/><circle cx="76" cy="52" r="5" fill="#5a1a35"/><path d="M36 42l12 4M84 42l-12 4" stroke="#5a1a35" stroke-width="3" stroke-linecap="round"/><path d="M84 60q4 8 0 11q-4-3 0-11z" fill="#7cc8ff"/>',
    wink: '<path d="M37 52q7-8 14 0" fill="none" stroke="#5a1a35" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="50" r="6" fill="#5a1a35"/><circle cx="78" cy="48" r="2" fill="#fff"/>'
  }[mood] || '';
  const mouth = mood === 'sad' ? '<path d="M52 95q8-5 16 0" fill="none" stroke="#5a1a35" stroke-width="3" stroke-linecap="round"/>'
    : '<path d="M50 92q10 9 20 0" fill="#c2416f" stroke="#5a1a35" stroke-width="3" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 120 112" ${size ? `width="${size}" height="${size}"` : ''} role="img" aria-label="Chú heo">
  <path d="M18 34Q10 6 36 14Q30 26 30 34z" fill="#ff8fb8" stroke="#e8558f" stroke-width="3" stroke-linejoin="round"/>
  <path d="M102 34Q110 6 84 14Q90 26 90 34z" fill="#ff8fb8" stroke="#e8558f" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="60" cy="62" rx="48" ry="44" fill="#ffb3cf" stroke="#e8558f" stroke-width="3"/>
  <ellipse cx="30" cy="70" rx="9" ry="6" fill="#ff7aa8" opacity=".55"/><ellipse cx="90" cy="70" rx="9" ry="6" fill="#ff7aa8" opacity=".55"/>
  ${eyes}
  <ellipse cx="60" cy="75" rx="18" ry="12" fill="#ff8fb8" stroke="#e8558f" stroke-width="3"/>
  <ellipse cx="53" cy="75" rx="3.5" ry="5" fill="#b8325f"/><ellipse cx="67" cy="75" rx="3.5" ry="5" fill="#b8325f"/>
  ${mouth}</svg>`;
}
function heroArt() {
  return `<svg viewBox="0 0 360 300" role="img" aria-label="Chú heo ôm sổ tài khoản">
  <g transform="rotate(-10 60 60)"><rect x="18" y="28" width="96" height="58" rx="14" fill="#fff" stroke="#e8558f" stroke-width="3"/><text x="66" y="68" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#c4245e">111</text></g>
  <g transform="rotate(9 300 60)"><rect x="250" y="22" width="96" height="58" rx="14" fill="#fff" stroke="#e8558f" stroke-width="3"/><text x="298" y="62" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#c4245e">331</text></g>
  <g transform="rotate(-6 300 230)"><rect x="262" y="196" width="88" height="54" rx="14" fill="#fff" stroke="#e8558f" stroke-width="3"/><text x="306" y="233" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="28" fill="#c4245e">511</text></g>
  <g transform="rotate(8 50 230)"><rect x="10" y="200" width="88" height="54" rx="14" fill="#fff" stroke="#e8558f" stroke-width="3"/><text x="54" y="237" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="28" fill="#c4245e">911</text></g>
  <ellipse cx="180" cy="282" rx="96" ry="12" fill="#e8558f" opacity=".18"/>
  <ellipse cx="180" cy="228" rx="78" ry="56" fill="#ffb3cf" stroke="#e8558f" stroke-width="3"/>
  <g transform="translate(96 40) scale(1.4)">${pig('happy').replace(/<\/?svg[^>]*>/g, '')}</g>
  <rect x="128" y="200" width="104" height="70" rx="8" fill="#fff" stroke="#e8558f" stroke-width="3"/>
  <path d="M180 202v66" stroke="#e8558f" stroke-width="3"/>
  <path d="M140 218h28M140 232h28M140 246h20M192 218h28M192 232h28M192 246h20" stroke="#ffb3cf" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="128" cy="236" rx="14" ry="11" fill="#ffb3cf" stroke="#e8558f" stroke-width="3"/>
  <ellipse cx="232" cy="236" rx="14" ry="11" fill="#ffb3cf" stroke="#e8558f" stroke-width="3"/>
  <path d="M300 130l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffd35c"/>
  <path d="M44 128c-8-10-24 0-12 12l12 10 12-10c12-12-4-22-12-12z" fill="#ff6fa6"/>
  </svg>`;
}

/* ---------- storage ---------- */
const KEY = 'hocCungHeo.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.srs = S.srs || {}; S.days = S.days || {}; S.set = S.set || { loai: [], cap: '1' }; S.best = S.best || {};
S.dir = S.dir || 'mix'; S.qtype = S.qtype || 'mix'; S.wdir = S.wdir || 'ten2so';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function tick() { const t = today(); S.days[t] = (S.days[t] || 0) + 1; save(); }
function streak() {
  let n = 0; const d = new Date();
  const key = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  if (!S.days[key(d)]) d.setDate(d.getDate() - 1);
  while (S.days[key(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* spaced repetition (hộp Leitner) */
const MIN = 60000, DAY = 86400000;
const GAP = [0, 10 * MIN, DAY, 2 * DAY, 4 * DAY, 7 * DAY];
const card = so => S.srs[so] || { b: 0, d: 0, w: 0 };
const mastered = a => card(a.so).b >= 3;
function grade(so, good) {
  const c = Object.assign({}, card(so));
  const now = Date.now();
  if (good) {
    if (c.b === 0 || c.d <= now) { c.b = Math.min(5, c.b + 1); c.d = now + GAP[c.b]; }
  } else { c.b = 1; c.d = now + MIN; c.w = (c.w || 0) + 1; }
  S.srs[so] = c; tick();
}

/* ---------- scope ---------- */
function inScope(a, set = S.set) {
  const okL = !set.loai.length || set.loai.includes(a.loai);
  const okC = set.cap === 'all' || (set.cap === '1' ? a.cap === 1 : a.cap >= 2);
  return okL && okC;
}
const pool = () => ACC.filter(a => inScope(a));
const label = a => a.cap === 1 ? a.ten : `${BY[a.cha] ? BY[a.cha].ten : ''} › ${a.ten}`;
function scopeHTML() {
  const L = S.set.loai, C = S.set.cap;
  return `<div class="scope">
    <label>Học loại nào?</label>
    <div class="chips">${['all', 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => {
      const on = k === 'all' ? !L.length : L.includes(k);
      return `<button class="chip ${on ? 'on' : ''}" data-loai="${k}" aria-pressed="${on}" title="${k === 'all' ? 'Tất cả' : esc(LOAI[k].t)}">${k === 'all' ? 'Tất cả' : 'Loại ' + k}</button>`;
    }).join('')}</div>
    <label>Cấp tài khoản</label>
    <div class="chips">${[['1', 'Cấp 1 (3 số)'], ['2', 'Cấp 2, 3 (4-5 số)'], ['all', 'Tất cả']].map(([k, t]) => `<button class="chip ${C === k ? 'on' : ''}" data-cap="${k}" aria-pressed="${C === k}">${t}</button>`).join('')}</div>
    <div class="count">${pool().length} tài khoản · đã thuộc ${pool().filter(mastered).length}</div>
  </div>`;
}
function bindScope(rerender) {
  app.querySelectorAll('[data-loai]').forEach(b => b.onclick = () => {
    const k = b.dataset.loai;
    if (k === 'all') S.set.loai = [];
    else { const n = +k; S.set.loai = S.set.loai.includes(n) ? S.set.loai.filter(x => x !== n) : S.set.loai.concat(n).sort(); }
    save(); rerender();
  });
  app.querySelectorAll('[data-cap]').forEach(b => b.onclick = () => { S.set.cap = b.dataset.cap; save(); rerender(); });
}
function chipsHTML(name, cur, list) {
  return `<div class="chips">${list.map(([k, t]) => `<button class="chip ${cur === k ? 'on' : ''}" data-${name}="${k}" aria-pressed="${cur === k}">${t}</button>`).join('')}</div>`;
}

/* ---------- buddy pig ---------- */
const buddy = $('#buddy'), bubble = $('#bubble');
$('#buddyPig').innerHTML = pig('happy');
$('#logo').innerHTML = pig('happy');
let sayT;
function say(text, mood = 'happy') {
  $('#buddyPig').innerHTML = pig(mood);
  bubble.textContent = text;
  buddy.classList.remove('hop'); void buddy.offsetWidth;
  buddy.classList.add('say', 'hop');
  clearTimeout(sayT); sayT = setTimeout(() => { buddy.classList.remove('say'); $('#buddyPig').innerHTML = pig('happy'); }, 2600);
}
function rain() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = $('#rain');
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.textContent = pick(['🐷', '🐽', '💕', '🌸', '🐖']);
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDelay = Math.random() * .8 + 's';
    r.appendChild(s); setTimeout(() => s.remove(), 3200);
  }
}
let run = 0;
function feedback(good) {
  if (good) { run++; if (run % 5 === 0) { say(pick(MSG.streak), 'wow'); rain(); } else say(pick(MSG.ok), pick(['happy', 'wink'])); }
  else { run = 0; say(pick(MSG.bad), 'sad'); }
}

/* ---------- views ---------- */
function home() {
  const all = ACC.length, m = ACC.filter(mastered).length, now = Date.now();
  const due = ACC.filter(a => { const c = card(a.so); return c.b > 0 && c.d <= now; }).length;
  app.innerHTML = `
  <section class="hero">
    <div>
      <h1>Học cùng Heo</h1>
      <p>${esc(pick(MSG.hello))} Học thuộc hệ thống tài khoản kế toán theo Thông tư 200.</p>
      <div class="stats">
        <div class="stat"><b>${m}/${all}</b><span>tài khoản đã thuộc</span></div>
        <div class="stat"><b>${streak()} 🔥</b><span>ngày liên tiếp</span></div>
        <div class="stat"><b>${S.days[today()] || 0}</b><span>câu hôm nay</span></div>
      </div>
      <div class="row ${''}" style="justify-content:inherit"><a class="btn big" href="#flash">${due ? `Ôn ${due} thẻ đến hạn` : 'Học tiếp nào'} 🐷</a></div>
    </div>
    <div class="hero-art">${heroArt()}</div>
  </section>

  <section class="sec">
    <h2>Chọn cách học</h2>
    <p class="sub">Nên lật thẻ trước cho quen, rồi khoanh trắc nghiệm, cuối cùng luyện viết để nhớ chắc.</p>
    <div class="modes">
      ${[['flash', '🃏', 'Thẻ ghi nhớ', 'Lật thẻ, heo nhắc lại đúng lúc sắp quên'], ['quiz', '⭕', 'Khoanh trắc nghiệm', '10 câu, chọn 1 trong 4 đáp án'], ['write', '✍️', 'Luyện viết', 'Nhìn tên gõ số, hoặc nhìn số gõ tên'], ['match', '🧩', 'Ghép cặp', 'Nối số với tên thật nhanh'], ['list', '📒', 'Tra cứu', 'Xem cả hệ thống, tìm nhanh'], ['tips', '💡', 'Mẹo nhớ', 'Quy luật đầu số, đuôi số, cặp đối xứng']]
      .map(([h, i, t, d]) => `<a class="mode" href="#${h}"><span class="ic">${i}</span><span><b>${t}</b><span>${d}</span></span></a>`).join('')}
    </div>
  </section>

  <section class="sec">
    <h2>Nguyên lý kế toán, chương 1 đến 5</h2>
    <p class="sub">Tóm tắt bài trên lớp, thuật ngữ tiếng Anh và bài luyện có lời giải.</p>
    <div class="modes">
      ${[['hoc', '📖', 'Tóm tắt 5 chương', 'Đọc nhanh, có liên hệ TT200'], ['tu', '🔤', 'Thuật ngữ Anh–Việt', `${TERMS.length} từ, lật thẻ hoặc khoanh`], ['luyen', '📝', 'Luyện bài', `${NL.PRACTICE.length} câu có lời giải`], ['tonghop', '🧾', 'Bài tổng hợp', 'Định khoản cả tháng, lập bảng cân đối thử']]
      .map(([h, i, t, d]) => `<a class="mode" href="#${h}"><span class="ic">${i}</span><span><b>${t}</b><span>${d}</span></span></a>`).join('')}
    </div>
  </section>

  <section class="sec">
    <h2>Lộ trình 5 ngày</h2>
    <p class="sub">Mỗi ngày một phần, bấm Học là heo chọn đúng phần đó cho bạn.</p>
    <div class="plan">${PLAN.map((p, i) => {
      const ps = ACC.filter(a => inScope(a, p)); const pm = ps.filter(mastered).length; const pct = Math.round(pm / ps.length * 100);
      return `<div class="day"><span class="n">${i + 1}</span><div><b>${esc(p.t)}</b><small>${esc(p.d)} · ${pm}/${ps.length} đã thuộc</small><div class="bar"><i style="width:${pct}%"></i></div></div><button class="btn ghost" data-plan="${i}">Học ngày ${i + 1}</button></div>`;
    }).join('')}</div>
  </section>

  <section class="sec">
    <h2>Tiến độ theo loại</h2>
    <p class="sub">Một tài khoản tính là thuộc khi bạn nhớ đúng 3 lần, cách nhau vài ngày.</p>
    <div class="groups">${Object.keys(LOAI).map(k => {
      const g = ACC.filter(a => a.loai === +k), gm = g.filter(mastered).length;
      return `<div class="grp"><span class="k">${k}</span><span>${esc(LOAI[k].t)}</span><em>${gm}/${g.length}</em><div class="bar"><i style="width:${Math.round(gm / g.length * 100)}%"></i></div></div>`;
    }).join('')}</div>
  </section>
  <p class="footer">Danh mục theo Phụ lục 1, Thông tư 200/2014/TT-BTC. Phần nguyên lý tóm tắt từ bài giảng trên lớp. Tiến độ lưu trên máy này.<br><button class="linkbtn" id="reset">Xóa tiến độ</button></p>`;
  app.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => {
    const p = PLAN[+b.dataset.plan]; S.set = { loai: p.loai.slice(), cap: p.cap }; save(); location.hash = 'flash';
  });
  const r = $('#reset');
  r.onclick = () => {
    if (r.dataset.sure) { S.srs = {}; S.days = {}; S.best = {}; save(); home(); say('Làm lại từ đầu nha, heo vẫn ở đây 🐷'); }
    else { r.dataset.sure = 1; r.textContent = 'Bấm lần nữa để xóa hết tiến độ'; }
  };
}

/* flashcards */
let F = null;
function buildDeck() {
  const now = Date.now(), p = pool();
  const due = p.filter(a => { const c = card(a.so); return c.b > 0 && c.d <= now; }).sort((x, y) => card(x.so).d - card(y.so).d);
  const fresh = shuffle(p.filter(a => card(a.so).b === 0));
  let deck = due.concat(fresh).slice(0, 20);
  let review = false;
  if (!deck.length) { deck = shuffle(p).slice(0, 20); review = true; }
  return { q: deck, done: 0, total: deck.length, flipped: false, review, ok: 0 };
}
function flash() {
  if (!F) F = buildDeck();
  const a = F.q[0];
  if (!a) return flashDone();
  const dir = S.dir === 'mix' ? (Math.random() < .5 ? 'so' : 'ten') : S.dir;
  F.side = F.side && F.cur === a.so ? F.side : dir; F.cur = a.so;
  const front = F.side === 'so'
    ? `<div class="big-num">${esc(a.so)}</div><div class="hint">Tài khoản này tên là gì? Chạm để lật</div>`
    : `<div class="big-name">${esc(label(a))}</div><div class="hint">Số hiệu là bao nhiêu? Chạm để lật</div>`;
  app.innerHTML = `<div class="stage">
    ${scopeHTML()}
    <div class="scope"><label>Mặt trước của thẻ</label>${chipsHTML('dir', S.dir, [['mix', 'Trộn'], ['so', 'Số hiệu'], ['ten', 'Tên']])}</div>
    ${F.review ? '<p class="sub center">Phần này bạn đã ôn hết thẻ đến hạn, heo cho ôn thêm ngẫu nhiên nè.</p>' : ''}
    <div class="prog"><span>${F.done}/${F.total}</span><div class="bar"><i style="width:${F.done / F.total * 100}%"></i></div><span>${F.q.length} thẻ còn lại</span></div>
    <div class="flip ${F.flipped ? 'on' : ''}" id="card" role="button" tabindex="0" aria-label="Lật thẻ">
      <div class="flip-in"><div class="face">${front}</div><div class="face back">${backHTML(a)}</div></div>
    </div>
    <div class="grade">
      <button class="btn no" id="no">Chưa nhớ 😵</button>
      <button class="btn" id="yes">Nhớ rồi 🐷</button>
    </div>
    <p class="hint center">Phím tắt: Space để lật, 1 chưa nhớ, 2 nhớ rồi</p>
  </div>`;
  bindScope(() => { F = null; flash(); });
  app.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => { S.dir = b.dataset.dir; save(); F.side = null; flash(); });
  const c = $('#card');
  c.onclick = () => { F.flipped = !F.flipped; c.classList.toggle('on', F.flipped); };
  c.onkeydown = e => { if (e.key === 'Enter') c.onclick(); };
  $('#no').onclick = () => answerFlash(false);
  $('#yes').onclick = () => answerFlash(true);
}
function backHTML(a) {
  const kids = KIDS[a.so] || [];
  const top = a.cap === 1 ? a : BY[a.cha.length === 3 ? a.cha : BY[a.cha].cha];
  return `<div class="big-num" style="font-size:56px">${esc(a.so)}</div>
    <div class="big-name">${esc(a.ten)}</div>
    ${a.cap > 1 ? `<div class="mean">Thuộc TK ${esc(a.cha)} ${esc(BY[a.cha].ten)}</div>` : ''}
    <div class="tags"><span class="tag">Loại ${a.loai}: ${esc(LOAI[a.loai].t)}</span>${top && top.du ? `<span class="tag ${top.du === 'N' ? 'n' : top.du === 'C' ? 'c' : ''}">${DU[top.du]}</span>` : ''}</div>
    ${a.y ? `<div class="mean">${esc(a.y)}</div>` : ''}
    ${kids.length ? `<ul class="kids">${kids.map(k => `<li><b>${esc(k.so)}</b>${esc(k.ten)}</li>`).join('')}</ul>` : ''}
    ${a.note ? `<div class="note">📌 ${esc(a.note)}</div>` : ''}`;
}
function answerFlash(good) {
  const a = F.q.shift();
  grade(a.so, good); feedback(good);
  if (good) { F.done++; F.ok++; }
  else F.q.splice(Math.min(3, F.q.length), 0, a);
  F.flipped = false; F.side = null;
  flash();
}
function flashDone() {
  const n = F.total;
  rain();
  app.innerHTML = `<div class="stage"><div class="done-box">${pig('wow')}<h2>Xong ${n} thẻ rồi!</h2>
    <p class="sub">Heo nhớ hết những thẻ bạn còn yếu, mai sẽ nhắc lại đúng lúc.</p>
    <div class="row center"><button class="btn" id="more">Học thêm 20 thẻ</button><a class="btn ghost" href="#quiz">Làm trắc nghiệm</a></div></div></div>`;
  $('#more').onclick = () => { F = null; flash(); };
}

/* quiz (khoanh) */
let Q = null;
function weighted(p, n) {
  const w = p.map(a => { const c = card(a.so); return { a, k: Math.random() * (1 + (5 - c.b) + (c.w || 0) * 2) }; });
  return w.sort((x, y) => y.k - x.k).slice(0, n).map(x => x.a);
}
function distract(a, n, key) {
  const seen = new Set([key(a)]);
  const sib = shuffle(ACC.filter(x => x !== a && x.cap === a.cap && (a.cap === 1 ? x.loai === a.loai : x.cha === a.cha)));
  const near = shuffle(ACC.filter(x => x !== a && x.cap === a.cap && x.so[0] === a.so[0]));
  const any = shuffle(ACC.filter(x => x !== a && x.cap === a.cap));
  const out = [];
  for (const x of sib.concat(near, any)) { const k = key(x); if (!seen.has(k)) { seen.add(k); out.push(x); } if (out.length >= n) break; }
  return out;
}
function makeQ(a) {
  let t = S.qtype;
  if (t === 'mix') t = pick(a.cap === 1 ? ['so2ten', 'ten2so', 'so2ten', 'ten2so', 'loai', 'du'] : ['so2ten', 'ten2so']);
  if (t === 'loaidu') t = a.cap === 1 ? pick(['loai', 'du']) : 'loai';
  if (t === 'so2ten') {
    const ds = distract(a, 3, x => x.ten);
    return { a, t, ask: 'Tài khoản này tên là gì?', what: a.so, num: true, opts: shuffle([a, ...ds].map(x => ({ t: x.ten, ok: x === a }))) };
  }
  if (t === 'ten2so') {
    const ds = distract(a, 3, x => x.so);
    return { a, t, ask: 'Số hiệu tài khoản là?', what: label(a), opts: shuffle([a, ...ds].map(x => ({ t: x.so, ok: x === a }))) };
  }
  if (t === 'loai') {
    const others = shuffle(Object.keys(LOAI).map(Number).filter(k => k !== a.loai)).slice(0, 3);
    return { a, t, ask: 'Tài khoản này thuộc loại nào?', what: `${a.so} · ${a.ten}`, opts: shuffle([a.loai, ...others]).map(k => ({ t: `Loại ${k}: ${LOAI[k].t}`, ok: k === a.loai })) };
  }
  return { a, t, ask: 'Tài khoản này có số dư thế nào?', what: `${a.so} · ${a.ten}`, opts: ['N', 'C', 'L', '0'].map(k => ({ t: DU_LONG[k], ok: k === a.du })) };
}
function quizStart() {
  const p = pool();
  Q = { list: weighted(p, Math.min(10, p.length)).map(makeQ), i: 0, ok: 0, answered: false };
}
function quiz() {
  if (!Q) quizStart();
  if (!Q.list.length) { app.innerHTML = `<div class="stage">${scopeHTML()}<p class="sub center">Phần này chưa có tài khoản nào.</p></div>`; bindScope(() => { Q = null; quiz(); }); return; }
  if (Q.i >= Q.list.length) return quizDone();
  const q = Q.list[Q.i];
  app.innerHTML = `<div class="stage">
    ${scopeHTML()}
    <div class="scope"><label>Kiểu câu hỏi</label>${chipsHTML('qt', S.qtype, [['mix', 'Trộn'], ['so2ten', 'Số → Tên'], ['ten2so', 'Tên → Số'], ['loaidu', 'Loại và số dư']])}</div>
    <div class="prog"><span>Câu ${Q.i + 1}/${Q.list.length}</span><div class="bar"><i style="width:${Q.i / Q.list.length * 100}%"></i></div><span>Đúng ${Q.ok}</span></div>
    <div class="q"><div class="ask">${esc(q.ask)}</div><div class="what ${q.num ? 'num' : ''}">${esc(q.what)}</div></div>
    <div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
    <div class="after" id="after"></div>
  </div>`;
  bindScope(() => { Q = null; quiz(); });
  app.querySelectorAll('[data-qt]').forEach(b => b.onclick = () => { S.qtype = b.dataset.qt; save(); Q = null; quiz(); });
  const btns = [...app.querySelectorAll('.opt')];
  btns.forEach(b => b.onclick = () => choose(+b.dataset.i, btns, q));
}
function choose(i, btns, q) {
  if (q.done) return; q.done = true;
  const good = q.opts[i].ok;
  btns.forEach((b, j) => { b.disabled = true; if (q.opts[j].ok) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
  if (q.t === 'so2ten' || q.t === 'ten2so') grade(q.a.so, good); else tick();
  feedback(good);
  if (good) Q.ok++;
  const a = q.a;
  $('#after').innerHTML = `<div class="mean"><b>${esc(a.so)} · ${esc(a.ten)}</b>${a.y ? ' · ' + esc(a.y) : ''}</div><button class="btn" id="next">${Q.i + 1 < Q.list.length ? 'Câu tiếp' : 'Xem kết quả'} →</button>`;
  $('#next').onclick = () => { Q.i++; quiz(); };
  $('#next').focus({ preventScroll: true });
}
function quizDone() {
  const n = Q.list.length, k = Q.ok, pct = k / n;
  if (pct >= .8) rain();
  const best = S.best.quiz || 0; if (k > best) { S.best.quiz = k; save(); }
  app.innerHTML = `<div class="stage"><div class="done-box">${pig(pct >= .8 ? 'wow' : pct >= .5 ? 'happy' : 'sad')}
    <div class="score">${k}/${n}</div>
    <h2>${pct === 1 ? 'Tuyệt đối! Heo quỳ luôn 🙇' : pct >= .8 ? 'Giỏi lắm, sắp thuộc hết rồi!' : pct >= .5 ? 'Ổn áp, làm thêm lượt nữa nha' : 'Không sao, lật thẻ thêm chút rồi quay lại nhé'}</h2>
    <div class="row center" style="margin-top:16px"><button class="btn" id="again">Làm lượt mới</button><a class="btn ghost" href="#flash">Lật thẻ</a></div></div></div>`;
  $('#again').onclick = () => { Q = null; quiz(); };
}

/* write */
let W = null;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
function lev(a, b) {
  const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n);
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
function write() {
  if (!W) { const p = pool(); W = { list: weighted(p, Math.min(10, p.length)), i: 0, ok: 0, hint: 0, res: null }; }
  if (!W.list.length) { app.innerHTML = `<div class="stage">${scopeHTML()}<p class="sub center">Phần này chưa có tài khoản nào.</p></div>`; bindScope(() => { W = null; write(); }); return; }
  if (W.i >= W.list.length) return writeDone();
  const a = W.list[W.i], toSo = S.wdir === 'ten2so';
  const target = toSo ? a.so : a.ten;
  const hint = W.hint ? target.slice(0, W.hint) + '…' : '';
  app.innerHTML = `<div class="stage">
    ${scopeHTML()}
    <div class="scope"><label>Cách luyện</label>${chipsHTML('wd', S.wdir, [['ten2so', 'Nhìn tên, gõ số'], ['so2ten', 'Nhìn số, gõ tên']])}</div>
    <div class="prog"><span>Câu ${W.i + 1}/${W.list.length}</span><div class="bar"><i style="width:${W.i / W.list.length * 100}%"></i></div><span>Đúng ${W.ok}</span></div>
    <div class="q"><div class="ask">${toSo ? 'Gõ số hiệu của tài khoản' : 'Gõ tên của tài khoản'}</div><div class="what ${toSo ? '' : 'num'}">${esc(toSo ? label(a) : a.so)}</div>${hint ? `<div class="hint">Gợi ý: ${esc(hint)}</div>` : ''}</div>
    <form class="wform" id="wf" autocomplete="off"><input id="win" ${toSo ? 'inputmode="numeric" pattern="[0-9]*"' : ''} placeholder="${toSo ? 'Ví dụ 111' : 'Gõ tên, không dấu cũng được'}" aria-label="Câu trả lời" ${W.res ? 'disabled' : ''} value="${esc(W.val || '')}"><button class="btn">${W.res ? 'Tiếp' : 'Kiểm tra'}</button></form>
    <div class="row center" style="margin-top:10px">${W.res ? '' : '<button class="linkbtn" id="hint">Xin gợi ý</button><button class="linkbtn" id="skip">Chịu, xem đáp án</button>'}</div>
    <div id="res">${W.res || ''}</div>
  </div>`;
  bindScope(() => { W = null; write(); });
  app.querySelectorAll('[data-wd]').forEach(b => b.onclick = () => { S.wdir = b.dataset.wd; save(); W = null; write(); });
  const inp = $('#win');
  if (!W.res) inp.focus({ preventScroll: true });
  $('#wf').onsubmit = e => {
    e.preventDefault();
    if (W.res) { W.i++; W.res = null; W.hint = 0; W.val = ''; return write(); }
    checkWrite(a, inp.value, target, toSo);
  };
  if ($('#hint')) $('#hint').onclick = () => { W.hint = Math.min(target.length - 1, W.hint + (toSo ? 1 : 3)); W.val = inp.value; write(); };
  if ($('#skip')) $('#skip').onclick = () => checkWrite(a, '', target, toSo);
}
function checkWrite(a, val, target, toSo) {
  let good, close = false;
  if (toSo) good = val.replace(/\D/g, '') === target;
  else {
    const x = norm(val), y = norm(target);
    const r = y.length ? 1 - lev(x, y) / Math.max(x.length, y.length) : 0;
    good = x === y || r >= .85; close = good && x !== y;
  }
  grade(a.so, good); feedback(good);
  if (good) W.ok++;
  W.val = val;
  W.res = `<div class="res ${good ? 'ok' : 'bad'}">${good ? (close ? 'Gần đúng, heo cho qua nha!' : 'Chính xác!') : 'Chưa đúng rồi, đáp án là'}<span class="ans">${esc(a.so)} · ${esc(a.ten)}</span></div>`;
  write();
}
function writeDone() {
  const n = W.list.length, k = W.ok;
  if (k / n >= .8) rain();
  app.innerHTML = `<div class="stage"><div class="done-box">${pig(k / n >= .8 ? 'wow' : 'happy')}<div class="score">${k}/${n}</div>
    <h2>${k / n >= .8 ? 'Viết ra là nhớ lâu, giỏi ghê!' : 'Viết thêm vài lượt là thuộc liền'}</h2>
    <div class="row center" style="margin-top:16px"><button class="btn" id="again">Lượt mới</button><a class="btn ghost" href="#flash">Lật thẻ</a></div></div></div>`;
  $('#again').onclick = () => { W = null; write(); };
}

/* match */
let M = null, mT = null;
function match() {
  clearInterval(mT);
  if (!M) {
    const p = pool(); const seen = new Set(); const items = [];
    for (const a of shuffle(p)) { if (!seen.has(a.ten)) { seen.add(a.ten); items.push(a); } if (items.length === 6) break; }
    M = { items, left: shuffle(items), right: shuffle(items), sel: null, done: 0, t0: Date.now(), miss: 0 };
  }
  if (M.items.length < 2) { app.innerHTML = `<div class="stage">${scopeHTML()}<p class="sub center">Cần ít nhất 2 tài khoản để ghép.</p></div>`; bindScope(() => { M = null; match(); }); return; }
  app.innerHTML = `<div class="stage">
    ${scopeHTML()}
    <div class="prog"><span>Ghép ${M.done}/${M.items.length}</span><div class="bar"><i style="width:${M.done / M.items.length * 100}%"></i></div><span id="clock">0 giây</span></div>
    <p class="sub center">Chạm một số, rồi chạm tên đúng của nó.</p>
    <div class="mgrid"><div class="mcol">${M.left.map(a => `<button class="tile num" data-s="${esc(a.so)}">${esc(a.so)}</button>`).join('')}</div>
    <div class="mcol">${M.right.map(a => `<button class="tile" data-t="${esc(a.so)}">${esc(a.cap === 1 ? a.ten : label(a))}</button>`).join('')}</div></div>
    <div class="row center" style="margin-top:16px"><button class="btn ghost" id="newm">Bộ khác</button></div>
  </div>`;
  bindScope(() => { M = null; match(); });
  $('#newm').onclick = () => { M = null; match(); };
  const clock = $('#clock');
  mT = setInterval(() => { if (!document.body.contains(clock)) return clearInterval(mT); clock.textContent = Math.round((Date.now() - M.t0) / 1000) + ' giây'; }, 500);
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    app.querySelectorAll('[data-s]').forEach(x => x.classList.remove('sel'));
    b.classList.add('sel'); M.sel = b.dataset.s;
  });
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    if (!M.sel) { say('Chọn số bên trái trước nha 🐷'); return; }
    const sb = app.querySelector(`[data-s="${M.sel}"]`);
    if (b.dataset.t === M.sel) {
      b.classList.add('done'); sb.classList.add('done'); sb.classList.remove('sel');
      M.done++; grade(M.sel, true); M.sel = null;
      const prog = app.querySelector('.prog span'); prog.textContent = `Ghép ${M.done}/${M.items.length}`;
      app.querySelector('.prog .bar i').style.width = M.done / M.items.length * 100 + '%';
      if (M.done === M.items.length) matchDone(); else say(pick(MSG.ok), 'happy');
    } else {
      M.miss++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); say(pick(MSG.bad), 'sad'); tick();
    }
  });
}
function matchDone() {
  clearInterval(mT);
  const sec = Math.round((Date.now() - M.t0) / 1000);
  const best = S.best.match; const rec = !best || sec < best; if (rec) { S.best.match = sec; save(); }
  rain();
  app.innerHTML = `<div class="stage"><div class="done-box">${pig('wow')}<div class="score">${sec} giây</div>
    <h2>${rec ? 'Kỷ lục mới! Heo chạy theo không kịp 🏃' : `Kỷ lục của bạn là ${best} giây`}</h2>
    <p class="sub">${M.miss ? `Nhầm ${M.miss} lần` : 'Không nhầm lần nào luôn'}</p>
    <div class="row center"><button class="btn" id="again">Chơi tiếp</button></div></div></div>`;
  $('#again').onclick = () => { M = null; match(); };
}

/* list */
let LQ = '';
function list() {
  app.innerHTML = `<h2>Tra cứu hệ thống tài khoản</h2><p class="sub">Chạm vào tài khoản để xem ý nghĩa và tài khoản cấp 2. Chấm hồng là tài khoản đã thuộc.</p>
    <input class="search" id="q" type="search" placeholder="Tìm số hoặc tên, ví dụ 331 hoặc thue" value="${esc(LQ)}" aria-label="Tìm tài khoản"><div id="lst"></div>`;
  const q = $('#q');
  q.oninput = () => { LQ = q.value; drawList(); };
  drawList();
}
function drawList() {
  const k = norm(LQ);
  const hit = a => !k || a.so.startsWith(k) || norm(a.ten).includes(k) || (a.y && norm(a.y).includes(k));
  let html = '';
  for (const l of Object.keys(LOAI)) {
    const tops = ACC.filter(a => a.cap === 1 && a.loai === +l && (hit(a) || ACC.some(x => x.so.startsWith(a.so) && x.cap > 1 && hit(x))));
    if (!tops.length) continue;
    html += `<div class="lgrp"><h3>Loại ${l}: ${esc(LOAI[l].t)}</h3><small>${esc(LOAI[l].s)} · ${esc(LOAI[l].tang)}</small></div>`;
    html += tops.map(a => {
      const kids = ACC.filter(x => x.cap > 1 && x.so.startsWith(a.so));
      return `<details class="acc" ${k ? 'open' : ''}><summary><b>${esc(a.so)}</b><span>${esc(a.ten)}</span><span class="dot ${mastered(a) ? 'm' : ''}" title="${mastered(a) ? 'Đã thuộc' : 'Chưa thuộc'}"></span></summary>
        <div class="body"><div class="tags" style="justify-content:flex-start"><span class="tag ${a.du === 'N' ? 'n' : a.du === 'C' ? 'c' : ''}">${DU_LONG[a.du]}</span></div><p class="mean">${esc(a.y || '')}</p>
        ${kids.length ? `<ul class="kids">${kids.map(x => `<li><b>${esc(x.so)}</b>${x.cap === 3 ? '&nbsp;&nbsp;' : ''}${esc(x.ten)}${x.note ? ` <small>📌 ${esc(x.note)}</small>` : ''}</li>`).join('')}</ul>` : ''}</div></details>`;
    }).join('');
  }
  $('#lst').innerHTML = html || '<p class="sub center">Heo tìm không ra, thử chữ khác nha 🐽</p>';
}

/* tips */
function tips() {
  app.innerHTML = `<h2>Mẹo nhớ của Heo</h2><p class="sub">Đừng học vẹt 235 dòng. Nắm quy luật trước, phần còn lại nhớ rất nhanh.</p>
  <div class="tips">
    <div class="tip"><h3>Đọc số hiệu</h3><p><b>Chữ số đầu</b> cho biết loại (1 đến 9).</p><p><b>3 chữ số</b> là tài khoản cấp 1, <b>4 chữ số</b> là cấp 2, <b>5 chữ số</b> là cấp 3.</p><p>Ví dụ 3331: loại 3, TK cấp 1 là 333, cấp 2 là 3331.</p></div>
    <div class="tip"><h3>9 loại và bên tăng</h3><table class="tbl"><tr><th>Loại</th><th>Nội dung</th><th>Tăng bên</th></tr>
      ${Object.entries(LOAI).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v.t)}</td><td>${esc(v.tang.replace('Tăng bên ', ''))}</td></tr>`).join('')}</table>
      <p>Câu thần chú: <b>Tài sản, chi phí tăng Nợ. Nguồn vốn, doanh thu tăng Có.</b> Loại 5 đến 9 cuối kỳ kết chuyển hết nên không có số dư.</p></div>
    <div class="tip"><h3>Đuôi số hay gặp</h3><ul>
      <li><b>Đuôi 8</b> thường là "khác": 1288, 1388, 2118, 3388, 4118, 5118, 6278...</li>
      <li>Trong 111, 112: <b>1</b> tiền Việt Nam, <b>2</b> ngoại tệ, <b>3</b> vàng tiền tệ.</li>
      <li>Trong 623, 627, 641, 642: <b>1</b> nhân viên, <b>4</b> khấu hao, <b>7</b> dịch vụ mua ngoài, <b>8</b> bằng tiền khác.</li>
      <li>1331 là thuế GTGT của hàng hóa, dịch vụ; 1332 là của TSCĐ.</li></ul></div>
    <div class="tip"><h3>Cặp đối xứng 1 ↔ 3</h3><ul>
      <li><b>131</b> khách nợ mình ↔ <b>331</b> mình nợ người bán.</li>
      <li><b>136</b> phải thu nội bộ ↔ <b>336</b> phải trả nội bộ (đuôi 1, 2, 3, 8 khớp nhau).</li>
      <li><b>138</b> phải thu khác ↔ <b>338</b> phải trả khác; 1381 tài sản thiếu ↔ 3381 tài sản thừa.</li>
      <li><b>244</b> mình đem đi ký quỹ ↔ <b>344</b> người khác ký quỹ ở mình.</li>
      <li><b>243</b> tài sản thuế hoãn lại ↔ <b>347</b> thuế hoãn lại phải trả.</li>
      <li><b>133</b> thuế GTGT được khấu trừ ↔ <b>3331</b> thuế GTGT phải nộp.</li></ul></div>
    <div class="tip"><h3>Doanh thu ↔ chi phí</h3><ul>
      <li><b>511</b> doanh thu bán hàng ↔ <b>632</b> giá vốn hàng bán.</li>
      <li><b>515</b> doanh thu tài chính ↔ <b>635</b> chi phí tài chính (cùng đuôi 5).</li>
      <li><b>711</b> thu nhập khác ↔ <b>811</b> chi phí khác (cùng đuôi 11).</li>
      <li>Cuối kỳ tất cả đổ về <b>911</b> để tính lãi lỗ, rồi kết chuyển sang <b>421</b>.</li></ul></div>
    <div class="tip"><h3>Bảo hiểm trong 338</h3><ul>
      <li><b>3382</b> kinh phí công đoàn</li><li><b>3383</b> bảo hiểm xã hội</li><li><b>3384</b> bảo hiểm y tế</li><li><b>3386</b> bảo hiểm thất nghiệp</li>
      <li>Nhớ: "2 công đoàn, 3 xã hội, 4 y tế, 6 thất nghiệp".</li></ul></div>
    <div class="tip"><h3>Tài sản và tài khoản ghi giảm</h3><ul>
      <li>211, 212, 213 ↔ hao mòn <b>2141, 2142, 2143</b> (cùng thứ tự). 2147 là hao mòn BĐS đầu tư 217.</li>
      <li><b>229</b> dự phòng: 2291 cho 121, 2292 cho đầu tư vào đơn vị khác, 2293 cho phải thu khó đòi, 2294 cho hàng tồn kho.</li>
      <li>214 và 229 nằm bên tài sản nhưng <b>dư Có</b>. 419 cổ phiếu quỹ nằm bên vốn nhưng <b>dư Nợ</b>.</li></ul></div>
    <div class="tip"><h3>Hàng tồn kho đi theo dòng</h3><p><b>151</b> đang đi đường → <b>152</b> nguyên vật liệu, <b>153</b> công cụ → <b>154</b> sản xuất dở dang → <b>155</b> thành phẩm, <b>156</b> hàng hóa → <b>157</b> hàng gửi bán → <b>632</b> giá vốn.</p></div>
    <div class="tip"><h3>Chi phí sản xuất 62x</h3><p><b>621</b> nguyên vật liệu trực tiếp, <b>622</b> nhân công trực tiếp, <b>623</b> máy thi công, <b>627</b> sản xuất chung. Gom hết về <b>154</b> để tính giá thành.</p></div>
    <div class="tip"><h3>Một chỗ cần để ý</h3><p>Phụ lục 1 ghi 5212 là Giảm giá hàng bán, 5213 là Hàng bán bị trả lại. Điều 81 của Thông tư và file Excel ghi ngược lại: <b>5212 Hàng bán bị trả lại, 5213 Giảm giá hàng bán</b>. Web dùng theo Điều 81, nếu thầy cô dạy khác thì theo thầy cô nha.</p></div>
  </div>`;
}

/* ---------- Nguyên lý kế toán (chương 1–5) ---------- */
const NL = window.NGUYEN_LY || { CHAPTERS: [], TERMS: [], PRACTICE: [], CASE: null };
const TERMS = NL.TERMS.map(([en, vi, d, ch]) => ({ id: 'en:' + en.toLowerCase(), en, vi, d, ch }));
S.tch = S.tch || []; S.tmode = S.tmode || 'the'; S.tdir = S.tdir || 'en'; S.pch = S.pch || [];
const CHS = NL.CHAPTERS.map(c => c.n);
const chT = n => (NL.CHAPTERS.find(c => c.n === n) || {}).t || '';
const tMastered = t => card(t.id).b >= 3;
const tPool = () => TERMS.filter(t => !S.tch.length || S.tch.includes(t.ch));
const pPool = () => NL.PRACTICE.filter(p => !S.pch.length || S.pch.includes(p.ch));
function chScope(key, count) {
  const cur = S[key];
  return `<div class="scope"><label>Chương nào?</label><div class="chips">${['all'].concat(CHS).map(k => {
    const on = k === 'all' ? !cur.length : cur.includes(k);
    return `<button class="chip ${on ? 'on' : ''}" data-ch="${k}" aria-pressed="${on}" title="${k === 'all' ? 'Tất cả' : esc(chT(k))}">${k === 'all' ? 'Tất cả' : 'Chương ' + k}</button>`;
  }).join('')}</div>${count ? `<div class="count">${count}</div>` : ''}</div>`;
}
function bindCh(key, rerender) {
  app.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => {
    const k = b.dataset.ch;
    if (k === 'all') S[key] = [];
    else { const n = +k; S[key] = S[key].includes(n) ? S[key].filter(x => x !== n) : S[key].concat(n).sort(); }
    save(); rerender();
  });
}
const goCh = (key, n, hash) => { S[key] = [n]; save(); location.hash = hash; };

/* trang chính của phần nguyên lý + tóm tắt chương */
function hoc(arg) {
  const c = NL.CHAPTERS.find(x => String(x.n) === String(arg));
  if (c) return chapter(c);
  const tm = TERMS.filter(tMastered).length;
  app.innerHTML = `<h2>Nguyên lý kế toán</h2>
  <p class="sub">Tóm tắt 5 chương trên lớp, có giữ thuật ngữ tiếng Anh. Đọc tóm tắt, học thuật ngữ, rồi làm bài luyện có lời giải.</p>
  <div class="modes">
    ${[['tu', '🔤', 'Thuật ngữ Anh–Việt', `${TERMS.length} từ · đã thuộc ${tm}`], ['luyen', '📝', 'Luyện bài có lời giải', `${NL.PRACTICE.length} câu${S.best.luyen != null ? ` · cao nhất ${S.best.luyen}/10` : ''}`], ['tonghop', '🧾', 'Bài tổng hợp', 'Định khoản cả tháng, lập bảng cân đối thử']]
      .map(([h, i, t, d]) => `<a class="mode" href="#${h}"><span class="ic">${i}</span><span><b>${t}</b><span>${d}</span></span></a>`).join('')}
  </div>
  <section class="sec"><h2>Tóm tắt từng chương</h2>
  <div class="plan">${NL.CHAPTERS.map(c => {
    const ts = TERMS.filter(t => t.ch === c.n), m = ts.filter(tMastered).length;
    return `<div class="day"><span class="n">${c.n}</span><div><b>${esc(c.t)}</b><small>${esc(c.en)} · thuộc ${m}/${ts.length} thuật ngữ</small><div class="bar"><i style="width:${ts.length ? Math.round(m / ts.length * 100) : 0}%"></i></div></div><a class="btn ghost" href="#hoc-${c.n}">Đọc chương ${c.n}</a></div>`;
  }).join('')}</div></section>`;
}
function partHTML(p) {
  const body = p.table
    ? `<table class="tbl">${p.table.map((r, i) => `<tr>${r.map(x => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</table>`
    : `<ul>${p.items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  return `<div class="tip ${p.table ? 'wide' : ''}"><h3>${esc(p.h)}</h3>${body}</div>`;
}
function chapter(c) {
  const i = NL.CHAPTERS.indexOf(c), prev = NL.CHAPTERS[i - 1], next = NL.CHAPTERS[i + 1];
  app.innerHTML = `<p class="crumb"><a href="#hoc">Nguyên lý kế toán</a> › Chương ${c.n}</p>
  <h2>Chương ${c.n}: ${esc(c.t)}</h2><p class="sub"><i>${esc(c.en)}</i>. ${esc(c.goal)}</p>
  <div class="tips">${c.parts.map(partHTML).join('')}
    ${c.vn && c.vn.length ? `<div class="tip vn"><h3>Liên hệ Thông tư 200 🇻🇳</h3><ul>${c.vn.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
  </div>
  <div class="row center" style="margin-top:18px">
    <button class="btn" data-go="tu">Học thuật ngữ chương ${c.n}</button>
    <button class="btn ghost" data-go="luyen">Luyện câu hỏi chương ${c.n}</button>
    ${c.n === 3 ? '<a class="btn ghost" href="#tonghop">Bài tổng hợp</a>' : ''}
  </div>
  <div class="row center pager">${prev ? `<a class="linkbtn" href="#hoc-${prev.n}">← Chương ${prev.n}</a>` : '<span></span>'}${next ? `<a class="linkbtn" href="#hoc-${next.n}">Chương ${next.n} →</a>` : ''}</div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => goCh(b.dataset.go === 'tu' ? 'tch' : 'pch', c.n, b.dataset.go));
}

/* thuật ngữ: thẻ, trắc nghiệm, danh sách */
let T = null, TQ = null, TL = '';
function tu() {
  const p = tPool();
  const head = `<p class="crumb"><a href="#hoc">Nguyên lý kế toán</a> › Thuật ngữ</p>
    ${chScope('tch', `${p.length} thuật ngữ · đã thuộc ${p.filter(tMastered).length}`)}
    <div class="scope"><label>Học kiểu gì?</label>${chipsHTML('tm', S.tmode, [['the', 'Lật thẻ'], ['khoanh', 'Trắc nghiệm'], ['bang', 'Danh sách']])}
    ${S.tmode !== 'bang' ? `<label>Hỏi bằng</label>${chipsHTML('td', S.tdir, [['en', 'Tiếng Anh → nghĩa'], ['vi', 'Nghĩa → tiếng Anh']])}` : ''}</div>`;
  const bind = () => {
    bindCh('tch', () => { T = TQ = null; tu(); });
    app.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { S.tmode = b.dataset.tm; save(); T = TQ = null; tu(); });
    app.querySelectorAll('[data-td]').forEach(b => b.onclick = () => { S.tdir = b.dataset.td; save(); T = TQ = null; tu(); });
  };
  if (S.tmode === 'bang') {
    app.innerHTML = `<div class="stage">${head}<input class="search" id="tq" type="search" placeholder="Tìm tiếng Anh hoặc tiếng Việt" value="${esc(TL)}" aria-label="Tìm thuật ngữ"><div id="tlst"></div></div>`;
    bind();
    const q = $('#tq'); q.oninput = () => { TL = q.value; drawTerms(); }; drawTerms();
    return;
  }
  if (S.tmode === 'khoanh') return tquiz(head, bind);
  if (!T) {
    const now = Date.now();
    const due = p.filter(t => { const c = card(t.id); return c.b > 0 && c.d <= now; }).sort((x, y) => card(x.id).d - card(y.id).d);
    let q = due.concat(shuffle(p.filter(t => card(t.id).b === 0))).slice(0, 20), review = false;
    if (!q.length) { q = shuffle(p).slice(0, 20); review = true; }
    T = { q, done: 0, total: q.length, flipped: false, review };
  }
  const t = T.q[0];
  if (!t) {
    rain();
    app.innerHTML = `<div class="stage"><div class="done-box">${pig('wow')}<h2>Xong ${T.total} thuật ngữ rồi!</h2><p class="sub">Từ nào còn yếu heo sẽ nhắc lại đúng lúc.</p>
      <div class="row center"><button class="btn" id="more">Học thêm</button><button class="btn ghost" id="tk">Làm trắc nghiệm</button></div></div></div>`;
    $('#more').onclick = () => { T = null; tu(); };
    $('#tk').onclick = () => { S.tmode = 'khoanh'; save(); T = TQ = null; tu(); };
    return;
  }
  const en = S.tdir === 'en';
  app.innerHTML = `<div class="stage">${head}
    ${T.review ? '<p class="sub center">Đã ôn hết từ đến hạn, heo cho ôn thêm ngẫu nhiên nè.</p>' : ''}
    <div class="prog"><span>${T.done}/${T.total}</span><div class="bar"><i style="width:${T.done / T.total * 100}%"></i></div><span>${T.q.length} thẻ còn lại</span></div>
    <div class="flip ${T.flipped ? 'on' : ''}" id="card" role="button" tabindex="0" aria-label="Lật thẻ">
      <div class="flip-in"><div class="face"><div class="big-name ${en ? 'en' : ''}">${esc(en ? t.en : t.vi)}</div><div class="hint">${en ? 'Nghĩa là gì?' : 'Tiếng Anh là gì?'} Chạm để lật</div></div>
      <div class="face back"><div class="big-name en">${esc(t.en)}</div><div class="big-name" style="font-size:22px">${esc(t.vi)}</div><div class="mean">${esc(t.d)}</div><div class="tags"><span class="tag">Chương ${t.ch}: ${esc(chT(t.ch))}</span></div></div></div>
    </div>
    <div class="grade"><button class="btn no" id="no">Chưa nhớ 😵</button><button class="btn" id="yes">Nhớ rồi 🐷</button></div>
    <p class="hint center">Phím tắt: Space để lật, 1 chưa nhớ, 2 nhớ rồi</p></div>`;
  bind();
  const c = $('#card');
  c.onclick = () => { T.flipped = !T.flipped; c.classList.toggle('on', T.flipped); };
  c.onkeydown = e => { if (e.key === 'Enter') c.onclick(); };
  $('#no').onclick = () => answerTerm(false);
  $('#yes').onclick = () => answerTerm(true);
}
function answerTerm(good) {
  const t = T.q.shift();
  grade(t.id, good); feedback(good);
  if (good) T.done++; else T.q.splice(Math.min(3, T.q.length), 0, t);
  T.flipped = false; tu();
}
function drawTerms() {
  const k = norm(TL);
  const hit = t => !k || norm(t.en).includes(k) || norm(t.vi).includes(k);
  let html = '';
  for (const n of CHS) {
    const ts = tPool().filter(t => t.ch === n && hit(t));
    if (!ts.length) continue;
    html += `<div class="lgrp"><h3>Chương ${n}: ${esc(chT(n))}</h3></div><div class="terms">${ts.map(t => `<div class="term"><b>${esc(t.en)}</b><span>${esc(t.vi)}</span><small>${esc(t.d)}</small><i class="dot ${tMastered(t) ? 'm' : ''}"></i></div>`).join('')}</div>`;
  }
  $('#tlst').innerHTML = html || '<p class="sub center">Heo tìm không ra, thử chữ khác nha 🐽</p>';
}
function tquiz(head, bind) {
  const p = tPool();
  if (!TQ) {
    const pick10 = p.map(t => ({ t, k: Math.random() * (1 + (5 - card(t.id).b) + (card(t.id).w || 0) * 2) })).sort((x, y) => y.k - x.k).slice(0, Math.min(10, p.length)).map(x => x.t);
    TQ = { i: 0, ok: 0, list: pick10.map(t => {
      const same = shuffle(TERMS.filter(x => x !== t && x.ch === t.ch)), other = shuffle(TERMS.filter(x => x !== t && x.ch !== t.ch));
      const key = S.tdir === 'en' ? 'vi' : 'en', seen = new Set([t[key]]), ds = [];
      for (const x of same.concat(other)) { if (!seen.has(x[key])) { seen.add(x[key]); ds.push(x); } if (ds.length === 3) break; }
      return { t, key, opts: shuffle([t, ...ds]).map(x => ({ s: x[key], ok: x === t })) };
    }) };
  }
  if (TQ.i >= TQ.list.length) {
    const n = TQ.list.length, k = TQ.ok; if (k / n >= .8) rain();
    app.innerHTML = `<div class="stage"><div class="done-box">${pig(k / n >= .8 ? 'wow' : k / n >= .5 ? 'happy' : 'sad')}<div class="score">${k}/${n}</div>
      <h2>${k === n ? 'Thuộc làu luôn, heo quỳ 🙇' : k / n >= .8 ? 'Tiếng Anh chuyên ngành ngon rồi!' : 'Lật thẻ thêm chút rồi làm lại nha'}</h2>
      <div class="row center" style="margin-top:16px"><button class="btn" id="again">Lượt mới</button></div></div></div>`;
    $('#again').onclick = () => { TQ = null; tu(); };
    return;
  }
  const q = TQ.list[TQ.i];
  app.innerHTML = `<div class="stage">${head}
    <div class="prog"><span>Câu ${TQ.i + 1}/${TQ.list.length}</span><div class="bar"><i style="width:${TQ.i / TQ.list.length * 100}%"></i></div><span>Đúng ${TQ.ok}</span></div>
    <div class="q"><div class="ask">${q.key === 'vi' ? 'Thuật ngữ này nghĩa là gì?' : 'Tiếng Anh của từ này là gì?'}</div><div class="what ${q.key === 'vi' ? 'en' : ''}">${esc(q.key === 'vi' ? q.t.en : q.t.vi)}</div></div>
    <div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span><span>${esc(o.s)}</span></button>`).join('')}</div>
    <div class="after" id="after"></div></div>`;
  bind();
  const btns = [...app.querySelectorAll('.opt')];
  btns.forEach(b => b.onclick = () => {
    if (q.done) return; q.done = true;
    const i = +b.dataset.i, good = q.opts[i].ok;
    btns.forEach((x, j) => { x.disabled = true; if (q.opts[j].ok) x.classList.add('ok'); else if (j === i) x.classList.add('bad'); });
    grade(q.t.id, good); feedback(good); if (good) TQ.ok++;
    $('#after').innerHTML = `<div class="mean"><b>${esc(q.t.en)}</b> · ${esc(q.t.vi)}. ${esc(q.t.d)}</div><button class="btn" id="next">${TQ.i + 1 < TQ.list.length ? 'Câu tiếp' : 'Xem kết quả'} →</button>`;
    $('#next').onclick = () => { TQ.i++; tu(); };
    $('#next').focus({ preventScroll: true });
  });
}

/* luyện bài có lời giải */
let P = null;
function luyen() {
  const pool = pPool();
  if (!P) P = { i: 0, ok: 0, list: shuffle(pool).slice(0, 10).map(x => { const o = shuffle(x.o.map((s, j) => ({ s, ok: j === x.a }))); return { x, o }; }) };
  const head = `<p class="crumb"><a href="#hoc">Nguyên lý kế toán</a> › Luyện bài</p>${chScope('pch', `${pool.length} câu trong ngân hàng · mỗi lượt 10 câu`)}`;
  if (!P.list.length) { app.innerHTML = `<div class="stage">${head}<p class="sub center">Chưa có câu nào ở phần này.</p></div>`; bindCh('pch', () => { P = null; luyen(); }); return; }
  if (P.i >= P.list.length) {
    const n = P.list.length, k = P.ok; if (k / n >= .8) rain();
    if (n === 10 && k > (S.best.luyen || 0)) { S.best.luyen = k; save(); }
    app.innerHTML = `<div class="stage"><div class="done-box">${pig(k / n >= .8 ? 'wow' : k / n >= .5 ? 'happy' : 'sad')}<div class="score">${k}/${n}</div>
      <h2>${k === n ? 'Mười trên mười, đi thi được rồi đó!' : k / n >= .8 ? 'Vững lắm, thêm một lượt là chắc' : k / n >= .5 ? 'Ổn rồi, đọc lại lời giải câu sai nha' : 'Đọc lại tóm tắt chương rồi làm lại nha'}</h2>
      <div class="row center" style="margin-top:16px"><button class="btn" id="again">Lượt mới</button><a class="btn ghost" href="#hoc">Đọc tóm tắt</a></div></div></div>`;
    $('#again').onclick = () => { P = null; luyen(); };
    return;
  }
  const q = P.list[P.i];
  app.innerHTML = `<div class="stage">${head}
    <div class="prog"><span>Câu ${P.i + 1}/${P.list.length}</span><div class="bar"><i style="width:${P.i / P.list.length * 100}%"></i></div><span>Đúng ${P.ok}</span></div>
    <div class="q left"><div class="ask">Chương ${q.x.ch}: ${esc(chT(q.x.ch))}</div><div class="qtext">${esc(q.x.q)}</div></div>
    <div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span><span>${esc(o.s)}</span></button>`).join('')}</div>
    <div class="after" id="after"></div></div>`;
  bindCh('pch', () => { P = null; luyen(); });
  const btns = [...app.querySelectorAll('.opt')];
  btns.forEach(b => b.onclick = () => {
    if (q.done) return; q.done = true;
    const i = +b.dataset.i, good = q.o[i].ok;
    btns.forEach((x, j) => { x.disabled = true; if (q.o[j].ok) x.classList.add('ok'); else if (j === i) x.classList.add('bad'); });
    tick(); feedback(good); if (good) P.ok++;
    $('#after').innerHTML = `<div class="why"><b>Lời giải</b>${esc(q.x.why)}</div><button class="btn" id="next">${P.i + 1 < P.list.length ? 'Câu tiếp' : 'Xem kết quả'} →</button>`;
    $('#next').onclick = () => { P.i++; luyen(); };
    $('#next').focus({ preventScroll: true });
  });
}

/* bài tổng hợp có lời giải từng bước */
let CS = 0;
function tonghop() {
  const C = NL.CASE;
  if (!C) { app.innerHTML = '<p class="sub center">Chưa có bài tổng hợp.</p>'; return; }
  const sum = a => a.reduce((s, x) => s + x[1], 0);
  const bd = sum(C.bank.dr), bc = sum(C.bank.cr), bal = bd - bc;
  const td = C.tb.reduce((s, r) => s + r[1], 0), tc = C.tb.reduce((s, r) => s + r[2], 0);
  const steps = [
    ['Bước 1: Định khoản', `<table class="tbl"><tr><th>Ngày</th><th>Nợ</th><th>Có</th><th>Số tiền</th><th>TT200</th></tr>${C.tx.map(r => `<tr><td>${r[0]}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${r[4]}</td><td>${r[5]} / ${r[6]}</td></tr>`).join('')}</table><p class="hint">${esc(C.note)}</p>`],
    ['Bước 2: Khóa sổ tài khoản Ngân hàng', `<div class="tacc"><div><h4>Nợ</h4>${C.bank.dr.map(r => `<p><span>${esc(r[0])}</span><b>${r[1]}</b></p>`).join('')}<p class="tot"><span></span><b>${bd}</b></p></div>
      <div><h4>Có</h4>${C.bank.cr.map(r => `<p><span>${esc(r[0])}</span><b>${r[1]}</b></p>`).join('')}<p class="cd"><span>Balance c/d</span><b>${bal}</b></p><p class="tot"><span></span><b>${bd}</b></p></div></div>
      <p>Tổng Nợ ${bd}, tổng Có ${bc}. Ghi <b>Balance c/d ${bal}</b> bên Có cho hai bên bằng nhau. Ngày 1/7 số dư đầu kỳ <b>Balance b/d ${bal}</b> nằm bên Nợ. Các tài khoản khác làm y hệt.</p>`],
    ['Bước 3: Bảng cân đối thử ngày 30/6', `<table class="tbl"><tr><th>Tài khoản</th><th>Nợ</th><th>Có</th></tr>${C.tb.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1] || ''}</td><td>${r[2] || ''}</td></tr>`).join('')}<tr class="tot"><td><b>Cộng</b></td><td><b>${td}</b></td><td><b>${tc}</b></td></tr></table>
      <p>Hai cột bằng nhau nên ghi kép đúng về số học. Để ý: tài sản, chi phí, drawings nằm cột Nợ; vốn, nợ phải trả, doanh thu nằm cột Có.</p>`],
    ['Bước 4: Làm thêm, tính lãi và kiểm tra phương trình', `<ul>${C.extra.map(x => `<li>${x}</li>`).join('')}</ul>`]
  ];
  app.innerHTML = `<p class="crumb"><a href="#hoc">Nguyên lý kế toán</a> › Bài tổng hợp</p>
  <h2>${esc(C.t)}</h2><p class="sub">${esc(C.intro)} Tự làm ra giấy trước, rồi bấm từng bước để so.</p>
  <div class="tip wide"><h3>Các nghiệp vụ trong tháng</h3><ol class="txl">${C.tx.map(r => `<li><b>${r[0]}</b> ${esc(r[1])}</li>`).join('')}</ol></div>
  <div class="steps">${steps.map((s, i) => `<div class="tip wide step"><h3>${s[0]}</h3>${i < CS ? s[1] : `<button class="btn ghost" data-step="${i}">${i === CS ? 'Hiện lời giải' : 'Làm bước trước đã'}</button>`}</div>`).join('')}</div>
  ${CS ? '<div class="row center"><button class="linkbtn" id="hide">Ẩn lời giải, làm lại từ đầu</button></div>' : ''}`;
  app.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { if (+b.dataset.step === CS) { CS++; tick(); if (CS === steps.length) { rain(); say('Làm xong cả tháng sổ sách, giỏi quá 🐷✨', 'wow'); } tonghop(); } else say('Làm lần lượt từng bước nha 🐷'); });
  if ($('#hide')) $('#hide').onclick = () => { CS = 0; tonghop(); };
}

/* ---------- router ---------- */
const VIEWS = { home, flash, quiz, write, match, list, tips, hoc, tu, luyen, tonghop };
const NAV_OF = { tu: 'hoc', luyen: 'hoc', tonghop: 'hoc' };
function route() {
  const [h, arg] = location.hash.slice(1).split('-');
  const v = VIEWS[h] ? h : 'home';
  if (v !== 'match') clearInterval(mT);
  if (Q && Q.i >= Q.list.length) Q = null;
  if (W && W.i >= W.list.length) W = null;
  if (F && !F.q.length) F = null;
  if (M && M.done >= M.items.length) M = null;
  if (TQ && TQ.i >= TQ.list.length) TQ = null;
  if (P && P.i >= P.list.length) P = null;
  if (T && !T.q.length) T = null;
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (NAV_OF[v] || v)));
  VIEWS[v](arg);
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if (e.target.closest('input')) return;
  const h = location.hash.slice(1);
  const onFlash = h === 'flash' && F && F.q.length, onTerm = h === 'tu' && S.tmode === 'the' && T && T.q.length;
  if (!onFlash && !onTerm) return;
  if (e.key === ' ') { e.preventDefault(); const c = $('#card'); if (c) c.onclick(); }
  if (e.key === '1') onFlash ? answerFlash(false) : answerTerm(false);
  if (e.key === '2') onFlash ? answerFlash(true) : answerTerm(true);
});
route();
if (!S.seen) { S.seen = 1; save(); setTimeout(() => say('Chào bạn! Heo sẽ học cùng bạn nha 🐷'), 600); }

try {
  if ('serviceWorker' in navigator && location.protocol === 'https:' && window.self === window.top && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
} catch (e) {}
}
