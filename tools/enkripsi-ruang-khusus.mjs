// Alat enkripsi Ruang Khusus — HANYA dijalankan di mesin admin (Ren),
// TIDAK PERNAH di CI/generator. Generator CI tidak memegang kunci dan
// hanya menyalin ciphertext apa adanya ke data/ruang-khusus.json.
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
// Hasil paket.json hanya berisi ciphertext: id buram acak, salt acak per
// buku, IV acak per muatan. Judul/pengarang/alasan pun terenkripsi di
// muatan "meta"; isi tiap unit terenkripsi sendiri-sendiri.
// Kriptografi: PBKDF2-SHA256 600.000 iterasi -> AES-256-GCM (WebCrypto
// di browser pembaca membuka dengan frasa kunci dari admin).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto';

export const ITERATIONS = 600000;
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

export function encryptBooks(passphrase, books) {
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

if (import.meta.url === `file://${process.argv[1]}`) {
  const masuk = opt('--masuk'), kunciFile = opt('--kunci-file');
  const keluar = opt('--keluar') || 'content/ruang-khusus/paket.json';
  const passphrase = (kunciFile ? readFileSync(kunciFile, 'utf8') : (process.env.RK_PASSPHRASE || '')).trim();
  if (!masuk || !passphrase) {
    console.error('Pakai: node tools/enkripsi-ruang-khusus.mjs --masuk <plaintext-privat.json> --kunci-file <kunci-admin.txt> [--keluar content/ruang-khusus/paket.json]');
    process.exit(1);
  }
  const data = JSON.parse(readFileSync(masuk, 'utf8'));
  const paket = encryptBooks(passphrase, data.books || []);
  mkdirSync(dirname(keluar), { recursive: true });
  writeFileSync(keluar, JSON.stringify(paket, null, 2) + '\n');
  console.log(`Terenkripsi ${paket.books.length} buku -> ${keluar} (hanya ciphertext; plaintext tetap di ${masuk})`);
}
