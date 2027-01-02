// Generator situs Pustaka Klasik Terbuka — tanpa dependensi eksternal.
// Sumber kebenaran: content/. Hasil: index.html, baca/*.html, halaman/*.html,
// assets/app.js (data katalog), data/books.json.
// Pakai: node tools/build.mjs [--check]
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Tautan "Data terstruktur" menunjuk berkas JSON yang sama di repo GitHub,
// bukan salinan di situs terbit: artifact Pages hanya berkas pembaca
// (content/ tidak diterbitkan) agar situs tidak menerbitkan isi dua kali.
const DATA_REPO = 'https://github.com/rino212/pustaka-klasik-terbuka/blob/main/';
const check = process.argv.includes('--check');
const outputs = new Map();
const readJSON = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const listJSON = (dir) => existsSync(join(root, dir))
  ? readdirSync(join(root, dir)).filter(f => f.endsWith('.json')).sort().map(f => ({ file: `${dir}/${f}`, data: readJSON(`${dir}/${f}`) }))
  : [];
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Markdown sangat terbatas untuk panel: **tebal**, *miring*, [teks](url), paragraf.
export function md(s = '') {
  return String(s).split(/\n{2,}/).map(block => {
    let t = esc(block.trim());
    t = t.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return t ? `<p>${t}</p>` : '';
  }).join('\n');
}
const inline = (s = '') => md(s).replace(/^<p>|<\/p>$/g, '');

// Daftar isi (keputusan Rino 2027-01-02): sisi kiri hanya label unit
// ("Unit 1"), sisi kanan judul tanpa awalan unit yang berulang
// ("Unit 1 — ...", bahkan "Unit 5 — Unit 5 — ..."). Dibersihkan di
// generator agar kitab lama dan baru semua bersih tanpa tambal per kitab.
const stripUnitPrefix = (t = '') => {
  let out = String(t).trim();
  for (;;) {
    const m = out.match(/^(?:Unit|Bab|Bagian|Hadis|Fasal|Kitab|Jilid)\s+\d+(?:\.\d+)?\s*[—–-]\s*/i);
    if (!m) break;
    out = out.slice(m[0].length).trim();
  }
  return out || String(t).trim();
};
const tocLeftLabel = (label, fallback) => {
  const m = String(label || '').trim().match(/^(Unit|Bab|Bagian|Hadis|Fasal|Kitab|Jilid)\s+(\d+(?:\.\d+)?)/i);
  return m ? `${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()} ${m[2]}` : (label || fallback);
};
const roman = (n) => ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV','XXV','XXVI','XXVII','XXVIII','XXIX','XXX','XXXI','XXXII','XXXIII','XXXIV','XXXV','XXXVI','XXXVII','XXXVIII','XXXIX','XL','XLI','XLII'][n - 1] || String(n);

const ICONS = {
  list: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  home: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".6" fill="currentColor"/>',
  display: '<path d="M5 19L12 5l7 14M7.6 14h8.8"/>',
  notes: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
  reflect: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>',
  source: '<path d="M6 3v18M6 5c3-1.6 6-1.6 9 0v13c-3-1.6-6-1.6-9 0M15 5c1-.5 2-.8 3-.8v13c-1 0-2 .3-3 .8"/>',
  theme: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  done: '<path d="M4.5 12.5l5 5L19.5 6.5"/>'
};
const iconBtn = (icon, label, attrs = '') =>
  `<button class="icon-btn" type="button" ${attrs} aria-label="${esc(label)}" title="${esc(label)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg></button>`;
const iconLink = (icon, label, href) =>
  `<a class="icon-btn" href="${esc(href)}" aria-label="${esc(label)}" title="${esc(label)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg></a>`;
const panel = (id, label, title, body) =>
  `<section class="panel" id="${id}" role="dialog" aria-modal="false" aria-label="${esc(label)}"><div class="grab" aria-hidden="true"></div><button class="close" type="button" aria-label="Tutup panel">×</button><h2>${esc(title)}</h2>${body}</section>`;
const displayPanel = (modes) => panel('panel-display', 'Tampilan baca', 'Tampilan baca',
  `<p class="panel-label">Bahasa</p><div class="choice-row">${modes.map(([m, l]) => `<button class="choice" type="button" data-set-mode="${m}" aria-pressed="false">${esc(l)}</button>`).join('')}</div>` +
  `<p class="panel-label">Ukuran huruf · <span data-size-label>Sedang</span></p><div class="choice-row"><button class="choice" type="button" data-action="font-minus" aria-label="Perkecil huruf">A−</button><button class="choice" type="button" data-action="font-plus" aria-label="Perbesar huruf">A+</button></div>`);
// Pasangan paragraf Khazanah Islam: satu baris .kpara berisi Indonesia
// (kiri) dan matn Arab/Persia/Jawi (kanan). Mode bawaan "both" tetap
// seperti semula — seluruh matn di atas, lalu seluruh Indonesia di bawah
// (CSS order) — mode "side" menampilkannya berdampingan kiri-kanan per
// paragraf seperti Klasik Dunia, "id"/"arab" menyembunyikan pasangannya.
const splitParas = (text) => String(text || '').split(/\n{2,}/).map(b => b.trim()).filter(Boolean);
const paraHtml = (block) => block.split('\n').map(line => esc(line.trim())).join('<br>');
const pairedKhazanah = (arabic, indonesian, arabCls, idCls, lang = 'ar') => {
  const ars = splitParas(arabic), ids = splitParas(indonesian);
  const n = Math.max(ars.length, ids.length);
  return Array.from({ length: n }, (_, i) =>
    `<div class="kpara"><p class="${idCls} k-id${ids[i] ? '' : ' k-empty'}"${ids[i] ? '' : ' aria-hidden="true"'}>${ids[i] ? paraHtml(ids[i]) : ''}</p><p class="${arabCls} k-ar${ars[i] ? '' : ' k-empty'}" lang="${esc(lang)}" dir="${['ar','fa','ms-Arab','ur','syr'].includes(lang) ? 'rtl' : 'ltr'}"${ars[i] ? '' : ' aria-hidden="true"'}>${ars[i] ? paraHtml(ars[i]) : ''}</p></div>`).join('\n');
};
// Label menu bahasa = bahasa teks pendamping yang sebenarnya, pendek:
// "Teks Belanda", "Teks Jerman", dst. Data lama tidak seragam: ada objek
// {code,label panjang}, ada string polos ("Belanda"), ada yang kosong
// (semua yang kosong terverifikasi teks Inggris). Keterangan sumber panjang
// tetap hidup di kolofon/deskripsi, bukan di tombol menu.
const LANG_NAME = { en: 'Inggris', de: 'Jerman', nl: 'Belanda', it: 'Italia', la: 'Latin', grc: 'Yunani', zh: 'Tionghoa', ru: 'Rusia', id: 'Indonesia', ms: 'Melayu', enm: 'Inggris Pertengahan', fa: 'Persia', ar: 'Arab', fr: 'Prancis' };
// Label utuh khusus yang bukan pola "Teks <bahasa>": code "und"
// (undetermined) adalah Naskah Voynich — transkripsi EVA atas bahasa
// yang belum terpecahkan, BUKAN teks Inggris. Jangan jatuhkan ke
// bawaan "Teks Inggris" (dikunci validator anti-regresi).
const LANG_LABEL = { und: 'Transkripsi EVA — bahasa belum terpecahkan' };
const LANG_BY_NAME = { Inggris: 'en', Jerman: 'de', Belanda: 'nl', Italia: 'it', Latin: 'la', Yunani: 'grc', Tionghoa: 'zh', Rusia: 'ru', Indonesia: 'id', Melayu: 'ms', Persia: 'fa', Arab: 'ar', Prancis: 'fr' };
const originalLang = (ch) => {
  const ol = ch.original_language;
  if (ch.book_slug === 'profil-fazlur-rahman') return { code: 'en', label: 'Istilah Inggris' };
  if (typeof ol === 'string') {
    if (/^(und\b|Transkripsi EVA)/i.test(ol)) return { code: 'und', label: LANG_LABEL.und };
    const name = Object.keys(LANG_BY_NAME).find(n => ol.startsWith(n)) || 'Inggris';
    return { code: LANG_BY_NAME[name], label: `Teks ${name}` };
  }
  const code = ol?.code || 'en';
  if (LANG_LABEL[code]) return { code, label: LANG_LABEL[code] };
  return { code, label: `Teks ${LANG_NAME[code] || 'Inggris'}` };
};
// Ruang Khusus terenkripsi: buku restricted TIDAK masuk katalog dan
// TIDAK ada plaintext-nya di repo — hanya ciphertext AES-256-GCM di
// content/ruang-khusus/paket.json (indeks) + paket-rk-*.json (bagian
// per buku, masing-masing jauh di bawah batas unggah; dibuat
// tools/enkripsi-ruang-khusus.mjs di mesin admin; generator CI tidak
// memegang kunci). Generator hanya menyalin indeks ke
// data/ruang-khusus.json dan tiap bagian ke data/ruang-khusus/; browser membuka
// dengan frasa kunci admin (assets/ruang-khusus.js). Penanda lama
// restricted:true di katalog kini DITOLAK validator karena katalog
// adalah plaintext. Gerbang di bawah hanya sisa jalur lama.
function restrictedGate(restricted) {
  if (!restricted) return '';
  const age = restricted.minAge || 18;
  return `<div class="restricted-gate" data-restricted-gate role="dialog" aria-modal="true" aria-labelledby="restricted-gate-title">
<div class="restricted-gate-card">
<p class="restricted-gate-kicker">Ruang Khusus · ${age}+</p>
<h2 id="restricted-gate-title">Peringatan isi</h2>
<p>Buku ini ditempatkan di Ruang Khusus dan tidak ditampilkan di katalog utama.${restricted.reason ? ` Alasan penempatan: ${esc(restricted.reason)}` : ''}</p>
<p>Isinya dapat memuat tema dewasa, polemik, atau pandangan sejarah yang tidak sejalan dengan nilai proyek dan bukan vonis atas orang masa kini. Baca dengan konteks dan sikap kritis.</p>
<p class="restricted-gate-note">Konfirmasi ini pernyataan usia pembaca, bukan verifikasi identitas. Buku Ruang Khusus yang terenkripsi hanya terbuka dengan kunci admin; halaman ini jalur lama.</p>
<button class="restricted-gate-confirm" type="button" data-restricted-confirm>Saya berusia ${age} tahun atau lebih — lanjutkan</button>
<a class="restricted-gate-back" href="../index.html">Kembali ke beranda</a>
</div>
</div>
<script>
(function () {
  var gate = document.querySelector('[data-restricted-gate]');
  if (!gate) return;
  function open() { gate.remove(); document.body.classList.remove('restricted-locked'); }
  try { if (sessionStorage.getItem('pkt-ruang-khusus-18') === '1') { open(); return; } } catch (e) {}
  document.body.classList.add('restricted-locked');
  var btn = gate.querySelector('[data-restricted-confirm]');
  if (btn) btn.addEventListener('click', function () {
    try { sessionStorage.setItem('pkt-ruang-khusus-18', '1'); } catch (e) {}
    open();
  });
})();
</script>`;
}
function readerShell({ title, description, bodyAttrs = '', main, iconbar, panels, counterSlug = '', restricted = null }) {
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(description)}">${restricted ? '\n<meta name="robots" content="noindex, nofollow">' : ''}
<title>${esc(title)} | Pustaka Klasik Terbuka</title>
<link rel="stylesheet" href="../assets/reader.css">
</head>
<body ${bodyAttrs}${counterSlug ? ` data-book-slug="${esc(counterSlug)}"` : ''}${restricted ? ' data-restricted="true"' : ''}>
<div class="progress" aria-hidden="true"></div>
<main class="book">
${main}
</main>
<nav class="iconbar" aria-label="Alat baca">${iconbar}</nav>
<div class="backdrop" aria-hidden="true"></div>
${panels}
<script src="../assets/reader.js"></script>${counterSlug ? '\n<script src="../assets/book-counter.js"></script>' : ''}${restrictedGate(restricted)}
</body>
</html>
`;
}
const tocSearch = `<div class="toc-search"><label class="toc-search-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input type="search" data-toc-search placeholder="Cari bab, kitab, atau nomor…" aria-label="Cari di dalam buku ini" autocomplete="off"><button type="button" data-toc-clear aria-label="Hapus pencarian" hidden>×</button></label><p class="toc-search-meta" data-toc-meta aria-live="polite"></p><p class="toc-empty" data-toc-empty hidden>Tidak ditemukan. Coba kata atau nomor lain.</p></div>`;
const standardBar = (backHref, backLabel, backIcon, doneKey, labels = {}) =>
  iconLink(backIcon, backLabel, backHref) +
  iconBtn('info', labels.info || 'Pengantar', 'data-panel-target="panel-info" aria-expanded="false"') +
  iconBtn('display', 'Bahasa dan ukuran huruf', 'data-panel-target="panel-display" aria-expanded="false"') +
  (labels.notes === null ? '' : iconBtn('notes', labels.notes || 'Catatan', 'data-panel-target="panel-notes" aria-expanded="false"')) +
  (labels.reflect === null ? '' : iconBtn('reflect', 'Untuk direnungkan', 'data-panel-target="panel-reflect" aria-expanded="false"')) +
  iconBtn('source', labels.source || 'Kolofon sumber', 'data-panel-target="panel-source" aria-expanded="false"') +
  iconBtn('theme', 'Mode gelap / terang', 'data-action="theme"') +
  iconBtn('done', 'Tandai selesai', `data-done-key="${esc(doneKey)}" aria-pressed="false"`);

// ---------- Katalog + beranda ----------
const catalog = readJSON('content/catalog.json').books;
const site = readJSON('content/site.json');
// Penanda Ruang Khusus per buku di content/catalog.json:
//   "restricted": true, "restricted_reason": "…", "restricted_min_age": 18
// Buku bertanda TIDAK masuk appBooks/data/books.json, sehingga tidak tampil
// di Paling banyak dibaca, Daftar semua judul, maupun pencarian katalog.
// Hanya halaman/ruang-khusus.html yang mendaftarnya, di balik konfirmasi usia.
const isRestricted = (b) => b?.restricted === true;
const publicCatalog = catalog.filter(b => !isRestricted(b));
const restrictedCatalog = catalog.filter(isRestricted);
const restrictedFor = (...ids) => {
  const entry = catalog.find(b => isRestricted(b)
    && (ids.includes(b.slug) || ids.some(id => b.read_url === `baca/${id}.html`)));
  return entry ? { slug: entry.slug, reason: entry.restricted_reason || '', minAge: entry.restricted_min_age || 18 } : null;
};
const appBooks = publicCatalog.map(b => ({
  slug: b.slug,
  title: b.title, original: b.original, author: b.author, collection: b.collection,
  category: b.category, status: b.status, minutes: b.minutes, color: b.color,
  description: b.description, updatedAt: b.updated_at, uploadOrder: b.upload_order, ...(b.read_url ? { readUrl: b.read_url, readLabel: 'Baca' } : {})
}));
outputs.set('data/books.json', JSON.stringify(publicCatalog.map(b => ({
  author: b.author, category: b.category, collection: b.collection, slug: b.slug,
  source: b.source, status: b.status, title_id: b.title, title_original: b.original, updated_at: b.updated_at, upload_order: b.upload_order
})), null, 2) + '\n');
const catalogSlugFor = (pageSlug) => catalog.find(b => b.read_url === `baca/${pageSlug}.html`)?.slug || pageSlug;
const catalogVersion = createHash('sha256').update(JSON.stringify(appBooks)).digest('hex').slice(0, 12);
outputs.set('assets/app.js', `// Dihasilkan oleh tools/build.mjs dari content/catalog.json — jangan edit manual.
const books = ${JSON.stringify(appBooks, null, 2)};

const PAGE_SIZE = 15;
const POPULAR_COUNT = 5;
const searchInput = document.querySelector('#searchInput');
const emptyState = document.querySelector('#emptyState');
const catalogCount = document.querySelector('#catalogCount');
const popularSection = document.querySelector('#popularSection');
const popularWorld = document.querySelector('#popularWorld');
const popularIslam = document.querySelector('#popularIslam');
const popularWorldWrap = document.querySelector('#popularWorldWrap');
const popularIslamWrap = document.querySelector('#popularIslamWrap');
const titleList = document.querySelector('#titleList');
const titleListHeading = document.querySelector('#titleListHeading');
const pagination = document.querySelector('#catalogPagination');
let activeCollection = 'Semua';
let currentPage = 1;
let visitCounts = null;

function escHtml(value) {
  return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function cardHtml(book) {
  return '<article class="book-card"><div class="cover" style="background:' + escHtml(book.color) + '">'
    + '<small>' + escHtml(book.collection) + '</small>'
    + '<strong>' + escHtml(book.title) + '</strong>'
    + '<span class="original" dir="auto">' + escHtml(book.author) + ' — ' + escHtml(book.original) + '</span>'
    + '<div class="cover-foot">'
    + (book.readUrl ? '<a class="read-button" href="' + escHtml(book.readUrl) + '">' + escHtml(book.readLabel || 'Baca') + '</a>' : '')
    + '</div></div></article>';
}
function popularFor(collection) {
  return books
    .map(function (book, index) { return { book: book, index: index }; })
    .filter(function (entry) { return entry.book.collection === collection && entry.book.readUrl; })
    .sort(function (a, b) {
      var countA = visitCounts && typeof visitCounts[a.book.slug] === 'number' ? visitCounts[a.book.slug] : -1;
      var countB = visitCounts && typeof visitCounts[b.book.slug] === 'number' ? visitCounts[b.book.slug] : -1;
      return countB - countA || a.index - b.index;
    })
    .slice(0, POPULAR_COUNT)
    .map(function (entry) { return entry.book; });
}
function filteredBooks() {
  const query = searchInput.value.trim().toLowerCase();
  return books.filter(book => {
    const matchesCollection = activeCollection === 'Semua' || book.collection === activeCollection;
    const haystack = (book.title + ' ' + book.original + ' ' + book.author + ' ' + book.category + ' ' + book.description).toLowerCase();
    return matchesCollection && haystack.includes(query);
  }).sort(function (a, b) { return (b.uploadOrder || 0) - (a.uploadOrder || 0); });
}
function renderPopular() {
  const searching = searchInput.value.trim() !== '';
  popularSection.hidden = searching;
  popularWorldWrap.hidden = activeCollection === 'Khazanah Islam';
  popularIslamWrap.hidden = activeCollection === 'Klasik Dunia';
  popularWorld.innerHTML = popularFor('Klasik Dunia').map(cardHtml).join('');
  popularIslam.innerHTML = popularFor('Khazanah Islam').map(cardHtml).join('');
}
function renderTitleList() {
  const visible = filteredBooks();
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageBooks = visible.slice(start, start + PAGE_SIZE);
  titleListHeading.textContent = searchInput.value.trim() ? 'Hasil pencarian' : 'Daftar semua judul — terbaru dulu';
  titleList.innerHTML = pageBooks.map(function (book, i) {
    const label = '<span class="title-num">' + (start + i + 1) + '</span>'
      + '<span class="title-main"><strong>' + escHtml(book.title) + '</strong>'
      + '<small dir="auto">' + escHtml(book.author) + ' — ' + escHtml(book.original) + '</small></span>'
      + '<span class="title-collection">' + escHtml(book.collection) + '</span>';
    return '<li>' + (book.readUrl
      ? '<a class="title-row" href="' + escHtml(book.readUrl) + '">' + label + '<span class="title-read">Baca</span></a>'
      : '<span class="title-row is-soon">' + label + '<span class="title-soon">Dalam penyiapan</span></span>')
      + '</li>';
  }).join('');
  emptyState.hidden = visible.length !== 0;
  catalogCount.textContent = visible.length + ' dari ' + books.length + ' judul';
  // Pagination ringkas: ‹ 1 … 4 5 6 … 10 › — jendela sekitar halaman aktif,
  // halaman pertama & terakhir selalu tampil, celah jadi elipsis.
  const pageWindow = [];
  for (let page = 1; page <= totalPages; page++) {
    if (totalPages <= 7 || page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1) pageWindow.push(page);
    else if (pageWindow[pageWindow.length - 1] !== '…') pageWindow.push('…');
  }
  let buttons = '<button type="button" class="page-button page-arrow" data-page="' + (currentPage - 1) + '" aria-label="Halaman sebelumnya"'
    + (currentPage === 1 ? ' disabled' : '') + '>‹</button>';
  for (const page of pageWindow) {
    if (page === '…') { buttons += '<span class="page-ellipsis" aria-hidden="true">…</span>'; continue; }
    buttons += '<button type="button" class="page-button' + (page === currentPage ? ' active' : '')
      + '" data-page="' + page + '" aria-label="Halaman ' + page + '"'
      + (page === currentPage ? ' aria-current="page"' : '') + '>' + page + '</button>';
  }
  buttons += '<button type="button" class="page-button page-arrow" data-page="' + (currentPage + 1) + '" aria-label="Halaman berikutnya"'
    + (currentPage === totalPages ? ' disabled' : '') + '>›</button>';
  pagination.innerHTML = totalPages > 1 ? buttons : '';
  pagination.hidden = totalPages <= 1;
}
function renderBooks() {
  renderPopular();
  renderTitleList();
}
pagination.addEventListener('click', function (event) {
  const button = event.target.closest('[data-page]');
  if (!button || button.disabled) return;
  currentPage = Number(button.dataset.page);
  renderTitleList();
  document.querySelector('#daftar-judul').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
function setCollection(collection) {
  activeCollection = collection;
  currentPage = 1;
  document.querySelectorAll('.filter').forEach(button => {
    button.classList.toggle('active', button.dataset.collection === collection);
  });
  renderBooks();
}
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => setCollection(button.dataset.collection));
});
document.querySelectorAll('[data-filter-collection]').forEach(button => {
  button.addEventListener('click', () => {
    setCollection(button.dataset.filterCollection);
    document.querySelector('#katalog').scrollIntoView({behavior:'smooth'});
  });
});
searchInput.addEventListener('input', function () { currentPage = 1; renderBooks(); });

const themeToggle = document.querySelector('#themeToggle');
if (localStorage.getItem('pkt-theme') === 'dark') document.body.classList.add('dark');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('pkt-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

renderBooks();

// Penghitung kunjungan beranda (Abacus, tanpa akun). Elemen tampil sejak awal
// dengan label kecil; angka menyusul. 'hit' hanya sekali per sesi: penanda sesi
// ditulis SEBELUM hit dikirim, jadi timeout/respons hilang tidak memicu hit ulang
// (tidak menghitung ganda) — semua percobaan berikutnya 'get' yang idempoten,
// dengan backoff. Bila semua gagal, label tetap tampil tanpa angka.
// Blok ini sengaja SEBELUM permintaan urutan populer (puluhan 'get' per buku)
// agar hit tidak antre di belakangnya dan kehabisan timeout.
(function () {
  var el = document.getElementById('visitorCount');
  if (!el) return;
  el.hidden = false;
  el.textContent = 'Pengunjung beranda: …';
  if (!window.fetch) { el.textContent = 'Pengunjung beranda'; return; }
  var counted = false;
  try { counted = sessionStorage.getItem('pkt-visitor-counted') === '1'; } catch (e) {}
  var retryDelays = [1000, 3000, 6000];
  function attempt(action, retryIndex) {
    if (action === 'hit') {
      try { sessionStorage.setItem('pkt-visitor-counted', '1'); } catch (e) {}
    }
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
    fetch('https://abacus.jasoncameron.dev/' + action + '/pustaka-klasik-terbuka/beranda',
          { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        if (!d || typeof d.value !== 'number' || d.value < 1) throw new Error('nilai tidak valid');
        el.textContent = 'Pengunjung beranda tercatat: ' + d.value.toLocaleString('id-ID');
        el.hidden = false;
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        if (retryIndex < retryDelays.length) {
          setTimeout(function () { attempt('get', retryIndex + 1); }, retryDelays[retryIndex]);
        } else {
          el.textContent = 'Pengunjung beranda';
          el.hidden = false;
        }
      });
  }
  attempt(counted ? 'get' : 'hit', 0);
})();

// Urutan "Paling banyak dibaca": kunjungan daftar isi per buku (Abacus).
// Belum ada data / layanan gagal -> urutan katalog tetap tampil.
(function () {
  if (!window.fetch) return;
  const readable = books.filter(book => book.readUrl);
  const requests = readable.map(book => {
    const ctrl = ('AbortController' in window) ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 3500) : null;
    return fetch('https://abacus.jasoncameron.dev/get/pustaka-klasik-terbuka/buku-' + encodeURIComponent(book.slug),
          { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        return { slug: book.slug, value: d && typeof d.value === 'number' ? d.value : null };
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        return { slug: book.slug, value: null };
      });
  });
  Promise.all(requests).then(function (results) {
    const counts = {};
    let found = false;
    results.forEach(function (result) {
      if (typeof result.value === 'number') { counts[result.slug] = result.value; found = true; }
    });
    if (!found) return;
    visitCounts = counts;
    renderPopular();
  });
})();
`);

outputs.set('assets/book-counter.js', `// Dihasilkan oleh tools/build.mjs — penghitung kunjungan daftar isi per buku (Abacus).
(function () {
  var slug = document.body.getAttribute('data-book-slug');
  if (!slug || !window.fetch) return;
  var key = 'pkt-book-counted-' + slug;
  try { if (sessionStorage.getItem(key) === '1') return; } catch (e) {}
  var ctrl = ('AbortController' in window) ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
  fetch('https://abacus.jasoncameron.dev/hit/pustaka-klasik-terbuka/buku-' + encodeURIComponent(slug),
        { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(function () {
      if (timer) clearTimeout(timer);
      try { sessionStorage.setItem(key, '1'); } catch (e) {}
    })
    .catch(function () { if (timer) clearTimeout(timer); });
})();
`);

outputs.set('index.html', `<!doctype html>
<!-- Dihasilkan oleh tools/build.mjs dari content/site.json + content/catalog.json — jangan edit manual. -->
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(site.meta_description)}">
  <title>${esc(site.title)}</title>
  <link rel="stylesheet" href="assets/styles.css">
</head>
<body>
  <header class="site-header">
    <a class="brand" href="#atas" aria-label="Pustaka Klasik Terbuka">
      <span class="brand-mark" aria-hidden="true">۞</span>
      <span><strong>Pustaka Klasik</strong><small>Terbuka</small></span>
    </a>
    <nav aria-label="Navigasi utama">
      <a href="#koleksi">Koleksi</a>
      <a href="#katalog">Katalog</a>
      <a href="#cara-kerja">Cara kerja</a>
      <a href="#peta-jalan">Peta jalan</a>
      <a href="halaman/ruang-khusus.html">Ruang Khusus</a>
    </nav>
    <button id="themeToggle" class="icon-button" type="button" aria-label="Ganti mode gelap">☾</button>
  </header>

  <main id="atas">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">${esc(site.hero_eyebrow)}</p>
        <h1>${esc(site.hero_title)}</h1>
        <p class="lead">${esc(site.hero_lead)}</p>
        <div class="hero-actions">
          <a class="button primary" href="#katalog">Mulai menjelajah</a>
          <a class="button ghost" href="#koleksi">Lihat dua koleksi</a>
        </div>
        <ul class="hero-points">
${site.hero_points.map(p => `          <li>✓ ${esc(p)}</li>`).join('\n')}
        </ul>
      </div>
      <div class="hero-books" aria-hidden="true">
        <div class="floating-book book-a"><span>PLATO</span><strong>Pembelaan<br>Sokrates</strong><small>Filsafat</small></div>
        <div class="floating-book book-b"><span>الإمام النووي</span><strong>Al-Arba‘in<br>an-Nawawiyah</strong><small>Hadis</small></div>
        <div class="floating-book book-c"><span>MARY SHELLEY</span><strong>Frankenstein</strong><small>Novel klasik</small></div>
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
      </div>
    </section>

    <section id="koleksi" class="section">
      <div class="section-heading">
        <p class="eyebrow">Dua sayap, satu perpustakaan</p>
        <h2>Berakar pada tradisi, terbuka pada dunia</h2>
      </div>
      <div class="collection-grid">
${site.collections.map((c, i) => `        <article class="collection-card ${i === 0 ? 'world' : 'islam'}">
          <span class="collection-icon">${esc(c.icon)}</span>
          <h3>${esc(c.name)}</h3>
          <p>${esc(c.description)}</p>
          <button type="button" data-filter-collection="${esc(c.name)}">${esc(c.button)}</button>
        </article>`).join('\n')}
      </div>
      <p class="note"><strong>Prinsip kami:</strong> ${esc(site.principle)}</p>
    </section>

    <section id="katalog" class="section catalog-section">
      <div class="section-heading row">
        <div>
          <p class="eyebrow">Katalog</p>
          <h2>Paling banyak dibaca</h2>
        </div>
        <p id="catalogCount" class="count"></p>
      </div>
      <div class="controls">
        <label class="search"><span aria-hidden="true">⌕</span><input id="searchInput" type="search" placeholder="Cari judul, pengarang, atau tema…"></label>
        <div class="filter-group" role="group" aria-label="Filter koleksi">
          <button type="button" class="filter active" data-collection="Semua">Semua</button>
          <button type="button" class="filter" data-collection="Klasik Dunia">Klasik Dunia</button>
          <button type="button" class="filter" data-collection="Khazanah Islam">Khazanah Islam</button>
        </div>
      </div>
      <div id="popularSection">
        <p class="popular-note">Lima judul teratas tiap koleksi berdasarkan kunjungan halaman daftar isi tiap buku sejak penghitung per buku dipasang. Sebelum datanya terkumpul, urutan katalog yang tampil.</p>
        <div id="popularWorldWrap" class="popular-wrap">
          <h3 class="popular-heading">Klasik Dunia</h3>
          <div id="popularWorld" class="book-grid"></div>
        </div>
        <div id="popularIslamWrap" class="popular-wrap">
          <h3 class="popular-heading">Khazanah Islam</h3>
          <div id="popularIslam" class="book-grid"></div>
        </div>
      </div>
      <div id="daftar-judul" class="title-index">
        <h3 id="titleListHeading" class="popular-heading">Daftar semua judul — terbaru dulu</h3>
        <ol id="titleList" class="title-list"></ol>
        <p id="emptyState" class="empty" hidden>Belum ada buku yang cocok. Coba kata kunci lain.</p>
        <nav id="catalogPagination" class="pagination" aria-label="Halaman daftar judul"></nav>
      </div>
    </section>

    <section id="cara-kerja" class="section">
      <div class="section-heading">
        <p class="eyebrow">Permanen sejak fondasi</p>
        <h2>Bukan sekadar halaman web</h2>
      </div>
      <div class="steps">
${site.steps.map((s, i) => `        <article><span>${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('\n')}
      </div>
    </section>

    <section id="peta-jalan" class="section roadmap">
      <div>
        <p class="eyebrow">Dibangun perlahan, tetapi nyata</p>
        <h2>Peta jalan awal</h2>
        <p>${esc(site.roadmap_lead)}</p>
      </div>
      <ol>
${site.roadmap.map(r => `        <li><strong>${esc(r.title)}</strong><span>${inline(r.text)}</span></li>`).join('\n')}
      </ol>
    </section>
  </main>

  <footer>
    <strong>Pustaka Klasik Terbuka</strong>
    <p>${esc(site.footer)} <a href="halaman/tentang-proyek.html">Tentang proyek</a> · <a href="halaman/ruang-khusus.html">Ruang Khusus (18+)</a></p>
    <p class="visitor-count" id="visitorCount" aria-live="polite">Pengunjung beranda: …</p>
  </footer>
  <script src="assets/app.js?v=${catalogVersion}"></script>
</body>
</html>
`);

// ---------- Buku & bab Klasik Dunia ----------
const classicBooks = listJSON('content/klasik-dunia/books');
const chapters = listJSON('content/klasik-dunia/chapters')
  .sort((a, b) => a.data.book_slug.localeCompare(b.data.book_slug) || (a.data.sort_order ?? a.data.number) - (b.data.sort_order ?? b.data.number));
for (const { data: book } of classicBooks) {
  const own = chapters.filter(c => c.data.book_slug === book.slug);
  if (!own.length || !book.toc_slug) continue;
  const tocItems = own.map(({ data: ch }) =>
    `<li><a href="${esc(ch.page_slug)}.html"><span class="num">${esc(tocLeftLabel(ch.toc_label, roman(ch.number)))}</span><span class="t">${esc(stripUnitPrefix(ch.title_id))}</span><span class="st">${esc(ch.status)}</span></a></li>`).join('');
  const nextNum = own.length + 1;
  outputs.set(`baca/${book.toc_slug}.html`, readerShell({
    restricted: restrictedFor(book.slug, book.toc_slug),
    counterSlug: restrictedFor(book.slug, book.toc_slug) ? '' : catalogSlugFor(book.toc_slug),
    title: `${book.title_id} — Daftar Isi`,
    description: `Daftar isi ${book.title_id} karya ${book.author_name} dalam Bahasa Indonesia.`,
    main: `<p class="kicker">${esc(book.author_name)} · ${esc(book.title_original)}</p>
<h1 class="chapter-title">${esc(book.title_id)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<p class="toc-lead">${esc(book.toc_lead || book.description)}</p>
${tocSearch}<ol class="toc">${tocItems}${book.completed ? `<li><span class="soon"><span class="num">❦</span><span class="t">Selesai</span><span class="st">${esc(book.completed_toc_note || `${own.length} bab editorial`)}</span></span></li>` : `<li><span class="soon"><span class="num">${esc(book.next_label || roman(nextNum))}</span><span class="t">Bab berikutnya</span><span class="st">Dalam penyiapan</span></span></li>`}</ol>
<div class="endmark" aria-hidden="true">· ❦ ·</div>`,
    iconbar: iconLink('home', 'Kembali ke katalog', '../index.html#katalog') +
      iconBtn('info', 'Tentang buku ini', 'data-panel-target="panel-info" aria-expanded="false"') +
      iconBtn('theme', 'Mode gelap / terang', 'data-action="theme"'),
    panels: panel('panel-info', 'Tentang buku ini', 'Tentang buku ini',
      `<h3>Kolofon sumber</h3>${md(book.source?.note ? `Teks sumber: ${book.source_name}. ${book.source.note}` : `Teks sumber: ${book.source_name}.`)}<p><strong>Status kualitas:</strong> ${esc(book.quality_status)}. <strong>Lisensi terjemahan:</strong> ${esc(book.translation_license)}.</p>`)
  }));
}
for (const { file, data: ch } of chapters) {
  const book = classicBooks.find(b => b.data.slug === ch.book_slug)?.data || {};
  const siblings = chapters.filter(c => c.data.book_slug === ch.book_slug).map(c => c.data);
  const idx = siblings.findIndex(c => c.slug === ch.slug);
  const prev = siblings[idx - 1], next = siblings[idx + 1];
  let lastSpeaker = null;
  const paras = ch.paragraphs.map((p, i) => {
    const showSpeaker = p.speaker && p.speaker !== lastSpeaker;
    if (p.speaker) lastSpeaker = p.speaker;
    const sp = showSpeaker ? `<span class="speaker">${esc(p.speaker)}</span> — ` : '';
    const cls = ['para', p.speaker ? 'dialogue' : '', p.speaker === 'Surat tuduhan' ? 'quote' : '', i === 0 && ch.number === 1 ? 'dropcap' : ''].filter(Boolean).join(' ');
    const ref = p.id.replace(/^.*?(\d+\.\d+)$/, '$1');
    return `<p class="${cls}" id="${esc(p.id)}" data-ref="${esc(ref)}"><span class="t-id">${sp}${esc(p.indonesian)}</span><span class="t-en" lang="${esc(originalLang(ch).code)}">${sp}${esc(p.english)}</span></p>`;
  }).join('\n');
  const nav = `<nav class="chapter-nav" aria-label="Navigasi bab">${prev ? `<a href="${esc(prev.page_slug)}.html"><small>← Bab ${prev.number}</small>${esc(prev.title_id)}</a>` : `<a href="${esc(book.toc_slug || '../index')}.html"><small>← Daftar isi</small>${esc(book.title_id || 'Katalog')}</a>`}${next ? `<a class="next" href="${esc(next.page_slug)}.html"><small>Bab ${next.number} →</small>${esc(next.title_id)}</a>` : book.completed ? `<span class="next"><small>Selesai</small>${esc(book.completed_nav_label || `Akhir ${book.title_id}`)}</span>` : `<span class="next"><small>Bab berikutnya</small>Dalam penyiapan</span>`}</nav>`;
  outputs.set(`baca/${ch.page_slug}.html`, readerShell({
    restricted: restrictedFor(ch.book_slug, book.toc_slug),
    title: `${ch.kicker_label || 'Bab ' + ch.number} — ${ch.title_id}`,
    description: ch.meta_description,
    bodyAttrs: `data-mode="id" data-mode-key="${esc(ch.mode_key || 'pkt-' + ch.book_slug + '-mode')}"`,
    main: `<p class="kicker">${esc(ch.author_name)} · ${esc(book.title_original || '')} · ${esc(ch.kicker_label || 'Bab ' + ch.number)}</p>
<h1 class="chapter-title">${esc(ch.title_id)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<div class="text">
${paras}
</div>
<div class="endmark" aria-hidden="true">· ❦ ·</div>
${nav}`,
    iconbar: standardBar(`${book.toc_slug}.html`, `Daftar isi ${book.title_id}`, 'list', ch.done_key || `pkt-${ch.slug}-done`,
      { info: 'Pengantar bab', notes: ch.syarah ? 'Syarah, glosarium, dan catatan penerjemah' : 'Glosarium dan catatan penerjemah' }),
    panels:
      panel('panel-info', 'Sebelum membaca', 'Sebelum membaca', md(ch.intro)) +
      displayPanel([['id', 'Bahasa Indonesia'], ['side', 'Berdampingan'], ['en', originalLang(ch).label]]) +
      panel('panel-notes', 'Catatan', 'Catatan',
        `<h3>Glosarium singkat</h3><div class="glossary">${(ch.glossary || []).map(g => `<article><h3>${esc(g.term)}</h3><p>${inline(g.definition)}</p></article>`).join('')}</div>` +
        `<h3>Catatan penerjemah</h3><ul>${(ch.translator_notes || []).map(n => `<li>${inline(n)}</li>`).join('')}</ul>` +
        (ch.syarah ? `<h3>Syarah</h3><h3>Makna global</h3>${md(ch.syarah.global_meaning || '')}<h3>Syarah per frasa</h3>` +
          (ch.syarah.phrase_sections || []).map(sec => `<p class="original-phrase" lang="${esc(originalLang(ch).code)}"><em>${esc(sec.arabic_phrase)}</em></p><h3>${esc(sec.heading)}</h3>${md(sec.explanation)}`).join('') +
          `<h3>Faedah dan pelajaran</h3><ul>${(ch.syarah.benefits || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul>` +
          `<h3>Penerapan untuk pelajar muda</h3><ul>${(ch.syarah.youth_application || ch.lessons_for_youth || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul>` +
          `<h3>Kesalahpahaman yang perlu diluruskan</h3>${Array.isArray(ch.syarah.misconceptions) ? `<ul>${ch.syarah.misconceptions.map(m => `<li>${inline(m)}</li>`).join('')}</ul>` : md(ch.syarah.misconceptions || '')}` +
          `<h3>Rujukan syarah</h3><ul>${(ch.syarah.references || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul><p class="small">Syarah di halaman ini adalah tulisan baru proyek, bukan salinan atau terjemahan komentar modern.</p>` : '')) +
      panel('panel-reflect', 'Untuk direnungkan', 'Untuk direnungkan',
        `<ol>${(ch.reflection_questions || []).map(q => `<li>${inline(q)}</li>`).join('')}</ol>`) +
      panel('panel-source', 'Kolofon sumber', 'Kolofon sumber',
        md(ch.colophon) + `<p><strong>Data terstruktur:</strong> <a href="${DATA_REPO}${esc(file)}">${esc(file.split('/').pop())}</a>.</p>`)
  }));
}

// ---------- Hadis / matn Khazanah Islam ----------
const hadithBooks = listJSON('content/khazanah-islam/books');
const hadiths = listJSON('content/khazanah-islam/hadith')
  .sort((a, b) => a.data.book_slug.localeCompare(b.data.book_slug) || a.data.number - b.data.number);
for (const { data: book } of hadithBooks) {
  const own = hadiths.filter(h => h.data.book_slug === book.slug);
  if (!own.length) continue;
  const tocItems = own.map(({ data: h }) =>
    `<li><a href="${esc(h.page_slug)}.html"><span class="num">Hadis ${h.number}</span><span class="t">${esc(stripUnitPrefix(h.title_id))}</span><span class="st">${esc(h.status)}</span></a></li>`).join('');
  const nextNum = own.length + 1;
  outputs.set(`baca/${book.slug}.html`, readerShell({
    restricted: restrictedFor(book.slug),
    counterSlug: restrictedFor(book.slug) ? '' : catalogSlugFor(book.slug),
    title: `${book.title_id} — Daftar Isi`,
    description: book.pure_text_edition ? `Daftar isi ${book.title_id} karya ${book.author_name}: teks Arab berharakat dan terjemahan Indonesia, edisi murni tanpa syarah.` : `Daftar isi ${book.title_id} karya ${book.author_name}: teks Arab berharakat, terjemahan Indonesia, dan syarah mendalam.`,
    main: `<p class="kicker">${esc(book.author_name)} · ${esc(book.title_original || '')}</p>
<h1 class="chapter-title">${esc(book.title_id)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<p class="toc-lead">${esc(book.description)}</p>
${tocSearch}<ol class="toc">${tocItems}${book.completed ? `<li><span class="soon"><span class="num">❦</span><span class="t">Selesai</span><span class="st">${esc(book.completed_toc_note || `${own.length} hadis selesai`)}</span></span></li>` : `<li><span class="soon"><span class="num">${nextNum}</span><span class="t">Hadis berikutnya</span><span class="st">Dalam penyiapan</span></span></li>`}</ol>
<div class="endmark" aria-hidden="true">· ❦ ·</div>`,
    iconbar: iconLink('home', 'Kembali ke katalog', '../index.html#katalog') +
      iconBtn('info', 'Tentang kitab ini', 'data-panel-target="panel-info" aria-expanded="false"') +
      iconBtn('theme', 'Mode gelap / terang', 'data-action="theme"'),
    panels: panel('panel-info', 'Tentang kitab ini', 'Tentang kitab ini',
      `<h3>Kolofon sumber</h3>${md(book.source_reference || `Teks sumber: ${book.source_name}.`)}<p><strong>Status:</strong> ${esc(book.status)}. <strong>Status kualitas:</strong> ${esc(book.quality_status)} <strong>Lisensi terjemahan:</strong> ${esc(book.translation_license)}</p>`)
  }));
}
for (const { file, data: h } of hadiths) {
  const book = hadithBooks.find(b => b.data.slug === h.book_slug)?.data || {};
  const siblings = hadiths.filter(x => x.data.book_slug === h.book_slug).map(x => x.data);
  const idx = siblings.findIndex(x => x.slug === h.slug);
  const prev = siblings[idx - 1], next = siblings[idx + 1];
  const explanation = (h.explanation_sections || []).map(s =>
    `${(s.arabic_phrase || s.arabic) ? `<p class="arabic-phrase" lang="ar" dir="rtl">${esc(s.arabic_phrase || s.arabic)}</p>` : ''}<h3>${esc(s.heading || s.title)}</h3>${md(s.explanation || s.body)}`).join('');
  const takhrijSources = Array.isArray(h.takhrij?.sources) && h.takhrij.sources.length
    ? h.takhrij.sources
    : [h.takhrij?.bukhari, h.takhrij?.muslim].filter(Boolean);
  const nav = `<nav class="chapter-nav" aria-label="Navigasi hadis">${prev ? `<a href="${esc(prev.page_slug)}.html"><small>← Hadis ${prev.number}</small>${esc(prev.title_id)}</a>` : `<a href="${esc(h.book_slug)}.html"><small>← Daftar isi</small>${esc(book.title_id || 'Al-Arba‘in an-Nawawiyah')}</a>`}${next ? `<a class="next" href="${esc(next.page_slug)}.html"><small>Hadis ${next.number} →</small>${esc(next.title_id)}</a>` : book.completed ? `<span class="next"><small>Selesai</small>${esc(book.completed_nav_label || `Akhir ${book.title_id}`)}</span>` : `<span class="next"><small>Hadis berikutnya</small>Dalam penyiapan</span>`}</nav>`;
  outputs.set(`baca/${h.page_slug}.html`, readerShell({
    restricted: restrictedFor(h.book_slug),
    title: `Hadis ${h.number} — ${h.title_id}`,
    description: h.meta_description,
    bodyAttrs: `data-mode="both" data-mode-key="${esc(h.mode_key || 'pkt-arb-mode')}"`,
    main: `<p class="kicker">${esc(h.author_name)} · Al-Arba‘in · Hadis ${h.number}</p>
<h1 class="chapter-title">${esc(h.title_id)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<div class="text k-text">
${pairedKhazanah(h.arabic_vocalized, h.indonesian, 'hadith-arabic', 'hadith-translation')}
</div>
<div class="endmark" aria-hidden="true">· ❦ ·</div>
${nav}`,
    iconbar: standardBar(`${h.book_slug}.html`, `Daftar isi ${book.title_id || 'Al-Arba‘in an-Nawawiyah'}`, 'list', h.done_key || `pkt-${h.slug}-done`,
      { info: 'Pengantar dan transliterasi', notes: 'Syarah hadis', source: 'Takhrij dan sumber' }),
    panels:
      panel('panel-info', 'Sebelum membaca', 'Sebelum membaca',
        md(h.intro) + `<p class="panel-label">Transliterasi</p><p><em>${esc(h.transliteration)}</em></p><div class="choice-row"><button class="choice" type="button" data-copy-selector=".k-ar">Salin teks Arab</button><button class="choice" type="button" data-copy-selector=".k-id">Salin terjemahan</button></div>`) +
      displayPanel([['both', 'Arab + Indonesia'], ['side', 'Berdampingan'], ['id', 'Indonesia saja'], ['arab', 'Arab saja']]) +
      panel('panel-notes', 'Syarah', 'Syarah',
        (h.syarah?.global_meaning ? `<h3>Makna global</h3>${md(h.syarah.global_meaning)}` : '') +
        `<h3>Syarah per frasa</h3>` + explanation +
        (h.syarah?.benefits?.length ? `<h3>Faedah dan pelajaran</h3><ul>${h.syarah.benefits.map(l => `<li>${inline(l)}</li>`).join('')}</ul>` : '') +
        `<h3>Penerapan untuk pelajar muda</h3><ul>${(h.lessons_for_youth || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul>` +
        (h.syarah?.misconceptions ? `<h3>Kesalahpahaman yang perlu diluruskan</h3>${md(h.syarah.misconceptions)}` : '') +
        (h.syarah?.references?.length ? `<h3>Rujukan syarah</h3><ul>${h.syarah.references.map(l => `<li>${inline(l)}</li>`).join('')}</ul><p class="small">Syarah di halaman ini adalah tulisan baru proyek yang disusun dengan merujuk kitab-kitab tersebut, bukan salinan atau terjemahan syarah modern.</p>` : '')) +
      panel('panel-reflect', 'Untuk direnungkan', 'Untuk direnungkan',
        `<ol>${(h.reflection_questions || []).map(q => `<li>${inline(q)}</li>`).join('')}</ol>`) +
      panel('panel-source', 'Takhrij dan sumber', 'Takhrij dan sumber',
        `<h3>Takhrij dan kedudukan hadis</h3><p>${esc(h.takhrij?.grading || '')}</p><ul>${takhrijSources.map(src => `<li>${inline(src)}</li>`).join('')}</ul><p class="small">${esc(h.takhrij?.numbering_note || '')}</p>` +
        `<h3>Catatan sumber dan audit hak</h3><ul><li>${inline(h.source_audit?.text_basis || '')} ${(h.source_audit?.shamela_urls || []).map(u => `<a href="${esc(u)}">${esc(u)}</a>`).join(' · ')}</li><li>${esc(h.source_audit?.shamela_role || '')}</li><li>${esc(h.source_audit?.rights || '')}</li><li>${esc(h.source_audit?.original_writing || '')}</li><li><strong>Label kualitas:</strong> ${esc(h.quality_status)}</li><li><strong>Lisensi:</strong> ${esc(h.translation_license)}</li></ul>` +
        `<p><strong>Data terstruktur:</strong> <a href="${DATA_REPO}${esc(file)}">${esc(file.split('/').pop())}</a>.</p>`)
  }));
}

// ---------- Matn Khazanah Islam (Ta'lim al-Muta'allim) ----------
// Unit matn: content/khazanah-islam/matn/<book_slug>/*.json, diurutkan
// berdasarkan fasal_number lalu unit_number. Metadata kitab tetap di
// content/khazanah-islam/books/<book_slug>.json (field fasals untuk daftar isi).
const matnRoot = 'content/khazanah-islam/matn';
const matnUnits = (existsSync(join(root, matnRoot))
  ? readdirSync(join(root, matnRoot), { withFileTypes: true }).filter(d => d.isDirectory())
      .flatMap(d => listJSON(`${matnRoot}/${d.name}`))
  : [])
  .sort((a, b) => a.data.book_slug.localeCompare(b.data.book_slug)
    || a.data.fasal_number - b.data.fasal_number || a.data.unit_number - b.data.unit_number);
const matnParas = (text, cls, attrs = '') => String(text || '').split(/\n{2,}/).map(block =>
  `<p class="${cls}" ${attrs}>${block.trim().split('\n').map(line => esc(line.trim())).join('<br>')}</p>`).join('\n');
const sectionLabel = (book) => book?.section_label || 'Fasal';
const textLabels = (book) => ({
  matnShort: book?.matn_label || 'Arab',
  translationShort: book?.translation_label || 'Indonesia',
  matnFull: book?.matn_label_full || null,
  translationFull: book?.translation_label_full || null,
  matnLang: book?.matn_lang || 'ar',
  copyMatn: book?.matn_label ? `Salin ${book.matn_label}` : 'Salin teks Arab',
  copyTranslation: book?.translation_label ? `Salin ${book.translation_label}` : 'Salin terjemahan',
  license: book?.license_label || 'Lisensi terjemahan',
});
const unitLabel = (u, book) => u.fasal_number === 0 ? 'Muqaddimah'
  : book?.unit_numbering === 'section' ? `${sectionLabel(book)} ${u.fasal_number}`
  : `${sectionLabel(book)} ${u.fasal_number}.${u.unit_number}`;
for (const { data: book } of hadithBooks) {
  const own = matnUnits.filter(u => u.data.book_slug === book.slug);
  if (!own.length) continue;
  const fasals = book.fasals || [];
  const labels = textLabels(book);
  const tocItems = fasals.map(f => {
    const units = own.filter(u => u.data.fasal_number === f.number);
    const head = f.number === 0 ? 'Muqaddimah' : stripUnitPrefix(f.title_id);
    if (!units.length) {
      const lintas = (f.contained_in && own.find(u => u.data.page_slug === f.contained_in))
        || own.find(u => String(u.data.fasal_title_id || '').includes(`${sectionLabel(book)} ${f.number} —`));
      if (lintas) return `<li><a href="${esc(lintas.data.page_slug)}.html"><span class="num">${esc(sectionLabel(book))} ${f.number}</span><span class="t">${esc(head)}</span><span class="st">Termuat dalam unit lintas kitab</span></a></li>`;
      return `<li><span class="soon"><span class="num">${f.number === 0 ? '۞' : `${esc(sectionLabel(book))} ${f.number}`}</span><span class="t">${esc(head)}</span><span class="st">Dalam penyiapan</span></span></li>`;
    }
    return units.map(({ data: u }) =>
      `<li><a href="${esc(u.page_slug)}.html"><span class="num">${u.fasal_number === 0 ? '۞' : esc(unitLabel(u, book))}</span><span class="t">${esc(u.fasal_number === 0 ? stripUnitPrefix(u.title_id) : stripUnitPrefix(u.title_id))}</span><span class="st">${esc(u.status)}</span></a></li>`).join('');
  }).join('');
  outputs.set(`baca/${book.slug}.html`, readerShell({
    restricted: restrictedFor(book.slug),
    counterSlug: restrictedFor(book.slug) ? '' : catalogSlugFor(book.slug),
    title: `${book.title_id} — Daftar Isi`,
    description: book.toc_description || (book.pure_text_edition ? `Daftar isi ${book.title_id} karya ${book.author_name}: teks Arab berharakat dan terjemahan Indonesia, edisi murni tanpa syarah.` : `Daftar isi ${book.title_id} karya ${book.author_name}: teks Arab berharakat, terjemahan Indonesia, dan syarah mendalam.`),
    main: `<p class="kicker">${esc(book.author_name)} · ${esc(book.title_original || '')}</p>
<h1 class="chapter-title">${esc(book.title_id)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<p class="toc-lead">${esc(book.description)}</p>
${tocSearch}<ol class="toc">${tocItems}${book.completed ? `<li><span class="soon"><span class="num">❦</span><span class="t">Selesai</span><span class="st">${esc(book.completed_toc_note || 'Kitab selesai')}</span></span></li>` : `<li><span class="soon"><span class="num">…</span><span class="t">${esc(sectionLabel(book))} berikutnya</span><span class="st">Dalam penyiapan</span></span></li>`}</ol>
<div class="endmark" aria-hidden="true">· ❦ ·</div>`,
    iconbar: iconLink('home', 'Kembali ke katalog', '../index.html#katalog') +
      iconBtn('info', 'Tentang kitab ini', 'data-panel-target="panel-info" aria-expanded="false"') +
      iconBtn('theme', 'Mode gelap / terang', 'data-action="theme"'),
    panels: panel('panel-info', 'Tentang kitab ini', 'Tentang kitab ini',
      `<h3>Kolofon sumber</h3>${md(book.source_reference || `Teks sumber: ${book.source_name}.`)}<p><strong>Status:</strong> ${esc(book.status)}. <strong>Status kualitas:</strong> ${esc(book.quality_status)} <strong>${esc(labels.license)}:</strong> ${esc(book.translation_license)}</p>`)
  }));
}
for (const { file, data: u } of matnUnits) {
  const book = hadithBooks.find(b => b.data.slug === u.book_slug)?.data || {};
  const labels = textLabels(book);
  const siblings = matnUnits.filter(x => x.data.book_slug === u.book_slug).map(x => x.data);
  const idx = siblings.findIndex(x => x.id === u.id);
  const prev = siblings[idx - 1], next = siblings[idx + 1];
  const explanation = (u.syarah?.phrase_sections || []).map(s =>
    `<p class="arabic-phrase" lang="${esc(labels.matnLang)}" dir="${['ar','fa','ms-Arab','ur','syr'].includes(labels.matnLang) ? 'rtl' : 'ltr'}">${esc(s.arabic_phrase)}</p><h3>${esc(s.heading)}</h3>${md(s.explanation)}`).join('');
  const misconceptions = Array.isArray(u.syarah?.misconceptions)
    ? `<ul>${u.syarah.misconceptions.map(m => `<li>${inline(m)}</li>`).join('')}</ul>`
    : md(u.syarah?.misconceptions || '');
  const audit = (u.quotation_audit || []).map(q =>
    `<li><strong>${esc(q.type)}:</strong> ${inline(q.text_in_matn)} — atribusi dalam matn: ${inline(q.attribution_in_matn)}. Sumber: ${inline(q.source_found)}. Kedudukan: ${inline(q.grading_or_status)}. ${inline(q.wording_note || '')}</li>`).join('');
  const nav = `<nav class="chapter-nav" aria-label="Navigasi unit">${prev ? `<a href="${esc(prev.page_slug)}.html"><small>← ${esc(unitLabel(prev, book))}</small>${esc(prev.title_id)}</a>` : `<a href="${esc(u.book_slug)}.html"><small>← Daftar isi</small>${esc(book.title_id || u.book)}</a>`}${next ? `<a class="next" href="${esc(next.page_slug)}.html"><small>${esc(unitLabel(next, book))} →</small>${esc(next.title_id)}</a>` : book.completed ? `<span class="next"><small>Selesai</small>${esc(book.completed_nav_label || `Akhir ${book.title_id}`)}</span>` : `<span class="next"><small>${esc(sectionLabel(book))} berikutnya</small>Dalam penyiapan</span>`}</nav>`;
  outputs.set(`baca/${u.page_slug}.html`, readerShell({
    restricted: restrictedFor(u.book_slug),
    title: `${unitLabel(u, book)} — ${u.title_id}`,
    description: u.meta_description,
    bodyAttrs: `data-mode="both" data-mode-key="${esc(u.mode_key || 'pkt-tal-mode')}"`,
    main: `<p class="kicker">${esc(u.author_name)} · ${esc(book.title_id || u.book)} · ${esc(unitLabel(u, book))}</p>
<h1 class="chapter-title">${esc(u.title_id)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<div class="text k-text">${labels.matnFull ? `\n<p class="text-label text-label-matn">${esc(labels.matnFull)}</p>` : ''}${labels.translationFull ? `\n<p class="text-label text-label-translation">${esc(labels.translationFull)}</p>` : ''}
${pairedKhazanah(u.arabic_vocalized, u.indonesian, 'matn-arabic', 'matn-translation', labels.matnLang)}
</div>
<div class="endmark" aria-hidden="true">· ❦ ·</div>
${nav}`,
    iconbar: standardBar(`${u.book_slug}.html`, `Daftar isi ${book.title_id || u.book}`, 'list', u.done_key,
      u.pure_text_edition ? { info: book.hide_transliteration ? 'Pengantar' : 'Pengantar dan transliterasi', notes: null, reflect: null, source: 'Audit kutipan dan sumber' }
        : { info: book.hide_transliteration ? 'Pengantar' : 'Pengantar dan transliterasi', notes: 'Syarah', source: 'Audit kutipan dan sumber' }),
    panels:
      panel('panel-info', 'Sebelum membaca', 'Sebelum membaca',
        md(u.intro) + (book.hide_transliteration ? '' : `<p class="panel-label">Transliterasi frasa penting</p><p><em>${esc(u.transliteration)}</em></p>`) + `<div class="choice-row"><button class="choice" type="button" data-copy-selector=".k-ar">${esc(labels.copyMatn)}</button><button class="choice" type="button" data-copy-selector=".k-id">${esc(labels.copyTranslation)}</button></div>`) +
      displayPanel([['both', `${labels.matnShort} + ${labels.translationShort}`], ['side', 'Berdampingan'], ['id', `${labels.translationShort} saja`], ['arab', `${labels.matnShort} saja`]]) +
      (u.pure_text_edition ? '' : panel('panel-notes', 'Syarah', 'Syarah',
        `<h3>Makna global</h3>${md(u.syarah?.global_meaning || '')}` +
        `<h3>Syarah per frasa</h3>` + explanation +
        `<h3>Faedah dan pelajaran</h3><ul>${(u.syarah?.benefits || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul>` +
        `<h3>Penerapan untuk pelajar muda</h3><ul>${(u.syarah?.youth_application || u.lessons_for_youth || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul>` +
        `<h3>Kesalahpahaman yang perlu diluruskan</h3>${misconceptions}` +
        `<h3>Rujukan syarah</h3><ul>${(u.syarah?.references || []).map(l => `<li>${inline(l)}</li>`).join('')}</ul><p class="small">Syarah di halaman ini adalah tulisan baru proyek yang disusun dengan merujuk kitab-kitab tersebut, bukan salinan atau terjemahan syarah modern.</p>`)) +
      (u.pure_text_edition ? '' : panel('panel-reflect', 'Untuk direnungkan', 'Untuk direnungkan',
        `<ol>${(u.reflection_questions || []).map(q => `<li>${inline(q)}</li>`).join('')}</ol>`)) +
      panel('panel-source', 'Audit kutipan dan sumber', 'Audit kutipan dan sumber',
        `<h3>Audit ayat, hadis, atsar, kisah, dan syair</h3><ul>${audit}</ul>` +
        `<h3>Catatan sumber dan audit hak</h3><ul><li>${inline(u.source_audit?.text_basis || '')} ${(u.source_audit?.shamela_urls || []).map(x => `<a href="${esc(x)}">${esc(x)}</a>`).join(' · ')}</li><li>${esc(u.source_audit?.shamela_role || '')}</li><li>${esc(u.source_audit?.rights || '')}</li><li>${esc(u.source_audit?.original_writing || '')}</li><li><strong>Label kualitas:</strong> ${esc(u.quality_status)}</li><li><strong>Lisensi:</strong> ${esc(u.translation_license)}</li></ul>` +
        `<p><strong>Data terstruktur:</strong> <a href="${DATA_REPO}${esc(file)}">${esc(file.split('/').pop())}</a>.</p>`)
  }));
}

// ---------- Al-Qur'an Utsmani per halaman mushaf Madinah ----------
// Satu lembar = satu halaman mushaf Madinah (604 halaman), bukan per surah
// memanjang. Bawaan Arab saja seperti mushaf; Berdampingan/Indonesia saja
// di panel Tampilan. Teks Arab verbatim Tanzil (CC BY 3.0), terjemahan
// Kemenag via Tanzil nonkomersial — label di kolofon tiap lembar.
const quran = readJSON('content/khazanah-islam/al-quran-utsmani.json');
const qBook = hadithBooks.find(b => b.data.slug === 'al-quran-utsmani')?.data || {};
const qSurah = (n) => quran.surahs[n - 1];
const qPageFile = (p) => `al-quran-halaman-${String(p).padStart(3, '0')}.html`;
const arabNum = (n) => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const BASMALAH = ['بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', 'بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'];
const qColophon = `<h3>Sumber dan lisensi</h3>
<p>Teks Arab: <strong>Tanzil Project</strong>, Tanzil Quran Text (Uthmani, Version 1.1), riwayat Hafs rasm Utsmani mengikuti Mushaf Madinah, tanda waqf, sajdah, dan rub' hizb disertakan. Lisensi Creative Commons Attribution 3.0: salinan verbatim, mengubah tidak diizinkan. Sumber: <a href="https://tanzil.net/">tanzil.net</a>.</p>
<p>Terjemahan Indonesia: Kementerian Agama Republik Indonesia via Tanzil (<em>id.indonesian</em>, pembaruan 4 Juni 2010 — bukan penyempurnaan 2019), untuk penggunaan nonkomersial dengan atribusi; lisensi resmi tertulis Kemenag belum terverifikasi.</p>
<p>Batas 604 halaman, juz, rub' hizb, dan sajdah: metadata Tanzil (CC BY). Isi tiap lembar sama dengan halaman mushaf Madinah yang bersesuaian; baris mengalir menyesuaikan layar, bukan 15 baris persis seperti cetakan.</p>
<p><strong>Bukan mushaf cetak resmi dan belum ditashih LPMQ.</strong> Periksa bacaan ke mushaf Madinah/Kemenag dan guru. Kolasi silang dengan teks Utsmani Quran.com: huruf-huruf identik sesudah tatweel, basmalah awalan surah, dan spasi disisihkan, kecuali basmalah QS 95:1 dan 97:1 ber-syaddah pada ba di Tanzil; QS 15:7 لَّوْ مَا dua kata di kedua sumber, tidak diubah mengikuti syarat verbatim.</p>
<p class="small">${esc(quran.meta.copyright_block)}</p>
<p><strong>Data terstruktur:</strong> <a href="${DATA_REPO}content/khazanah-islam/al-quran-utsmani.json">al-quran-utsmani.json</a>. Tafsir pendamping: <a href="tafsir-al-jalalain.html">Tafsir al-Jalalain</a> per ayat dan <a href="tarjuman-al-mustafid.html">Tarjuman al-Mustafid</a>.</p>`;
{
  const surahItems = quran.surahs.map(s =>
    `<li><a href="${qPageFile(s.page)}#ayat-${s.n}-1"><span class="num">${s.n}</span><span class="t">${esc(s.name_id)} <span lang="ar" dir="rtl">${esc(s.name_ar)}</span></span><span class="st">${esc(s.type)} · ${s.ayas} ayat · hlm. ${s.page}</span></a></li>`).join('');
  const juzItems = quran.juzs.map(j =>
    `<li><a href="${qPageFile(j.page)}#ayat-${j.s}-${j.a}"><span class="num">${j.n}</span><span class="t">Juz ${j.n} — mulai QS ${esc(qSurah(j.s).name_id)} ${j.s}:${j.a}</span><span class="st">hlm. ${j.page}</span></a></li>`).join('');
  const pageStarts = quran.pages.map(p => [p.verses[0].s, p.verses[0].a]);
  outputs.set('baca/al-quran-utsmani.html', readerShell({
    restricted: restrictedFor('al-quran-utsmani'),
    counterSlug: restrictedFor('al-quran-utsmani') ? '' : catalogSlugFor('al-quran-utsmani'),
    title: "Al-Qur'an al-Karim — Mushaf Utsmani, Daftar Isi",
    description: "Al-Qur'an mushaf Utsmani riwayat Hafs per halaman mushaf Madinah, 604 lembar, Arab verbatim Tanzil dan terjemahan Kemenag.",
    main: `<p class="kicker">Mushaf Madinah · Riwayat Hafs · Rasm Utsmani</p>
<h1 class="chapter-title">Al-Qur'an al-Karim</h1>
<div class="ornament" aria-hidden="true">۞</div>
<p class="toc-lead">${esc(qBook.description)}</p>
<p class="quran-resume"><a href="${qPageFile(1)}" data-quran-resume>Mulai dari halaman 1 — Al-Fatihah</a></p>
<div class="toc-search"><label class="toc-search-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input type="search" data-ayat-search placeholder="Lompat ke ayat, mis. 2:255…" aria-label="Lompat ke ayat, contoh 2:255" autocomplete="off"></label><p class="toc-search-meta" data-ayat-meta aria-live="polite"></p></div>
${tocSearch}<h2 class="quran-toc-heading">Surah</h2><ol class="toc">${surahItems}</ol>
<h2 class="quran-toc-heading">Juz</h2><ol class="toc">${juzItems}</ol>
<div class="endmark" aria-hidden="true">· ۞ ·</div>
<script type="application/json" id="quran-page-starts">${JSON.stringify(pageStarts)}</script>`,
    iconbar: iconLink('home', 'Kembali ke katalog', '../index.html#katalog') +
      iconBtn('info', 'Tentang mushaf ini', 'data-panel-target="panel-info" aria-expanded="false"') +
      iconBtn('theme', 'Mode gelap / terang', 'data-action="theme"'),
    panels: panel('panel-info', 'Tentang mushaf ini', 'Tentang mushaf ini',
      `<h3>Cara membaca</h3><p>Satu lembar adalah satu halaman mushaf Madinah. Geser ke kanan untuk lembar berikutnya, ke kiri untuk kembali, atau pakai tombol ‹ ›. Posisi lembar terakhir tersimpan. Bawaan tampilannya Arab saja seperti mushaf; Berdampingan dan Indonesia saja ada di panel Tampilan pada tiap lembar.</p>` + qColophon)
  }));
}
for (const pg of quran.pages) {
  const first = pg.verses[0], last = pg.verses[pg.verses.length - 1];
  const surahNames = [...new Set(pg.verses.map(v => qSurah(v.s).name_id))];
  const body = pg.verses.map(v => {
    const s = qSurah(v.s);
    let ar = v.ar, basmalah = '';
    if (v.a === 1 && v.s !== 1) {
      const b = BASMALAH.find(x => ar.startsWith(x + ' '));
      if (b) { basmalah = b; ar = ar.slice(b.length + 1); }
    }
    const head = v.a === 1
      ? `<div class="q-surah-head"><span class="q-surah-ar" lang="ar" dir="rtl">سُورَةُ ${esc(s.name_ar)}</span><small>Surah ${s.n} · ${esc(s.name_id)} · ${esc(s.type)} · ${s.ayas} ayat</small></div>` +
        (basmalah ? `<p class="q-basmalah" lang="ar" dir="rtl">${esc(basmalah)}</p>` : '')
      : '';
    return head + `<div class="qpara" id="ayat-${v.s}-${v.a}"><p class="q-id"><span class="q-ref">${v.s}:${v.a}</span> ${esc(v.id)}</p><p class="q-ar" lang="ar" dir="rtl">${esc(ar)} <span class="q-end" aria-label="Akhir ayat ${v.a}">۝${arabNum(v.a)}</span>${v.sajdah ? ' <span class="q-sajdah" title="Ayat sajdah">۩</span>' : ''}</p></div>`;
  }).join('\n');
  const nav = `<nav class="chapter-nav" aria-label="Navigasi halaman mushaf">${pg.page > 1 ? `<a href="${qPageFile(pg.page - 1)}"><small>← Halaman ${pg.page - 1}</small>Lembar sebelumnya</a>` : `<a href="al-quran-utsmani.html"><small>← Daftar isi</small>Surah dan juz</a>`}${pg.page < 604 ? `<a class="next" href="${qPageFile(pg.page + 1)}"><small>Halaman ${pg.page + 1} →</small>Lembar berikutnya</a>` : `<span class="next"><small>Selesai</small>Akhir Al-Qur'an — halaman 604</span>`}</nav>`;
  outputs.set(`baca/${qPageFile(pg.page)}`, readerShell({
    restricted: restrictedFor('al-quran-utsmani'),
    title: `Halaman ${pg.page} — ${surahNames.join(', ')}`,
    description: `Al-Qur'an mushaf Utsmani halaman ${pg.page} dari 604 (Juz ${pg.juz}, QS ${first.s}:${first.a}–${last.s}:${last.a}), Arab verbatim Tanzil dan terjemahan Kemenag.`,
    bodyAttrs: `data-mode="arab" data-mode-key="pkt-quran-mode" data-mushaf-page="${pg.page}" data-mushaf-total="604"`,
    main: `<p class="kicker">Juz ${pg.juz} · ${esc(surahNames.join(' · '))} · QS ${first.s}:${first.a}–${last.s}:${last.a}</p>
<h1 class="chapter-title quran-page-title">Halaman ${pg.page}</h1>
<div class="ornament" aria-hidden="true">۞</div>
<div class="text quran-text">
${body}
</div>
<div class="endmark" aria-hidden="true">· ۞ ·</div>
${nav}`,
    iconbar: standardBar('al-quran-utsmani.html', "Daftar isi Al-Qur'an", 'list', `pkt-quran-halaman-${pg.page}-done`,
      { info: 'Pengantar lembar ini', notes: null, reflect: null, source: 'Kolofon sumber' }),
    panels:
      panel('panel-info', 'Sebelum membaca', 'Sebelum membaca',
        `<p>Lembar ini adalah halaman ${pg.page} dari 604 halaman mushaf Madinah (Juz ${pg.juz}, QS ${first.s}:${first.a}–${last.s}:${last.a}). Isinya sama dengan halaman mushaf cetak yang bersesuaian; baris mengalir menyesuaikan layar, bukan 15 baris persis. Geser ke kanan untuk lembar berikutnya, ke kiri untuk kembali.</p><div class="choice-row"><button class="choice" type="button" data-copy-selector=".q-ar">Salin teks Arab</button><button class="choice" type="button" data-copy-selector=".q-id">Salin terjemahan</button></div>`) +
      displayPanel([['arab', 'Arab saja'], ['side', 'Berdampingan'], ['id', 'Indonesia saja']]) +
      panel('panel-source', 'Kolofon sumber', 'Kolofon sumber', qColophon)
  }));
}


// ---------- Ruang Khusus terenkripsi ----------
// Paket ciphertext disalin APA ADANYA; generator tidak memegang kunci
// dan tidak tahu judul/isi buku restricted. Daftar + bacaan dibuka di
// browser (assets/ruang-khusus.js) sesudah peringatan 18+ dan frasa
// kunci yang diminta pembaca kepada admin.
{
  const paketPath = join(root, 'content/ruang-khusus/paket.json');
  const paketRaw = existsSync(paketPath) ? readFileSync(paketPath, 'utf8') : '{"version":2,"kdf":{"name":"PBKDF2","hash":"SHA-256","iterations":600000},"cipher":{"name":"AES-GCM","key_bits":256},"books":[]}\n';
  outputs.set('data/ruang-khusus.json', paketRaw.endsWith('\n') ? paketRaw : paketRaw + '\n');
  // Bagian ciphertext per buku disalin apa adanya; browser memuat
  // semuanya lalu menggabungkan unit menurut urutan bagian.
  let paketIndex = null;
  try { paketIndex = JSON.parse(paketRaw); } catch {}
  for (const b of paketIndex?.books || []) {
    for (const part of b.parts || []) {
      if (!/^paket-rk-[0-9a-f]{16}-\d{2}\.json$/.test(part)) continue;
      const partPath = join(root, 'content/ruang-khusus', part);
      if (!existsSync(partPath)) continue;
      const partRaw = readFileSync(partPath, 'utf8');
      outputs.set(`data/ruang-khusus/${part}`, partRaw.endsWith('\n') ? partRaw : partRaw + '\n');
    }
  }
  outputs.set('halaman/ruang-khusus.html', `<!doctype html>
<!-- Dihasilkan oleh tools/build.mjs — daftar buku terenkripsi di data/ruang-khusus.json + data/ruang-khusus/paket-rk-*.json, jangan edit manual. -->
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Ruang Khusus Pustaka Klasik Terbuka: buku bertema dewasa atau berpolemik, terenkripsi dan hanya terbuka dengan kunci admin sesudah peringatan isi dan konfirmasi usia 18+.">
  <meta name="robots" content="noindex, nofollow">
  <title>Ruang Khusus (18+) | Pustaka Klasik Terbuka</title>
  <link rel="stylesheet" href="../assets/styles.css">
</head>
<body>
  <header class="site-header">
    <a class="brand" href="../index.html" aria-label="Pustaka Klasik Terbuka">
      <span class="brand-mark" aria-hidden="true">۞</span>
      <span><strong>Pustaka Klasik</strong><small>Terbuka</small></span>
    </a>
    <nav aria-label="Navigasi utama">
      <a href="../index.html#katalog">Katalog</a>
      <a href="ruang-khusus.html" aria-current="page">Ruang Khusus</a>
    </nav>
  </header>
  <main>
    <section class="section restricted-section">
      <div class="section-heading">
        <p class="eyebrow">Ruang Khusus · 18+ · terenkripsi</p>
        <h2>Buku yang tidak ditampilkan di katalog utama</h2>
      </div>
      <div class="restricted-warning" data-rk-gate data-restricted-gate>
        <h3>Peringatan isi</h3>
        <p>Ruang ini memuat buku bertema dewasa, berpolemik, atau berisi pandangan sejarah yang dapat menyinggung dan tidak sejalan dengan nilai proyek. Isi buku adalah suara zamannya, bukan vonis atas orang atau komunitas masa kini, bukan ajaran proyek, dan bukan panduan untuk ditiru. Baca dengan konteks sejarah dan sikap kritis, termasuk soal persetujuan, perlindungan anak, dan kedudukan perempuan.</p>
        <p>Judul dan isi buku di ruang ini <strong>terenkripsi</strong> (AES-256-GCM). Sesudah konfirmasi usia, masukkan <strong>kunci yang kamu minta kepada admin</strong> untuk membuka daftarnya. Tanpa kunci, yang tersimpan di situs dan repositori hanya teks sandi yang tidak terbaca. Konfirmasi usia adalah pernyataan pembaca, bukan verifikasi identitas.</p>
        <button class="button primary" type="button" data-rk-confirm data-restricted-confirm>Saya berusia 18 tahun atau lebih — lanjutkan</button>
        <p><a href="../index.html">Kembali ke beranda</a></p>
      </div>
      <div class="restricted-warning rk-keybox" data-rk-keybox hidden>
        <h3>Masukkan kunci admin</h3>
        <p>Kunci diminta kepada admin Pustaka. Kunci tersimpan hanya selama sesi peramban ini; tombol “Kunci kembali” menghapusnya.</p>
        <form data-rk-key-form>
          <label class="rk-key-label">Frasa kunci
            <input type="password" data-rk-key-input autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="kata-kata kunci dari admin">
          </label>
          <button class="button primary" type="submit">Buka Ruang Khusus</button>
        </form>
      </div>
      <p class="rk-status" data-rk-status aria-live="polite"></p>
      <div data-rk-list data-restricted-list hidden></div>
      <article data-rk-reader hidden></article>
    </section>
  </main>
  <footer>
    <strong>Pustaka Klasik Terbuka</strong>
    <p>Syamil Pustaka · <a href="../index.html">Beranda</a> · <a href="tentang-proyek.html">Tentang proyek</a></p>
  </footer>
  <script src="../assets/ruang-khusus.js"></script>
</body>
</html>
`);
}

// ---------- Halaman situs ----------
for (const { data: pg } of listJSON('content/pages')) {
  if (pg.status !== 'Dapat dibaca') continue;
  outputs.set(`halaman/${pg.slug}.html`, readerShell({
    title: pg.title, description: pg.meta_description || pg.title,
    main: `<p class="kicker">Pustaka Klasik Terbuka</p>
<h1 class="chapter-title">${esc(pg.title)}</h1>
<div class="ornament" aria-hidden="true">❦</div>
<div class="text">${md(pg.body)}</div>
<div class="endmark" aria-hidden="true">· ❦ ·</div>`,
    iconbar: iconLink('home', 'Kembali ke beranda', '../index.html') +
      iconBtn('theme', 'Mode gelap / terang', 'data-action="theme"'),
    panels: ''
  }).replace('href="../assets/reader.css"', 'href="../assets/reader.css"'));
}

// ---------- Tulis / periksa ----------
let stale = [];
for (const [path, content] of outputs) {
  const abs = join(root, path);
  if (check) {
    if (!existsSync(abs) || readFileSync(abs, 'utf8') !== content) stale.push(path);
  } else {
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, content);
  }
}
if (check && stale.length) {
  console.error('Hasil generator belum mutakhir untuk:\n' + stale.map(s => ' - ' + s).join('\n'));
  console.error('Jalankan: node tools/build.mjs');
  process.exit(1);
}
console.log(check ? `Generator: ${outputs.size} file hasil mutakhir.` : `Generator: ${outputs.size} file ditulis dari content/.`);
