# Isi Pustaka Klasik Terbuka (sumber kebenaran)

Seluruh isi yang dapat diedit tinggal di folder ini. Halaman HTML dihasilkan
oleh `node tools/build.mjs`; jangan mengedit hasil HTML manual.

```text
content/
├── catalog.json                 # kartu katalog beranda
├── site.json                    # teks beranda
├── pages/                       # halaman situs (mis. tentang-proyek.json)
├── klasik-dunia/
│   ├── books/                   # metadata buku Klasik Dunia
│   └── chapters/                # bab dwibahasa per paragraf
└── khazanah-islam/
    ├── books/                   # metadata kitab Khazanah Islam
    └── hadith/                  # hadis/matn Arab + terjemahan + penjelasan
```

Folder lama `klasik-dunia/apology-plato/` dan `khazanah-islam/arbain-nawawiyah/`
hanya berisi penunjuk `moved_to`. Editor bekerja lewat panel `/admin/`
(Decap CMS) atau mengedit JSON ini lalu menjalankan:

```bash
node tools/validate.mjs
node tools/build.mjs
```

Setiap buku/bab/hadis wajib mencatat sumber edisi, status hak cipta, dan
status kualitas/peninjauan. Lihat `docs/PANDUAN-ADMIN-EDITOR.md`.
