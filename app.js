{
const M = window.MODUL || [];
const byId = id => M.find(m => m.id === id);
const app = document.getElementById('app');
const KEY = 'pendadaran-v1';

// ---------- penyimpanan ----------
let S = { topik: {}, kartu: {}, kuis: {}, sidang: {}, cek: {} };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const bag = (k, id) => (S[k][id] = S[k][id] || {});

// ---------- util ----------
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

function prog(m) {
  const t = Object.keys(bag('topik', m.id)).filter(k => bag('topik', m.id)[k]).length;
  const k = Object.values(bag('kartu', m.id)).filter(Boolean).length;
  const q = S.kuis[m.id]?.best || 0;
  const tot = m.topik.length + m.kartu.length + m.kuis.length;
  return { t, k, q, p: pct(t + k + q, tot) };
}
const allSidang = () => M.flatMap(m => m.sidang.map((s, i) => ({ ...s, m, key: m.id + ':' + i })));

// ---------- beranda ----------
function home() {
  const ps = M.map(prog);
  const avg = ps.length ? Math.round(ps.reduce((a, b) => a + b.p, 0) / ps.length) : 0;
  const cek = CHECKLIST.filter((_, i) => S.cek[i]).length;
  const rated = Object.keys(S.sidang).length;
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <h1>Siap pendadaran, satu bidang tiap kali.</h1>
    <p>Materi SDM, keuangan, operasional, dan pemasaran dalam bentuk ringkasan, flashcard, kuis, dan latihan sidang. Progresmu tersimpan otomatis di perangkat ini.</p>
    <div class="big">
      <div><div class="n">${avg}%</div><div class="lab">progres keseluruhan</div></div>
      <div style="flex:1;min-width:200px;max-width:420px"><div class="bar"><i style="width:${avg}%"></i></div></div>
    </div>
  </div></section>
  <div class="wrap">
    <div class="mods">${M.map((m, i) => `
      <a class="mod" href="#${m.id}" style="--c:${m.warna};background:${m.warna}">
        <h3>${esc(m.nama)}</h3><p>${esc(m.ringkas)}</p>
        <div class="bar"><i style="width:${ps[i].p}%"></i></div>
        <small>${ps[i].p}% · ${ps[i].t}/${m.topik.length} topik paham</small>
      </a>`).join('')}
    </div>
    <div class="row">
      <a class="tile" href="#simulasi"><h3>Simulasi sidang</h3><p>Pertanyaan acak dari prediksi dosen, dengan timer dan poin jawaban. ${rated ? rated + ' pertanyaan sudah dilatih.' : 'Belum ada yang dilatih.'}</p></a>
      <a class="tile" href="#checklist"><h3>Berkas pendaftaran</h3><p>${cek} dari ${CHECKLIST.length} berkas sudah siap.</p><div class="bar d" style="margin-top:10px"><i style="width:${pct(cek, CHECKLIST.length)}%"></i></div></a>
    </div>
  </div>`;
}

// ---------- modul ----------
function modul(m, tab) {
  const p = prog(m);
  const tabs = [['', 'Materi'], ['kartu', 'Flashcard'], ['kuis', 'Kuis'], ['sidang', 'Latihan sidang']];
  app.innerHTML = `
  <section class="mh" style="--c:${m.warna};background:${m.warna}"><div class="wrap">
    <h1>${esc(m.judul)}</h1>
    <p>${p.p}% dikuasai · ${p.t}/${m.topik.length} topik · ${p.k}/${m.kartu.length} kartu hafal · kuis terbaik ${p.q}/${m.kuis.length}</p>
    <div class="bar"><i style="width:${p.p}%"></i></div>
    <nav class="tabs scroll">${tabs.map(([k, l]) => `<a href="#${m.id}${k ? '-' + k : ''}" class="${tab === k ? 'on' : ''}">${l}</a>`).join('')}</nav>
  </div></section>
  <section class="sec wrap" id="isi" style="--c:${m.warna}"></section>`;
  const box = document.getElementById('isi');
  if (tab === 'kartu') kartu(m, box);
  else if (tab === 'kuis') kuis(m, box);
  else if (tab === 'sidang') simulasi(box, m.id);
  else materi(m, box);
}

function materi(m, box) {
  const done = bag('topik', m.id);
  box.innerHTML = `<p class="note">Buka topik, baca, lalu tandai kalau sudah paham. Kotak bertanda Tambahan berisi pengetahuan umum dari buku teks, bukan dari catatan.</p>` +
    m.topik.map(t => `
    <details class="t ${done[t.id] ? 'done' : ''}" data-id="${t.id}">
      <summary><span class="ck">${done[t.id] ? '✓' : ''}</span><span class="tt">${esc(t.judul)}</span></summary>
      <div class="tb">
        <p class="inti">${md(t.inti)}</p>
        <ul>${t.poin.map(x => `<li>${md(x)}</li>`).join('')}</ul>
        ${t.plus ? `<div class="plus"><b class="lab">Tambahan</b><ul>${t.plus.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>` : ''}
        ${t.contoh ? `<div class="cth"><b class="lab">Contoh</b>${md(t.contoh)}</div>` : ''}
        <button class="${done[t.id] ? 'ghost' : 'pri'}" data-tandai>${done[t.id] ? 'Batalkan tanda paham' : 'Tandai sudah paham'}</button>
      </div>
    </details>`).join('');
  box.onclick = e => {
    const b = e.target.closest('[data-tandai]'); if (!b) return;
    const d = b.closest('details'), id = d.dataset.id;
    done[id] = !done[id]; save();
    const open = [...box.querySelectorAll('details[open]')].map(x => x.dataset.id);
    modul(m, '');
    open.forEach(o => { const x = document.querySelector(`details[data-id="${o}"]`); if (x) x.open = true; });
  };
}

function kartu(m, box) {
  const known = bag('kartu', m.id);
  let mode = 'semua', order = m.kartu.map((_, i) => i), pos = 0;
  const list = () => mode === 'belum' ? order.filter(i => !known[i]) : order;
  function draw() {
    const L = list();
    if (!L.length) { box.innerHTML = `<div class="stage score"><h2>Semua kartu sudah hafal</h2><p class="note">Pilih "Semua kartu" untuk mengulang.</p><div class="ctl"><button data-a="semua">Semua kartu</button></div></div>`; return; }
    pos = Math.min(pos, L.length - 1);
    const i = L[pos], c = m.kartu[i];
    box.innerHTML = `<div class="stage">
      <div class="chips"><button data-a="semua" class="${mode === 'semua' ? 'on' : ''}">Semua kartu</button><button data-a="belum" class="${mode === 'belum' ? 'on' : ''}">Belum hafal saja</button><button data-a="acak">Acak urutan</button></div>
      <div class="meta"><span>Kartu ${pos + 1} dari ${L.length}</span><span>${Object.values(known).filter(Boolean).length}/${m.kartu.length} hafal</span></div>
      <div class="fc" id="fc" role="button" tabindex="0" aria-label="Balik kartu"><div class="in">
        <div class="s f">${esc(c[0])}<small>Ketuk untuk lihat jawaban</small></div>
        <div class="s b">${esc(c[1])}${known[i] ? '<small>Sudah hafal</small>' : ''}</div>
      </div></div>
      <div class="ctl"><button data-a="prev">← Sebelumnya</button><button data-a="next">Berikutnya →</button></div>
      <div class="ctl"><button data-a="belum-hafal">Belum hafal</button><button class="pri" data-a="hafal">Sudah hafal</button></div>
    </div>`;
  }
  const flip = () => document.getElementById('fc')?.classList.toggle('flip');
  box.onclick = e => {
    if (e.target.closest('#fc')) return flip();
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    const L = list(), i = L[pos];
    if (a === 'semua' || a === 'belum') { mode = a; pos = 0; }
    else if (a === 'acak') { order = shuffle(order); pos = 0; }
    else if (a === 'prev') pos = (pos - 1 + L.length) % L.length;
    else if (a === 'next') pos = (pos + 1) % L.length;
    else if (a === 'hafal' || a === 'belum-hafal') {
      known[i] = a === 'hafal'; save();
      if (!(mode === 'belum' && a === 'hafal')) pos = (pos + 1) % L.length;
    }
    draw();
  };
  box.onkeydown = e => {
    if (e.target.id === 'fc' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); flip(); }
  };
  draw();
}

function kuis(m, box) {
  let soal, n, benar, jawab;
  const mulai = () => { soal = shuffle(m.kuis).map(q => ({ ...q, urut: shuffle(q.o.map((_, i) => i)) })); n = 0; benar = 0; jawab = null; draw(); };
  function draw() {
    if (n >= soal.length) {
      const k = S.kuis[m.id] = S.kuis[m.id] || {}; const baru = benar > (k.best || 0);
      k.best = Math.max(k.best || 0, benar); k.last = benar; save();
      box.innerHTML = `<div class="stage score"><div class="n">${benar}/${soal.length}</div><h2>${benar === soal.length ? 'Sempurna!' : benar >= soal.length * .7 ? 'Bagus, tinggal sedikit lagi.' : 'Ayo ulangi materinya dulu.'}</h2>
        <p class="note">${baru ? 'Skor terbaik baru tersimpan.' : 'Skor terbaikmu ' + k.best + '/' + soal.length + '.'}</p>
        <div class="ctl"><button class="pri" data-a="ulang">Ulangi kuis</button><button onclick="location.hash='${m.id}'">Kembali ke materi</button></div></div>`;
      return;
    }
    const q = soal[n];
    box.innerHTML = `<div class="stage">
      <div class="meta"><span>Soal ${n + 1} dari ${soal.length}</span><span>Benar ${benar}</span></div>
      <div class="bar d" style="margin-top:6px"><i style="width:${pct(n, soal.length)}%"></i></div>
      <p class="q">${esc(q.t)}</p>
      <div class="opts">${q.urut.map(i => `<button data-o="${i}" class="${jawab === null ? '' : i === q.j ? 'ok' : i === jawab ? 'no' : ''}" ${jawab === null ? '' : 'disabled'}>${esc(q.o[i])}</button>`).join('')}</div>
      ${jawab === null ? '' : `<div class="fb"><b>${jawab === q.j ? 'Benar.' : 'Belum tepat. Jawabannya: ' + esc(q.o[q.j])}</b>${esc(q.p)}</div>
      <div class="ctl"><button class="pri" data-a="lanjut">${n + 1 < soal.length ? 'Soal berikutnya' : 'Lihat skor'}</button></div>`}
    </div>`;
  }
  box.onclick = e => {
    const o = e.target.closest('[data-o]');
    if (o && jawab === null) { jawab = +o.dataset.o; if (jawab === soal[n].j) benar++; return draw(); }
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'lanjut') { n++; jawab = null; draw(); box.scrollIntoView({ block: 'start' }); }
    if (a === 'ulang') mulai();
  };
  mulai();
}

// ---------- simulasi sidang ----------
let timerId = null;
function simulasi(box, fix) {
  let filt = fix || 'semua', durasi = 120, cur = null, buka = false, sisa = 0;
  const pool = () => allSidang().filter(s => filt === 'semua' || s.m.id === filt);
  function pick() {
    const P = pool();
    // prioritas: belum pernah dilatih atau dinilai kurang
    const w = P.map(s => ({ s, w: S.sidang[s.key] === 'lancar' ? 1 : S.sidang[s.key] === 'cukup' ? 2 : 4 }));
    let r = Math.random() * w.reduce((a, b) => a + b.w, 0);
    for (const x of w) { if ((r -= x.w) <= 0 && (!cur || x.s.key !== cur.key || P.length === 1)) return x.s; }
    return P[Math.floor(Math.random() * P.length)];
  }
  function stopT() { clearInterval(timerId); timerId = null; }
  function startT() {
    stopT(); sisa = durasi; if (!durasi) return;
    timerId = setInterval(() => {
      sisa--; const el = document.getElementById('tm');
      if (!el) return stopT();
      el.textContent = fmt(sisa); el.classList.toggle('low', sisa <= 15);
      if (sisa <= 0) { stopT(); el.textContent = 'Waktu habis'; }
    }, 1000);
  }
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  function next() { cur = pick(); buka = false; draw(); startT(); }
  function stats() {
    const P = pool(), v = P.map(s => S.sidang[s.key]);
    return { l: v.filter(x => x === 'lancar').length, c: v.filter(x => x === 'cukup').length, k: v.filter(x => x === 'kurang').length, tot: P.length };
  }
  function draw() {
    const st = stats();
    box.innerHTML = `<div class="stage">
      ${fix ? '' : `<h2>Simulasi sidang</h2><p class="note">Jawab dengan suara keras seolah di depan dosen penguji, lalu buka poin jawaban dan nilai dirimu sendiri. Pertanyaan yang kamu nilai kurang akan lebih sering muncul.</p>
      <div class="chips">${[['semua', 'Semua bidang'], ...M.map(m => [m.id, m.nama])].map(([k, l]) => `<button data-f="${k}" class="${filt === k ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>`}
      <div class="meta" style="align-items:center"><label for="dur">Waktu menjawab</label>
        <select id="dur">${[[0, 'Tanpa timer'], [60, '1 menit'], [120, '2 menit'], [180, '3 menit']].map(([v, l]) => `<option value="${v}" ${durasi === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      ${cur ? `<div class="sim" style="--c:${cur.m.warna}">
        <span class="tag" style="background:${cur.m.warna}">${esc(cur.m.nama)}</span>
        <p class="q">${esc(cur.t)}</p>
        ${durasi ? `<div class="timer" id="tm">${fmt(sisa || durasi)}</div>` : ''}
        ${buka ? `<div class="pts"><b>Poin yang sebaiknya kamu sebut</b><ul>${cur.poin.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <p class="note" style="margin:4px 0 8px">Seberapa lancar jawabanmu?</p>
          <div class="rate"><button data-r="kurang">Kurang</button><button data-r="cukup">Cukup</button><button class="pri" data-r="lancar" style="background:${cur.m.warna}">Lancar</button></div>`
        : `<div class="ctl"><button class="pri" style="background:${cur.m.warna}" data-a="buka">Lihat poin jawaban</button><button data-a="lewat">Lewati</button></div>`}
      </div>` : `<div class="ctl"><button class="pri" data-a="mulai">Mulai pertanyaan pertama</button></div>`}
      <div class="stat"><div><b>${st.l}</b><span>lancar</span></div><div><b>${st.c}</b><span>cukup</span></div><div><b>${st.k}</b><span>kurang</span></div></div>
      <p class="note" style="text-align:center">${st.tot - st.l - st.c - st.k} dari ${st.tot} pertanyaan belum dilatih</p>
    </div>`;
  }
  box.onclick = e => {
    const f = e.target.closest('[data-f]'); if (f) { filt = f.dataset.f; stopT(); cur = null; return draw(); }
    const r = e.target.closest('[data-r]'); if (r) { S.sidang[cur.key] = r.dataset.r; save(); return next(); }
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'mulai' || a === 'lewat') next();
    if (a === 'buka') { buka = true; const keep = sisa; draw(); if (!timerId) { /* timer sudah selesai */ } sisa = keep; }
  };
  box.onchange = e => { if (e.target.id === 'dur') { durasi = +e.target.value; if (cur) { draw(); startT(); } } };
  draw();
}

// ---------- checklist & sumber ----------
function checklist() {
  const n = CHECKLIST.filter((_, i) => S.cek[i]).length;
  app.innerHTML = `<section class="sec wrap"><div class="stage">
    <h1>Berkas pendaftaran</h1>
    <p class="note">${n} dari ${CHECKLIST.length} berkas siap. Centang yang sudah kamu siapkan.</p>
    <div class="bar d"><i style="width:${pct(n, CHECKLIST.length)}%"></i></div>
    <ul class="cl">${CHECKLIST.map((c, i) => `<li><label class="${S.cek[i] ? 'on' : ''}"><input type="checkbox" data-i="${i}" ${S.cek[i] ? 'checked' : ''}><span>${i + 1}. ${esc(c)}</span></label></li>`).join('')}</ul>
    <button data-a="reset" class="ghost">Kosongkan semua centang</button>
  </div></section>`;
  app.onchange = e => { const i = e.target.dataset.i; if (i == null) return; S.cek[i] = e.target.checked; save(); checklist(); };
  app.onclick = e => { if (e.target.closest('[data-a="reset"]')) { S.cek = {}; save(); checklist(); } };
}
function sumber() {
  app.innerHTML = `<section class="sec wrap"><div class="stage">
    <h1>Sumber materi</h1>
    <ul class="src">${SUMBER.map(s => `<li><b>${esc(s.nama)}</b><br><span class="note">${esc(s.ket)}</span></li>`).join('')}</ul>
    <h3>Progres belajar</h3>
    <p class="note">Progres tersimpan di browser perangkat ini saja, jadi HP dan laptop punya progres masing-masing.</p>
    <button data-a="hapus" class="ghost">Hapus semua progres di perangkat ini</button>
  </div></section>`;
  app.onclick = e => {
    const b = e.target.closest('[data-a="hapus"]'); if (!b) return;
    if (b.dataset.sure) { S = { topik: {}, kartu: {}, kuis: {}, sidang: {}, cek: {} }; save(); b.textContent = 'Progres sudah dihapus'; b.disabled = true; }
    else { b.dataset.sure = 1; b.textContent = 'Yakin? Ketuk sekali lagi untuk menghapus'; }
  };
}

// ---------- router ----------
function route() {
  clearInterval(timerId); timerId = null;
  app.onclick = app.onchange = null;
  const h = location.hash.slice(1) || 'beranda';
  const [id, tab = ''] = h.split('-');
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.n === id));
  document.querySelector('#nav a.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const m = byId(id);
  if (m) modul(m, ['kartu', 'kuis', 'sidang'].includes(tab) ? tab : '');
  else if (id === 'simulasi') { app.innerHTML = '<section class="sec wrap" id="isi"></section>'; simulasi(document.getElementById('isi')); }
  else if (id === 'checklist') checklist();
  else if (id === 'sumber') sumber();
  else home();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
}
