// Validator isi Pustaka Klasik Terbuka — tanpa dependensi eksternal.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const err = (m) => errors.push(m);
const readJSON = (p) => { try { return JSON.parse(readFileSync(join(root, p), 'utf8')); } catch (e) { err(`${p}: JSON tidak valid (${e.message})`); return null; } };
const list = (dir) => existsSync(join(root, dir)) ? readdirSync(join(root, dir)).filter(f => f.endsWith('.json')).sort().map(f => [`${dir}/${f}`, readJSON(`${dir}/${f}`)]) : [];
const req = (obj, fields, where) => fields.forEach(f => {
  const v = obj?.[f];
  if (v === undefined || v === null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length)) err(`${where}: field wajib "${f}" kosong`);
});
const slugOk = (s) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s || '');
const placeholder = /\b(TODO|FIXME|Lorem ipsum|placeholder)\b/i;
function scanPlaceholders(value, where) {
  if (typeof value === 'string' && placeholder.test(value)) err(`${where}: mengandung placeholder`);
  else if (Array.isArray(value)) value.forEach((v, i) => scanPlaceholders(v, `${where}[${i}]`));
  else if (value && typeof value === 'object') Object.entries(value).forEach(([k, v]) => scanPlaceholders(v, `${where}.${k}`));
}

const catalog = readJSON('content/catalog.json');
const site = readJSON('content/site.json');
req(site, ['title', 'hero_title', 'hero_lead'], 'content/site.json');
const catalogSlugs = new Set();
for (const b of catalog?.books || []) {
  req(b, ['slug', 'title', 'author', 'collection', 'category', 'status', 'description', 'source', 'rights_status', 'quality_status'], `katalog ${b.slug || '?'}`);
  if (!slugOk(b.slug)) err(`katalog: slug tidak valid "${b.slug}"`);
  if (catalogSlugs.has(b.slug)) err(`katalog: slug ganda "${b.slug}"`);
  catalogSlugs.add(b.slug);
  if (b.read_url && !existsSync(join(root, b.read_url))) err(`katalog ${b.slug}: read_url tidak ada (${b.read_url})`);
  if (b.read_label && b.read_label !== 'Baca') err(`katalog ${b.slug}: read_label harus "Baca" saja, bukan "${b.read_label}"`);
}
scanPlaceholders(catalog, 'content/catalog.json'); scanPlaceholders(site, 'content/site.json');
// Struktur kartu katalog ringkas: satu panel warna, tanpa kolom putih bawah / judul terulang.
{
  const buildSrc = readFileSync(join(root, 'tools/build.mjs'), 'utf8');
  if (buildSrc.includes('book-body')) err('tools/build.mjs: kartu katalog tidak boleh memakai book-body (kolom putih bawah)');
  if (!buildSrc.includes('translation_label')) err('tools/build.mjs: label teks per-buku (translation_label) hilang — kitab alih aksara akan terlabel terjemahan');
  if (!buildSrc.includes('data-toc-search')) err('tools/build.mjs: daftar isi harus punya cari di dalam buku (data-toc-search)');
  if (!readFileSync(join(root, 'assets/reader.js'), 'utf8').includes('data-toc-search')) err('assets/reader.js: filter cari daftar isi hilang');
  if (!buildSrc.includes('cover-foot')) err('tools/build.mjs: kartu katalog harus memakai cover-foot (tombol Baca kanan bawah panel warna)');
  if (!buildSrc.includes("escHtml(book.author) + ' — ' + escHtml(book.original)")) err('tools/build.mjs: subjudul kartu harus format pengarang — judul asli untuk semua buku');
  if (buildSrc.includes('pill status') || buildSrc.includes('${book.status}')) err('tools/build.mjs: status tidak boleh tampil di kartu katalog (tetap di data/daftar isi)');
  if (!buildSrc.includes('Paling banyak dibaca')) err('tools/build.mjs: beranda harus menampilkan bagian Paling banyak dibaca');
  if (!buildSrc.includes('const PAGE_SIZE = 15')) err('tools/build.mjs: daftar semua judul harus 15 judul per halaman');
  if (!buildSrc.includes('const POPULAR_COUNT = 5')) err('tools/build.mjs: populer harus 5 judul tiap koleksi');
  if (!buildSrc.includes('(b.uploadOrder || 0) - (a.uploadOrder || 0)')) err('tools/build.mjs: daftar semua judul harus urut unggahan terbaru dulu');
  const orders = (catalog?.books || []).map(b => b.upload_order);
  if (orders.some(o => !Number.isInteger(o) || o < 1) || new Set(orders).size !== orders.length) err('katalog: upload_order wajib bilangan bulat unik untuk semua judul');
  if ((catalog?.books || []).some(b => !/^\d{4}-\d{2}-\d{2}$/.test(b.updated_at || ''))) err('katalog: updated_at wajib tanggal YYYY-MM-DD untuk semua judul');
  if (!buildSrc.includes('book-counter.js')) err('tools/build.mjs: penghitung kunjungan per buku harus terpasang di daftar isi');
  // Tombol baca seragam: kartu katalog/populer dan baris daftar semua judul
  // hanya "Baca" persis, tanpa panah (termasuk panah yang ditempel terpisah).
  if (buildSrc.includes('Baca →') || buildSrc.includes("' →</a>'") || buildSrc.includes('title-arrow')) err('tools/build.mjs: tombol katalog tidak boleh berpanah (harus hanya "Baca", tanpa title-arrow)');
  if (!buildSrc.includes("escHtml(book.readLabel || 'Baca') + '</a>'")) err('tools/build.mjs: tombol kartu katalog/populer harus hanya "Baca" persis');
  if (!buildSrc.includes('<span class="title-read">Baca</span>')) err('tools/build.mjs: baris daftar semua judul harus punya tombol "Baca" (title-read), bukan hanya panah');
  const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');
  const appJs = readFileSync(join(root, 'assets/app.js'), 'utf8');
  if (indexHtml.includes('Baca →') || appJs.includes('Baca →') || appJs.includes("' →</a>'") || appJs.includes('title-arrow')) err('index.html/assets/app.js hasil generate: tombol katalog tidak boleh berpanah — jalankan generator');
  if (!appJs.includes('<span class="title-read">Baca</span>')) err('assets/app.js hasil generate: baris daftar semua judul harus punya tombol "Baca" — jalankan generator');
  // Penghitung pengunjung: tampil sejak awal (tidak hidden menunggu fetch),
  // hit sekali per sesi (penanda ditulis sebelum hit), retry get idempoten
  // ber-backoff, fallback label tanpa angka — tidak boleh gagal senyap.
  if (!buildSrc.includes('id="visitorCount" aria-live="polite">Pengunjung beranda: …</p>')) err('tools/build.mjs: penghitung pengunjung harus tampil sejak awal dengan label "Pengunjung beranda: …" (bukan hidden)');
  if (buildSrc.includes('id="visitorCount" hidden') || indexHtml.includes('id="visitorCount" hidden')) err('penghitung pengunjung tidak boleh hidden menunggu fetch (gagal senyap)');
  if (!indexHtml.includes('id="visitorCount" aria-live="polite">Pengunjung beranda: …</p>')) err('index.html hasil generate: penghitung pengunjung harus tampil sejak awal — jalankan generator');
  if (!buildSrc.includes("el.hidden = false;") || !buildSrc.includes("el.textContent = 'Pengunjung beranda: …';")) err('tools/build.mjs: penghitung pengunjung harus memaksa tampil + label awal segera');
  if (!buildSrc.includes("attempt(counted ? 'get' : 'hit', 0)")) err('tools/build.mjs: penghitung pengunjung hit hanya sekali per sesi, selebihnya get');
  if (!buildSrc.includes('var retryDelays = [1000, 3000, 6000];') || !buildSrc.includes("attempt('get', retryIndex + 1)")) err('tools/build.mjs: penghitung pengunjung harus retry get idempoten beberapa kali dengan backoff');
  if (!buildSrc.includes("el.textContent = 'Pengunjung beranda';")) err('tools/build.mjs: penghitung pengunjung yang gagal total harus tetap tampil label tanpa angka rusak');
  if (!(buildSrc.indexOf("sessionStorage.setItem('pkt-visitor-counted', '1')") > -1
    && buildSrc.indexOf("sessionStorage.setItem('pkt-visitor-counted', '1')") < buildSrc.indexOf("fetch('https://abacus.jasoncameron.dev/' + action")))
    err('tools/build.mjs: penanda sesi penghitung harus ditulis sebelum hit dikirim (timeout tidak boleh menghitung ganda)');
  if (!(buildSrc.indexOf('visitorCount') > -1 && buildSrc.indexOf('visitorCount') < buildSrc.indexOf('Urutan "Paling banyak dibaca"')))
    err('tools/build.mjs: penghitung pengunjung harus jalan sebelum permintaan urutan populer agar tidak antre kehabisan timeout');
  // Artifact Pages ramping: tautan Data terstruktur ke repo GitHub,
  // content/ tidak diterbitkan di situs (isi tidak terbit dua kali).
  if (!buildSrc.includes("const DATA_REPO = 'https://github.com/rino212/pustaka-klasik-terbuka/blob/main/';")) err('tools/build.mjs: DATA_REPO tautan data terstruktur ke GitHub hilang');
  if (buildSrc.includes('href="../${esc(file)}"')) err('tools/build.mjs: tautan Data terstruktur tidak boleh relatif ke ../content/ (content/ tidak diterbitkan di artifact Pages)');
  const pagesYml = readFileSync(join(root, '.github/workflows/pages.yml'), 'utf8');
  if (!pagesYml.includes('path: _site')) err('.github/workflows/pages.yml: artifact Pages harus folder _site berisi berkas pembaca saja, bukan seluruh repo');
  if (/path:\s*\.\s*$/m.test(pagesYml)) err('.github/workflows/pages.yml: artifact Pages tidak boleh path: . (content/ ikut terbit, situs membengkak dua kali)');
  // CI bangun ulang dulu, baru validasi: baca/ ter-commit boleh tertinggal
  // dari generator (push inti perampingan), yang diterbitkan/divalidasi
  // adalah hasil bangun ulang dari content/.
  const buildFirst = (yml) => {
    const b = yml.indexOf('node tools/build.mjs');
    const v = yml.indexOf('node tools/validate.mjs');
    return b > -1 && v > -1 && b < v;
  };
  if (!buildFirst(pagesYml)) err('.github/workflows/pages.yml: generator harus jalan sebelum validator (CI bangun ulang baca/ dari content/ dulu)');
  const validateYml = readFileSync(join(root, '.github/workflows/validate.yml'), 'utf8');
  if (!buildFirst(validateYml)) err('.github/workflows/validate.yml: generator harus jalan sebelum validator (CI bangun ulang baca/ dari content/ dulu)');
  const adminCfg = readFileSync(join(root, 'admin/config.yml'), 'utf8');
  if (adminCfg.includes('GANTI-DENGAN-URL-WORKER-ANDA')) err('admin/config.yml: base_url tidak boleh kembali ke penanda placeholder');
  if (!adminCfg.includes('base_url: https://pustaka-klasik-terbuka-auth.rino-rinaldi2.workers.dev')) err('admin/config.yml: base_url harus Worker OAuth aktif');
  const readerJs = readFileSync(join(root, 'assets/reader.js'), 'utf8');
  if (!readerJs.includes('geser ke kanan')) err('assets/reader.js: mode halaman geser (kanan = berikutnya) harus terpasang');
  if (!readerJs.includes('pkt-page-')) err('assets/reader.js: posisi halaman per bab/unit harus tersimpan');
  if (!readerJs.includes('repaginateHook')) err('assets/reader.js: repaginasi huruf/mode/orientasi harus terpasang');
  const readerCss = readFileSync(join(root, 'assets/reader.css'), 'utf8');
  if (!readerCss.includes('pinch-zoom')) err('assets/reader.css: pinch zoom tidak boleh diblokir (touch-action pan-y pinch-zoom)');
  if (!readerCss.includes('.pager')) err('assets/reader.css: bilah halaman simbol ‹ › harus ada');
  if (!readerCss.includes('.text{font-size:var(--reader-size);line-height:1.92;text-align:justify')) err('assets/reader.css: teks bacaan harus rata kiri-kanan (justify)');
  if (readerCss.includes('.text{text-align:left')) err('assets/reader.css: teks bacaan mobile tidak boleh rata kiri');
  if (!readerCss.includes('.toc-lead{text-align:justify')) err('assets/reader.css: pengantar daftar isi harus rata kiri-kanan');
  // Khazanah Islam: bawaan "both" atas-bawah seperti semula, pilihan
  // "Berdampingan" kiri-kanan per paragraf, Indonesia saja, Arab saja.
  if (!readerCss.includes('body[data-mode="side"] .kpara{display:grid') || !readerCss.includes('.k-text .k-ar{order:2}')) err('assets/reader.css: mode Berdampingan Khazanah Islam (.kpara grid + bawaan atas-bawah) harus ada');
  if (!buildSrc.includes("['side', 'Berdampingan']") || !buildSrc.includes('pairedKhazanah')) err('tools/build.mjs: panel Khazanah Islam harus menawarkan Berdampingan dengan pasangan paragraf pairedKhazanah');
  // Al-Qur'an per halaman mushaf Madinah: 604 lembar, bawaan Arab saja,
  // Berdampingan/Indonesia saja, atribusi Tanzil, bukan 15 baris persis.
  if (!buildSrc.includes('al-quran-utsmani') || !buildSrc.includes('data-mushaf-page') || !buildSrc.includes('data-mushaf-total="604"')) err('tools/build.mjs: mushaf per halaman (data-mushaf-page/604) hilang');
  if (!buildSrc.includes('data-mode="arab" data-mode-key="pkt-quran-mode"')) err('tools/build.mjs: bawaan mushaf harus Arab saja seperti mushaf');
  if (!buildSrc.includes("['side', 'Berdampingan']") || !buildSrc.includes('https://tanzil.net/')) err('tools/build.mjs: mushaf harus menawarkan Berdampingan dan atribusi tautan Tanzil');
  if (!readerJs.includes('pkt-quran-last-page') || !readerJs.includes('data-ayat-search')) err('assets/reader.js: posisi lembar mushaf tersimpan + lompat ayat hilang');
  if (!readerCss.includes('.quran-text{') || !readerCss.includes('.q-surah-head{')) err('assets/reader.css: gaya lembar mushaf/kepala surah hilang');
  if (!buildSrc.includes('data-mode="both"')) err('tools/build.mjs: bawaan Khazanah Islam harus tetap data-mode="both" (atas-bawah seperti semula)');
  if (!readerCss.includes('.hadith-arabic{') || !readerCss.includes('direction:rtl;text-align:justify')) err('assets/reader.css: teks Arab RTL harus rata kiri-kanan wajar');
  if (readerJs.includes('‹ Sebelumnya') || readerJs.includes('Berikutnya ›')) err('assets/reader.js: tombol halaman harus simbol ‹ › saja, tanpa kata Sebelumnya/Berikutnya');
  if (!readerJs.includes('>‹</button>') || !readerJs.includes('>›</button>')) err('assets/reader.js: tombol halaman simbol ‹ dan › harus ada');
  if (readerJs.includes("'Halaman ' + (page + 1)")) err('assets/reader.js: indikator halaman harus ringkas 1 dari 4 tanpa kata Halaman');
  if (buildSrc.includes('user-scalable=no') || buildSrc.includes('maximum-scale')) err('tools/build.mjs: zoom pembaca tidak boleh diblokir');
  const css = readFileSync(join(root, 'assets/styles.css'), 'utf8');
  if (css.includes('.book-body')) err('assets/styles.css: .book-body harus dihapus (kartu katalog satu panel)');
  if (css.includes('.pill')) err('assets/styles.css: .pill status kartu harus dihapus');
  if (!css.includes('.title-read{')) err('assets/styles.css: tombol Baca baris daftar semua judul (.title-read) harus ada');
  if (!buildSrc.includes('pageWindow') || !buildSrc.includes('page-ellipsis')) err('tools/build.mjs: pagination katalog harus ringkas (jendela halaman + elipsis)');
  if (buildSrc.includes('← Sebelumnya') || buildSrc.includes('Berikutnya →')) err('tools/build.mjs: tombol pagination katalog harus simbol ‹ › saja');
  if (!css.includes('.page-ellipsis{')) err('assets/styles.css: gaya elipsis pagination (.page-ellipsis) harus ada');
  if (css.includes('.title-arrow')) err('assets/styles.css: .title-arrow lama harus dihapus (baris daftar memakai tombol Baca)');
  if (!css.includes('.floating-book strong{font-family:Georgia,serif;font-size:clamp(1.02rem,3vw,1.38rem)')) err('assets/styles.css: judul sampul hero harus kecil responsif clamp agar tidak keluar kartu');
  if (!css.includes('overflow-wrap:anywhere;hyphens:auto')) err('assets/styles.css: teks sampul hero harus wrap/hyphen di dalam kartu');
  if (css.includes('.floating-book strong{font-family:Georgia,serif;font-size:2rem')) err('assets/styles.css: judul sampul hero 2rem terlalu besar dan keluar kartu');
  // Label menu bahasa harus bahasa teks pendamping sebenarnya (pendek:
  // "Teks Belanda", "Teks Jerman", dst.), bukan bawaan "Teks Inggris"
  // untuk semua buku dan bukan keterangan sumber panjang di tombol.
  if (!buildSrc.includes('const originalLang') || !buildSrc.includes("nl: 'Belanda'") || !buildSrc.includes("de: 'Jerman'")) err('tools/build.mjs: normalisasi label bahasa per buku (originalLang) hilang — teks Belanda/Jerman akan terlabel Inggris');
  if (buildSrc.includes("original_language?.label || 'Teks Inggris'")) err('tools/build.mjs: label menu bahasa tidak boleh jatuh ke bawaan Teks Inggris (data string polos seperti "Belanda" harus dinormalkan)');
  if (!buildSrc.includes("['en', originalLang(ch).label]")) err('tools/build.mjs: panel Tampilan baca harus memakai originalLang(ch).label');
  for (const [slug, label] of [['gulistan', 'Persia'], ['matsnawi-rumi', 'Persia'], ['tarjuman-al-mustafid', 'Matn Jawi'], ['mantiq-ath-thayr', 'Persia'], ['ash-shirath-al-mustaqim', 'Matn Jawi']]) {
    const book = readJSON(`content/khazanah-islam/books/${slug}.json`);
    if (book?.matn_label !== label) err(`content/khazanah-islam/books/${slug}.json: matn_label harus "${label}" agar menu bahasa tidak menyebut Arab`);
  }
}


// Ruang Khusus: buku katalog restricted:true tidak boleh bocor ke katalog
// utama (beranda, Paling banyak dibaca, Daftar semua judul, pencarian —
// semuanya bersumber dari assets/app.js), tidak masuk data/books.json,
// hanya didaftar di halaman/ruang-khusus.html di balik peringatan isi +
// konfirmasi usia 18+, dan halaman bacaannya noindex + bergate.
// Penghalang tampilan situs statis, bukan kunci privat (lihat docs/RUANG-KHUSUS.md).
{
  const buildSrc = readFileSync(join(root, 'tools/build.mjs'), 'utf8');
  for (const marker of ['const publicCatalog = catalog.filter', 'const restrictedCatalog = catalog.filter',
      'const appBooks = publicCatalog.map', "outputs.set('data/books.json', JSON.stringify(publicCatalog.map",
      "outputs.set('halaman/ruang-khusus.html'", 'data-restricted-gate', 'data-restricted-confirm',
      "sessionStorage.getItem('pkt-ruang-khusus-18')", 'noindex, nofollow', 'Ruang Khusus']) {
    if (!buildSrc.includes(marker)) err(`tools/build.mjs: mekanisme Ruang Khusus hilang (${marker})`);
  }
  if (buildSrc.includes('const appBooks = catalog.map')) err('tools/build.mjs: appBooks tidak boleh dari katalog utuh (buku restricted bocor ke beranda/pencarian)');
  const restrictedBooks = (catalog?.books || []).filter(b => b.restricted === true);
  for (const b of catalog?.books || []) {
    if (b.restricted !== undefined && typeof b.restricted !== 'boolean') err(`katalog ${b.slug}: restricted harus boolean`);
    if (b.restricted === true && !(b.restricted_reason || '').trim()) err(`katalog ${b.slug}: restricted wajib restricted_reason (alasan penempatan Ruang Khusus)`);
    if (b.restricted_min_age !== undefined && (!Number.isInteger(b.restricted_min_age) || b.restricted_min_age < 18)) err(`katalog ${b.slug}: restricted_min_age harus bilangan bulat >= 18`);
  }
  const appJs = readFileSync(join(root, 'assets/app.js'), 'utf8');
  const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');
  const booksJson = readFileSync(join(root, 'data/books.json'), 'utf8');
  if (!indexHtml.includes('halaman/ruang-khusus.html')) err('index.html hasil generate: menu Ruang Khusus hilang — jalankan generator');
  const ruangPath = join(root, 'halaman/ruang-khusus.html');
  if (!existsSync(ruangPath)) err('halaman/ruang-khusus.html belum ada — jalankan generator');
  const ruangHtml = existsSync(ruangPath) ? readFileSync(ruangPath, 'utf8') : '';
  for (const marker of ['noindex, nofollow', 'data-restricted-gate', 'data-restricted-confirm', 'data-restricted-list hidden', 'Peringatan isi', '18 tahun atau lebih']) {
    if (!ruangHtml.includes(marker)) err(`halaman/ruang-khusus.html: penanda gerbang hilang (${marker}) — jalankan generator`);
  }
  if (!restrictedBooks.length && !ruangHtml.includes('Belum ada judul yang ditempatkan di Ruang Khusus')) err('halaman/ruang-khusus.html: keadaan kosong harus dinyatakan jujur');
  for (const b of restrictedBooks) {
    for (const [name, text] of [['assets/app.js', appJs], ['data/books.json', booksJson], ['index.html', indexHtml]]) {
      if (text.includes(`"${b.slug}"`) || (b.read_url && text.includes(b.read_url))) err(`${name}: buku restricted ${b.slug} bocor ke katalog utama`);
    }
    if (b.read_url && !ruangHtml.includes(`../${b.read_url}`)) err(`halaman/ruang-khusus.html: buku restricted ${b.slug} tidak didaftar`);
    if (b.read_url && existsSync(join(root, b.read_url))) {
      const toc = readFileSync(join(root, b.read_url), 'utf8');
      if (!toc.includes('noindex, nofollow') || !toc.includes('data-restricted-gate')) err(`${b.read_url}: daftar isi buku restricted harus noindex + gerbang Ruang Khusus`);
      if (toc.includes('book-counter.js')) err(`${b.read_url}: buku restricted tidak boleh ikut penghitung Paling banyak dibaca`);
    }
  }
  // Bab/unit buku restricted juga bergate + noindex (alamat langsung).
  const bookFiles = [...list('content/klasik-dunia/books'), ...list('content/khazanah-islam/books')].map(([, b]) => b).filter(Boolean);
  const restrictedBookSlugs = new Set();
  for (const b of bookFiles) {
    const entry = (catalog?.books || []).find(c => c.slug === b.slug || c.read_url === `baca/${b.toc_slug || b.slug}.html`);
    if (entry?.restricted === true) restrictedBookSlugs.add(b.slug);
  }
  const gateCheck = (pageSlug, where) => {
    const path = join(root, 'baca', `${pageSlug}.html`);
    if (!existsSync(path)) return;
    const html = readFileSync(path, 'utf8');
    if (!html.includes('noindex, nofollow') || !html.includes('data-restricted-gate')) err(`${where}: halaman baca/${pageSlug}.html buku restricted harus noindex + gerbang Ruang Khusus`);
  };
  for (const dir of ['content/klasik-dunia/chapters', 'content/khazanah-islam/hadith']) {
    for (const [file, ch] of list(dir)) if (ch && restrictedBookSlugs.has(ch.book_slug)) gateCheck(ch.page_slug, file);
  }
  const matnDir = 'content/khazanah-islam/matn';
  if (existsSync(join(root, matnDir))) {
    for (const d of readdirSync(join(root, matnDir))) {
      for (const [file, u] of list(`${matnDir}/${d}`)) if (u && restrictedBookSlugs.has(u.book_slug)) gateCheck(u.page_slug, file);
    }
  }
  if (restrictedBooks.some(b => b.slug === 'al-quran-utsmani')) gateCheck('al-quran-halaman-001', 'mushaf');
  if (!readFileSync(join(root, 'assets/reader.css'), 'utf8').includes('.restricted-gate{')) err('assets/reader.css: gaya gerbang Ruang Khusus (.restricted-gate) harus ada');
  if (!readFileSync(join(root, 'assets/styles.css'), 'utf8').includes('.restricted-warning{')) err('assets/styles.css: gaya peringatan Ruang Khusus (.restricted-warning) harus ada');
  const adminCfg = readFileSync(join(root, 'admin/config.yml'), 'utf8');
  if (!adminCfg.includes('name: restricted') || !adminCfg.includes('name: restricted_reason')) err('admin/config.yml: field restricted/restricted_reason katalog harus ada agar editor bisa menandai Ruang Khusus');
}

const bookSlugs = new Set();
for (const dir of ['content/klasik-dunia/books', 'content/khazanah-islam/books']) {
  for (const [file, b] of list(dir)) {
    if (!b) continue;
    req(b, ['slug', 'title_id', 'author_name', 'collection', 'category', 'description', 'status', 'source_name', 'rights_status', 'quality_status', 'translation_license'], file);
    if (!slugOk(b.slug)) err(`${file}: slug tidak valid`);
    if (bookSlugs.has(b.slug)) err(`${file}: slug buku ganda`);
    bookSlugs.add(b.slug); scanPlaceholders(b, file);
    if ((b.matn_label || b.translation_label) && !(b.matn_label && b.translation_label)) err(`${file}: matn_label dan translation_label harus berpasangan`);
    if (b.hide_transliteration !== undefined && typeof b.hide_transliteration !== 'boolean') err(`${file}: hide_transliteration harus boolean`);
    if (/^Selesai\b/.test(b.status || '') && b.completed !== true) err(`${file}: status Selesai tetapi completed bukan true (penanda Dalam penyiapan akan tersisa)`);
    if (b.completed === true) {
      const tocPath = join(root, 'baca', `${b.toc_slug || b.slug}.html`);
      if (!existsSync(tocPath)) err(`${file}: daftar isi buku selesai tidak ada (${tocPath})`);
      else if (readFileSync(tocPath, 'utf8').includes('Dalam penyiapan')) err(`${file}: daftar isi buku selesai masih memuat penanda "Dalam penyiapan"`);
    }
  }
}
const chapterKeys = new Set();
for (const [file, ch] of list('content/klasik-dunia/chapters')) {
  if (!ch) continue;
  req(ch, ['slug', 'book_slug', 'number', 'title_id', 'author_name', 'collection', 'status', 'page_slug', 'intro', 'colophon', 'source_name', 'rights_status', 'quality_status', 'translation_license', 'paragraphs'], file);
  if (!bookSlugs.has(ch.book_slug)) err(`${file}: book_slug tidak dikenal "${ch.book_slug}"`);
  const key = `${ch.book_slug}#${ch.slug}`;
  if (chapterKeys.has(key)) err(`${file}: nomor bab ganda untuk buku ini`); chapterKeys.add(key);
  const ids = new Set();
  (ch.paragraphs || []).forEach((p, i) => {
    req(p, ['id', 'english', 'indonesian'], `${file} paragraf ${i + 1}`);
    if (ids.has(p.id)) err(`${file}: ID paragraf ganda ${p.id}`); ids.add(p.id);
    const m = String(p.id).match(/(\d+)\.(\d+)$/);
    if (!m || Number(m[1]) !== (ch.id_number ?? ch.number) || Number(m[2]) !== i + 1) err(`${file}: ID paragraf tidak berurutan pada posisi ${i + 1}: ${p.id}`);
  });
  if (ch.syarah) { // bab Klasik Dunia bersyarah (mis. The Prophet): syarah mendalam wajib utuh dan frasa persis teks asli
    const phrases = ch.syarah.phrase_sections || [];
    if (phrases.length < 3 || phrases.length > 6) err(`${file}: syarah.phrase_sections harus 3-6 frasa`);
    const eng = (ch.paragraphs || []).map(p => p.english).join(' ');
    phrases.forEach((sec, i) => { if (!eng.includes(sec.arabic_phrase)) err(`${file}: frasa syarah ${i + 1} tidak persis terdapat dalam teks asli`); });
    const misc = Array.isArray(ch.syarah.misconceptions) ? ch.syarah.misconceptions.join(' ') : (ch.syarah.misconceptions || '');
    const words = [ch.syarah.global_meaning || '', ...phrases.map(sec => sec.explanation || ''), ...(ch.syarah.benefits || []), ...(ch.syarah.youth_application || ch.lessons_for_youth || []), misc].join(' ').split(/\s+/).filter(Boolean).length;
    if (words < 650) err(`${file}: syarah terlalu ringkas (${words} kata; minimum 650 kata)`);
    if ((ch.syarah.references || []).length < 2) err(`${file}: syarah.references harus sekurang-kurangnya 2 rujukan`);
  }
  if (!existsSync(join(root, 'baca', `${ch.page_slug}.html`))) err(`${file}: halaman hasil baca/${ch.page_slug}.html belum ada — jalankan generator`);
  scanPlaceholders(ch, file);
}
const hadithKeys = new Set();
for (const [file, h] of list('content/khazanah-islam/hadith')) {
  if (!h) continue;
  req(h, ['slug', 'book_slug', 'number', 'title_id', 'author_name', 'collection', 'status', 'page_slug', 'intro', 'arabic_vocalized', 'transliteration', 'indonesian', 'explanation_sections', 'syarah', 'lessons_for_youth', 'reflection_questions', 'takhrij', 'source_audit', 'source_name', 'source_url', 'rights_status', 'quality_status', 'translation_license', 'done_key'], file);
  if (!bookSlugs.has(h.book_slug)) err(`${file}: book_slug tidak dikenal "${h.book_slug}"`);
  const key = `${h.book_slug}#${h.number}`;
  if (hadithKeys.has(key)) err(`${file}: nomor hadis ganda untuk kitab ini`); hadithKeys.add(key);
  if (!h.takhrij?.grading) err(`${file}: takhrij.grading kosong`);
  const takhrijSources = Array.isArray(h.takhrij?.sources) ? h.takhrij.sources.filter(Boolean) : [h.takhrij?.bukhari, h.takhrij?.muslim].filter(Boolean);
  if (!takhrijSources.length) err(`${file}: takhrij harus memuat sources, atau field bukhari/muslim lama`);
  if (!Array.isArray(h.source_audit?.shamela_urls) || !h.source_audit.shamela_urls.length) err(`${file}: source_audit.shamela_urls kosong`);
  (h.explanation_sections || []).forEach((sec, i) => {
    req(sec, ['arabic_phrase', 'heading', 'explanation'], `${file} penjelasan ${i + 1}`);
    if (sec.arabic_phrase && !String(h.arabic_vocalized || '').includes(sec.arabic_phrase)) err(`${file}: frasa penjelasan ${i + 1} tidak persis terdapat dalam teks Arab utama`);
  });
  if (!h.syarah?.global_meaning) err(`${file}: syarah.global_meaning kosong`);
  if (!Array.isArray(h.syarah?.benefits) || h.syarah.benefits.length < 3) err(`${file}: syarah.benefits harus sekurang-kurangnya 3 butir`);
  if (!h.syarah?.misconceptions) err(`${file}: syarah.misconceptions kosong`);
  if (!Array.isArray(h.syarah?.references) || !h.syarah.references.length) err(`${file}: syarah.references kosong`);
  const syarahWords = [h.syarah?.global_meaning || '', ...(h.explanation_sections || []).map(sec => sec.explanation || ''), ...(h.syarah?.benefits || []), ...(h.lessons_for_youth || []), h.syarah?.misconceptions || '']
    .join(' ').trim().split(/\s+/).filter(Boolean).length;
  if (syarahWords < 650) err(`${file}: syarah terlalu ringkas (${syarahWords} kata; minimum 650 kata)`);
  if (!existsSync(join(root, 'baca', `${h.page_slug}.html`))) err(`${file}: halaman hasil belum ada — jalankan generator`);
  scanPlaceholders(h, file);
}
// Unit matn Khazanah Islam (mis. Ta'lim al-Muta'allim)
const matnRoot = 'content/khazanah-islam/matn';
const matnFiles = existsSync(join(root, matnRoot))
  ? readdirSync(join(root, matnRoot)).filter(d => statSync(join(root, matnRoot, d)).isDirectory())
      .flatMap(d => list(`${matnRoot}/${d}`))
  : [];
const matnIds = new Set(); const matnKeys = new Set();
for (const [file, u] of matnFiles) {
  if (!u) continue;
  req(u, ['id', 'slug', 'book', 'author', 'book_slug', 'fasal_title_arabic', 'fasal_title_id', 'title', 'title_id', 'author_name', 'collection', 'status', 'page_slug', 'intro', 'arabic_vocalized', 'transliteration', 'indonesian', 'syarah', 'lessons_for_youth', 'reflection_questions', 'quotation_audit', 'source_audit', 'quality_label', 'license', 'meta_description', 'source_name', 'source_url', 'rights_status', 'quality_status', 'translation_license', 'mode_key', 'done_key'], file);
  if (!bookSlugs.has(u.book_slug)) err(`${file}: book_slug tidak dikenal "${u.book_slug}"`);
  if (!Number.isInteger(u.fasal_number) || u.fasal_number < 0) err(`${file}: fasal_number harus bilangan bulat >= 0`);
  if (!Number.isInteger(u.unit_number) || u.unit_number < 1) err(`${file}: unit_number tidak valid`);
  if (matnIds.has(u.id)) err(`${file}: ID unit ganda ${u.id}`); matnIds.add(u.id);
  const key = `${u.book_slug}#${u.fasal_number}.${u.unit_number}`;
  if (matnKeys.has(key)) err(`${file}: nomor unit ganda untuk kitab ini`); matnKeys.add(key);
  const pureText = u.pure_text_edition === true; // edisi murni (mis. Mukhtashar az-Zabidi): tanpa panel Syarah/faedah/refleksi atas keputusan proyek; kitab lain tetap wajib syarah mendalam
  if (pureText && (u.syarah?.phrase_sections?.length || u.syarah?.benefits?.length || u.syarah?.references?.length)) err(`${file}: edisi murni tidak boleh memuat isi syarah`);
  if (!pureText && (!Array.isArray(u.reflection_questions) || u.reflection_questions.length !== 3)) err(`${file}: reflection_questions harus tepat 3`);
  if (!pureText && (!Array.isArray(u.lessons_for_youth) || u.lessons_for_youth.length < 3 || u.lessons_for_youth.length > 5)) err(`${file}: lessons_for_youth harus 3-5 butir`);
  const phrases = u.syarah?.phrase_sections || [];
  if (!pureText && (phrases.length < 3 || phrases.length > 6)) err(`${file}: syarah.phrase_sections harus 3-6 frasa`);
  phrases.forEach((sec, i) => {
    req(sec, ['arabic_phrase', 'heading', 'explanation'], `${file} syarah frasa ${i + 1}`);
    if (sec.arabic_phrase && !String(u.arabic_vocalized || '').includes(sec.arabic_phrase)) err(`${file}: frasa syarah ${i + 1} tidak persis terdapat dalam teks Arab utama`);
  });
  if (!u.syarah?.global_meaning) err(`${file}: syarah.global_meaning kosong`);
  if (!pureText && (!Array.isArray(u.syarah?.benefits) || u.syarah.benefits.length < 5 || u.syarah.benefits.length > 8)) err(`${file}: syarah.benefits harus 5-8 butir`);
  if (!pureText && (!Array.isArray(u.syarah?.youth_application) || !u.syarah.youth_application.length)) err(`${file}: syarah.youth_application kosong`);
  const misc = Array.isArray(u.syarah?.misconceptions) ? u.syarah.misconceptions.join(' ') : (u.syarah?.misconceptions || '');
  if (!misc.trim()) err(`${file}: syarah.misconceptions kosong`);
  if (!pureText && (!Array.isArray(u.syarah?.references) || u.syarah.references.length < 2)) err(`${file}: syarah.references harus sekurang-kurangnya 2 rujukan`);
  const syarahWords = [u.syarah?.global_meaning || '', ...phrases.map(sec => sec.explanation || ''), ...(u.syarah?.benefits || []), ...(u.syarah?.youth_application || []), misc]
    .join(' ').trim().split(/\s+/).filter(Boolean).length;
  if (!pureText && syarahWords < 650) err(`${file}: syarah terlalu ringkas (${syarahWords} kata; minimum 650 kata)`);
  if (!Array.isArray(u.quotation_audit)) err(`${file}: quotation_audit harus array`);
  (u.quotation_audit || []).forEach((q, i) => req(q, ['type', 'text_in_matn', 'attribution_in_matn', 'source_found', 'grading_or_status', 'wording_note'], `${file} audit kutipan ${i + 1}`));
  req(u.source_audit, ['text_basis', 'shamela_role', 'rights', 'original_writing'], `${file} source_audit`);
  if (!Array.isArray(u.source_audit?.shamela_urls)) err(`${file}: source_audit.shamela_urls harus array (boleh kosong bila tidak ada edisi Syamilah, asal dinyatakan di shamela_role)`);
  if (!existsSync(join(root, 'baca', `${u.page_slug}.html`))) err(`${file}: halaman hasil belum ada — jalankan generator`);
  scanPlaceholders(u, file);
}
// Data Al-Qur'an Utsmani per halaman mushaf Madinah
{
  const q = readJSON('content/khazanah-islam/al-quran-utsmani.json');
  if (!q) err('content/khazanah-islam/al-quran-utsmani.json: data mushaf tidak ada');
  else {
    if (q.surahs?.length !== 114) err('mushaf: surah harus 114');
    if (q.pages?.length !== 604) err('mushaf: halaman harus 604');
    if (q.juzs?.length !== 30) err('mushaf: juz harus 30');
    const totalVerses = (q.pages || []).reduce((n, p) => n + (p.verses?.length || 0), 0);
    if (totalVerses !== 6236) err(`mushaf: ayat harus 6.236, ditemukan ${totalVerses}`);
    (q.pages || []).forEach((p, i) => { if (p.page !== i + 1 || !p.verses?.length) err(`mushaf: halaman ${i + 1} tidak berurutan/kosong`); });
    const flat = (q.pages || []).flatMap(p => p.verses.map(v => ({ ...v, page: p.page })));
    const at = (s, a) => flat.find(v => v.s === s && v.a === a);
    if (at(1, 1)?.page !== 1 || at(2, 1)?.page !== 2 || at(2, 255)?.page !== 42 || at(114, 6)?.page !== 604)
      err('mushaf: pemetaan halaman dikenal salah (1:1 hlm.1, 2:1 hlm.2, 2:255 hlm.42, 114:6 hlm.604)');
    if (!String(q.meta?.arabic_license || '').includes('Creative Commons Attribution 3.0')) err('mushaf: lisensi Tanzil CC BY 3.0 harus dinyatakan');
    if (!String(q.meta?.copyright_block || '').includes('Tanzil Project')) err('mushaf: blok hak cipta Tanzil harus disertakan');
    if (!String(q.meta?.translation_source || '').includes('2010')) err('mushaf: terjemahan Kemenag edisi 2010 harus dinyatakan jujur');
    if (!/^[0-9a-f]{64}$/.test(q.meta?.arabic_sha256 || '')) err('mushaf: checksum teks Arab harus tercatat');
    for (const f of ['baca/al-quran-utsmani.html', 'baca/al-quran-halaman-001.html', 'baca/al-quran-halaman-042.html', 'baca/al-quran-halaman-604.html']) {
      if (!existsSync(join(root, f))) err(`mushaf: ${f} belum ada — jalankan generator`);
    }
    if (existsSync(join(root, 'baca/al-quran-utsmani.html'))) {
      const toc = readFileSync(join(root, 'baca/al-quran-utsmani.html'), 'utf8');
      if (toc.includes('Dalam penyiapan')) err('mushaf: daftar isi masih memuat penanda Dalam penyiapan');
      if (!toc.includes('data-ayat-search')) err('mushaf: daftar isi harus punya lompat ayat');
    }
    if (existsSync(join(root, 'baca/al-quran-halaman-042.html'))) {
      const p42 = readFileSync(join(root, 'baca/al-quran-halaman-042.html'), 'utf8');
      if (!p42.includes('id="ayat-2-255"') || !p42.includes('۝٢٥٥')) err('mushaf: halaman 42 harus memuat Ayat Kursi 2:255 bertanda akhir ayat');
      if (!p42.includes('data-mode="arab"') || !p42.includes('https://tanzil.net/')) err('mushaf: halaman 42 bawaan Arab saja + atribusi Tanzil wajib');
    }
  }
  const entry = (catalog?.books || []).find(b => b.slug === 'al-quran-utsmani');
  if (!entry || entry.catalog_number !== 180 || entry.read_label !== 'Baca') err('katalog: Al-Qur\'an harus katalog 180 dengan tombol Baca saja');
}
for (const [file, pg] of list('content/pages')) {
  if (!pg) continue;
  req(pg, ['slug', 'title', 'status', 'body'], file);
  if (!slugOk(pg.slug)) err(`${file}: slug tidak valid`);
  scanPlaceholders(pg, file);
}
// Tautan relatif pada HTML hasil
for (const dir of ['.', 'baca', 'halaman']) {
  if (!existsSync(join(root, dir))) continue;
  for (const f of readdirSync(join(root, dir)).filter(x => x.endsWith('.html'))) {
    const html = readFileSync(join(root, dir, f), 'utf8');
    for (const m of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
      const href = m[1];
      if (/^(https?:|mailto:|data:)/.test(href)) continue;
      if (/(^|\/)content\//.test(href)) { err(`${dir}/${f}: tautan relatif ke content/ tidak boleh ada (content/ tidak diterbitkan; tautan data harus ke GitHub) -> ${href}`); continue; }
      const target = join(root, dir, href.split('?')[0]);
      if (!existsSync(target)) err(`${dir}/${f}: tautan relatif tidak ada -> ${href}`);
    }
  }
}
if (errors.length) { console.error('Validasi GAGAL:\n' + errors.map(e => ' - ' + e).join('\n')); process.exit(1); }
console.log('Validasi lulus: katalog, buku, bab, hadis, unit matn, halaman, ID paragraf, dan tautan relatif.');
