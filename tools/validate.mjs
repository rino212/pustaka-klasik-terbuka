// Validator isi Pustaka Klasik Terbuka — tanpa dependensi eksternal.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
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

const bookSlugs = new Set();
for (const dir of ['content/klasik-dunia/books', 'content/khazanah-islam/books']) {
  for (const [file, b] of list(dir)) {
    if (!b) continue;
    req(b, ['slug', 'title_id', 'author_name', 'collection', 'category', 'description', 'status', 'source_name', 'rights_status', 'quality_status', 'translation_license'], file);
    if (!slugOk(b.slug)) err(`${file}: slug tidak valid`);
    if (bookSlugs.has(b.slug)) err(`${file}: slug buku ganda`);
    bookSlugs.add(b.slug); scanPlaceholders(b, file);
  }
}
const chapterKeys = new Set();
for (const [file, ch] of list('content/klasik-dunia/chapters')) {
  if (!ch) continue;
  req(ch, ['slug', 'book_slug', 'number', 'title_id', 'author_name', 'collection', 'status', 'page_slug', 'intro', 'colophon', 'source_name', 'rights_status', 'quality_status', 'translation_license', 'paragraphs'], file);
  if (!bookSlugs.has(ch.book_slug)) err(`${file}: book_slug tidak dikenal "${ch.book_slug}"`);
  const key = `${ch.book_slug}#${ch.number}`;
  if (chapterKeys.has(key)) err(`${file}: nomor bab ganda untuk buku ini`); chapterKeys.add(key);
  const ids = new Set();
  (ch.paragraphs || []).forEach((p, i) => {
    req(p, ['id', 'english', 'indonesian'], `${file} paragraf ${i + 1}`);
    if (ids.has(p.id)) err(`${file}: ID paragraf ganda ${p.id}`); ids.add(p.id);
    const m = String(p.id).match(/(\d+)\.(\d+)$/);
    if (!m || Number(m[1]) !== ch.number || Number(m[2]) !== i + 1) err(`${file}: ID paragraf tidak berurutan pada posisi ${i + 1}: ${p.id}`);
  });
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
      const target = join(root, dir, href.split('?')[0]);
      if (!existsSync(target)) err(`${dir}/${f}: tautan relatif tidak ada -> ${href}`);
    }
  }
}
if (errors.length) { console.error('Validasi GAGAL:\n' + errors.map(e => ' - ' + e).join('\n')); process.exit(1); }
console.log('Validasi lulus: katalog, buku, bab, hadis, halaman, ID paragraf, dan tautan relatif.');
