// Alat enkripsi Ruang Khusus — HANYA dijalankan di mesin admin (Ren),
// TIDAK PERNAH di CI/generator. Generator CI tidak memegang kunci dan
// hanya menyalin ciphertext apa adanya: indeks ke data/ruang-khusus.json
// dan bagian per buku ke data/ruang-khusus/paket-rk-*.json.
//
// Pakai:
//   node tools/enkripsi-ruang-khusus.mjs \
//     --masuk /path/privat/buku-restricted.json \
//     --kunci-file /path/privat/kunci-admin.txt \
//     --keluar content/ruang-khusus/paket.json
//
// Berkas masuk (PLAINTEXT, simpan di inbox privat / mesin admin saja,
// JANGAN pernah masuk repo publik):
//   { "books": [ {
//       "title": "...", "author": "...", "original": "...",
//       "category": "...", "reason": "...", "description": "...",
//       "color": "linear-gradient(...)",
//       "units": [ { "title": "...", "original_label": "Teks Sanskerta",
//                    "original_lang": "sa", "original_dir": "ltr",
//                    "paragraphs": [ {"original":"...","indonesian":"..."} ],
//                    "notes": "..." } ]
//   } ] }
//
// Hasilnya terpecah: paket.json hanya INDEKS (id buram acak, salt, meta
// terenkripsi, daftar bagian) dan paket-rk-<id>-NN.json memuat unit
// terenkripsi per buku, tiap berkas <= MAX_PART_BYTES agar jauh di bawah
// batas unggah konektor. Judul/pengarang/alasan pun terenkripsi di
// muatan "meta"; isi tiap unit terenkripsi sendiri-sendiri.
// Kriptografi: PBKDF2-SHA256 600.000 iterasi -> AES-256-GCM (WebCrypto
// di browser pembaca membuka dengan frasa kunci dari admin).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto';

export const ITERATIONS = 600000;
export const MAX_PART_BYTES = 1000000; // jauh di bawah batas konektor 8.351.190 byte
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i > -1 ? args[i + 1] : ''; };

export function encryptPayload(passphrase, salt, plaintextObj) {
  const key = pbkdf2Sync(passphrase, salt, ITERATIONS, 32, 'sha256');
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([cipher.update(JSON.stringify(plaintextObj), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag(); // WebCrypto mengharapkan tag menempel di akhir ciphertext
  return { iv: iv.toString('base64'), ciphertext: Buffer.concat([ct, tag]).toString('base64') };
}

function encryptBooksV1(passphrase, books) {
  return {
    version: 1,
    kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: ITERATIONS },
    cipher: { name: 'AES-GCM', key_bits: 256 },
    books: books.map((b) => {
      if (!b.title || !Array.isArray(b.units) || !b.units.length) {
        throw new Error('Buku restricted wajib title + units tidak kosong: ' + (b.title || '(tanpa judul)'));
      }
      const salt = randomBytes(16);
      const meta = {
        title: b.title, author: b.author || '', original: b.original || '',
        category: b.category || '', reason: b.reason || '',
        description: b.description || '', color: b.color || '',
        restricted: b.restricted === true,
        ruang_khusus_18plus: b.ruang_khusus_18plus === true,
        public_catalogue: b.public_catalogue === true,
        search_index: b.search_index === true,
        plaintext_public_repo: b.plaintext_public_repo === true,
        unit_titles: b.units.map(u => u.title || ''),
      };
      return {
        id: 'rk-' + randomBytes(8).toString('hex'),
        salt: salt.toString('base64'),
        meta: encryptPayload(passphrase, salt, meta),
        units: b.units.map(u => encryptPayload(passphrase, salt, {
          title: u.title || '',
          original_label: u.original_label || 'Teks asli',
          original_lang: u.original_lang || '',
          original_dir: u.original_dir === 'rtl' ? 'rtl' : 'ltr',
          paragraphs: (u.paragraphs || []).map(p => ({
            original: p.original || '', indonesian: p.indonesian || '',
          })),
          notes: u.notes || '',
        })),
      };
    }),
  };
}

// Pecah paket v1 (satu berkas) menjadi indeks v2 + bagian per buku.
// Ciphertext/salt/IV dipertahankan persis — tidak ada dekripsi ulang.
export function splitPaket(paket) {
  const parts = new Map();
  const index = {
    version: 2,
    kdf: paket.kdf,
    cipher: paket.cipher,
    books: (paket.books || []).map((b) => {
      const groups = [];
      let cur = [], curSize = 200;
      for (const u of b.units || []) {
        const size = JSON.stringify(u).length + 2;
        if (cur.length && curSize + size > MAX_PART_BYTES) { groups.push(cur); cur = []; curSize = 200; }
        cur.push(u); curSize += size;
      }
      if (cur.length) groups.push(cur);
      const names = groups.map((units, i) => {
        const name = `paket-${b.id}-${String(i + 1).padStart(2, '0')}.json`;
        parts.set(name, { version: 2, book: b.id, part: i + 1, units });
        return name;
      });
      return { id: b.id, salt: b.salt, meta: b.meta, unit_count: (b.units || []).length, parts: names };
    }),
  };
  return { index, parts };
}

export function encryptBooks(passphrase, books) {
  return splitPaket(encryptBooksV1(passphrase, books));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const masuk = opt('--masuk'), kunciFile = opt('--kunci-file');
  const keluar = opt('--keluar') || 'content/ruang-khusus/paket.json';
  const passphrase = (kunciFile ? readFileSync(kunciFile, 'utf8') : (process.env.RK_PASSPHRASE || '')).trim();
  if (!masuk || !passphrase) {
    console.error('Pakai: node tools/enkripsi-ruang-khusus.mjs --masuk <plaintext-privat.json> --kunci-file <kunci-admin.txt> [--keluar content/ruang-khusus/paket.json]');
    process.exit(1);
  }
  const data = JSON.parse(readFileSync(masuk, 'utf8'));
  const { index, parts } = encryptBooks(passphrase, data.books || []);
  const dir = dirname(keluar);
  mkdirSync(dir, { recursive: true });
  // Buang bagian lama agar tidak ada ciphertext yatim dari paket sebelumnya.
  for (const f of readdirSync(dir)) {
    if (/^paket-rk-[0-9a-f]{16}-\d{2}\.json$/.test(f) && !parts.has(f)) rmSync(`${dir}/${f}`);
  }
  for (const [name, part] of parts) writeFileSync(`${dir}/${name}`, JSON.stringify(part, null, 2) + '\n');
  writeFileSync(keluar, JSON.stringify(index, null, 2) + '\n');
  console.log(`Terenkripsi ${index.books.length} buku -> ${keluar} + ${parts.size} berkas bagian (hanya ciphertext; plaintext tetap di ${masuk})`);
}
