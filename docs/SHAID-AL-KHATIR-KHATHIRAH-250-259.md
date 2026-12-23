# Audit Shaid al-Khatir Khathirah 250–259 (Ren)

**Putusan: LOLOS dengan koreksi** — 10 unit terkoreksi siap impor ada di
`content/khazanah-islam/matn/shaid-al-khatir/sha-250.json` … `sha-259.json`
(struktur path sama dengan staging), ditambah `entri-metadata-250-259.json`
terkoreksi. Katalog, metadata buku utuh, dan HTML generator **tidak** diubah;
integrasi oleh koordinator. Tidak ada push/live dari audit ini.
Basis staging Thoreau 1–2 + Shaid 1–249 dan `admin/config.yml` dengan
`base_url` Worker aktif tidak disentuh.

## Kesesuaian pola paket

- ZIP hanya berisi unit baru 250–259 + `entri-metadata-250-259.json` +
  `docs/SHAID-AL-KHATIR-KHATHIRAH-250-259.md` + `BACA-DULU-IMPOR.md`.
  **Tanpa** katalog, metadata buku utuh, unit ≤249, atau HTML. Sesuai brief §6.
- Namun laporan paket keliru menyebut dirinya "paket kumulatif … katalog
  langsung 1–259" dan label "draf AI yang disunting Muse" — keduanya tidak
  sesuai isi ZIP dan brief. JSON unit sendiri benar memakai label persis
  "Draf AI disunting Ren, belum ditinjau ahli independen." dan lisensi persis
  "Lisensi terjemahan dan syarah menunggu keputusan proyek." Laporan paket
  tidak diimpor.
- Ejaan penyunting **as-Samahi** benar di semua `source_name`; judul
  `fasal_title_id` berpenanda "(judul penyunting Dar al-Qalam)" dan
  `fasal_title_arabic` diawali `فصل:`.
- Kunci JSON identik dengan unit 249; `lessons_for_youth` 5,
  `reflection_questions` 3, frasa syarah 6 (3–6), faedah 7 (5–8),
  rujukan ≥2, dan tiap `arabic_phrase` persis terdapat dalam
  `arabic_vocalized` (diperiksa programatis).
- Koreksi metadata: `title_id` entri paket masih membawa akhiran
  "(judul penyunting Dar al-Qalam)"; pola entri 249 di staging polos.
  Akhiran dibuang pada `entri-metadata-250-259.json` terkoreksi
  (penanda judul penyunting tetap ada di `fasal_title_id` unit).

## Halaman Syamilah yang dibuka audit ini

shamela.ws/book/12028/**565–585** dibuka langsung satu per satu (565–584 isi
250–259; 585 hanya memastikan 260 mulai di sana, cetak hlm. 363).
Pemetaan cetak Dar al-Qalam terverifikasi dari header: 250 hlm. 352–354,
251 hlm. 355–356, 252 hlm. 356–357, 253 hlm. 357–358, 254 hlm. 358–359,
255 hlm. 359, 256 hlm. 359–360, 257 hlm. 360–361, 258 hlm. 361–362,
259 hlm. 362–363. Matn Arab tiap unit dicocokkan kata demi kata terhadap
halaman-halaman itu; harakat adalah pelengkapan editorial (rasio harakat
±0,84–0,89 per huruf, belum ditinjau ahli independen).

## Kata syarah (rumus validator staging)

global_meaning + penjelasan frasa + benefits + youth_application +
misconceptions (judul frasa tidak dihitung):

| Unit | 250 | 251 | 252 | 253 | 254 | 255 | 256 | 257 | 258 | 259 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Kata | 761 | 757 | 782 | 780 | 755 | 803 | 852 | 796 | 775 | 764 |

Semua ≥650. (252/253/256 naik dari angka laporan paket karena pagar
tambahan audit ini.)

## Koreksi per unit

- **250** — Terjemahan `الْمُسْتَحْسَنَةُ الَّتِي تَبْغِي` diluruskan dari
  "merasa dirinya baik" menjadi "dipandang baik rupanya tetapi berbuat
  zina" (bacaan makna masih dapat diperdebatkan, dicatat di keterbatasan).
  Bahasa merendahkan pekerja kasar/penduduk desa/perempuan sudah dipagari
  syarah dengan QS Al-Hujurat 49:13; gema QS Hud 11:85 dicatat bukan
  kutipan harfiah; entri "tanpa kutipan langsung" eksplisit. Bacaan
  `سُلِّمَ عَلَيْهِ` mengikuti catatan penyunting, sudah dicatat unit.
- **251** — Tashif transkripsi Syamilah `الغفل/الغيمان` → `الْعَقْل/الْإِيمَان`
  dan varian `فَظَاعَتِهَا/قُطَّاعِهَا`, `تَرَكَ/تَرَكْتَ` sudah dicatat jujur.
  Kisah Abu Hamid ath-Thusi **terverifikasi** ada di *Mizan al-'Amal*
  al-Ghazali (edisi Sulaiman Dunya, Dar al-Ma'arif, hlm. 221–222) dengan
  varian redaksi (tambahan *wathan/wilayah*, *majmu' al-hamm*) — sesuai
  catatan unit. Frasa "la 'ain ra'at…" gema hadis qudsi sahih Bukhari–Muslim
  sebagai parafrase tanpa atribusi (nomor tidak ditulis unit; tidak
  ditambahkan karena tidak diverifikasi ulang di audit ini). *Malikhuliya*
  dipagari sebagai istilah medis historis, bukan diagnosis; diarahkan ke
  tenaga ahli. Tanpa perubahan.
- **252** — **Koreksi takhrij terpenting.** Lafaz matn `«عَلَيْكَ بِذَاتِ الدِّينِ»`
  adalah riwayat **Jabir bin 'Abdillah, Shahih Muslim no. 715** dan
  **Jami' at-Tirmidzi no. 1086** (terverifikasi), bukan sekadar "riwayat lain
  dari Jabir dalam at-Tirmidzi"; riwayat sejajar Abu Hurairah berbunyi
  `«فَاظْفَرْ بِذَاتِ الدِّينِ»` (Bukhari 5090, Muslim 1466). Catatan kaki edisi
  "Bukhari 443, Muslim 1466, dari Jabir" keliru dua nomornya dan tidak
  diikuti — kini dinyatakan persis begitu. Pagar ditambah: nafkah istri hak
  istri (bukan permainan kuasa) dan kisah budak perempuan khalifah adalah
  perbudakan historis tanpa sanad yang **tidak boleh diikuti**; persetujuan
  berlaku penuh. Dua syair tanpa atribusi penyair, dinyatakan apa adanya.
- **253** — Kata Inggris "necessarily" dalam audit kutipan diganti bahasa
  Indonesia. Pagar takfir ditambah eksplisit untuk `فَيَقْطَعُ بِكُفْرِكَ`:
  mengkafirkan bukan wewenang pembaca. Frasa kurung siku `[لِأَنَّهُ يُسُوؤُكَ]`
  dan varian naskah (`فَانْكَسَرَتْ`, `جِبِلَّة`/`الْحَيَاءِ`) sudah dicatat.
  Syair al-Bazzaz: penyampai, bukan tentu pengarang; tanpa sanad lengkap.
  Gema QS Al-Muzzammil 73:10 dicatat bukan kutipan lengkap.
- **254** — Bacaan `الْأَسْحَاتَ` mengikuti catatan penyunting atas transkripsi
  `الْأَحْسَاتَ`, varian dicatat. Rujukan ketiga paket (Bukhari 1442/Muslim
  1010, doa malaikat soal infak) tidak relevan dengan isi dan diganti
  QS An-Nisa' 4:58 (amanah dan keadilan). Pagar anti-generalisasi pejabat
  sudah ada. Tanpa kutipan langsung, entri eksplisit.
- **255** — Koreksi huruf Syamilah `يتسعبد/فيما يقي` → `يَسْتَعْبِد/فِيمَا بَقِيَ`
  sudah dicatat. Rujukan *Jawahir al-Balaghah* dan "edisi Naji ath-Thanthawi"
  tidak terverifikasi pada audit ini dan diganti QS Al-Baqarah 2:262 dan
  2:264 (sedekah tanpa ungkitan); nisbat makna syair kepada Ali dinyatakan
  masyhur tanpa sanad terverifikasi, bukan hadis. Pagar: bukan larangan
  menerima zakat/bantuan darurat.
- **256** — Klaim *Diwan ash-Shababah*/nisbat al-Ma'mun atas bait tidak
  lengkap **tidak terverifikasi** pada audit ini; dilunakkan menjadi
  "penyair tidak disebut, nisbat tidak terverifikasi, titik-titik
  dipertahankan" dan rujukannya diganti QS Ar-Rum 30:21. Takhrij
  **terverifikasi**: tambahan `وَيَمُصُّ لِسَانَهَا` dalam Sunan Abi Dawud
  no. 2386 dhaif (al-Albani; Ibn al-A'rabi: sanad tidak sahih; tahqiq
  al-Arna'uth: sahih tanpa tambahan itu, lemah karena Muhammad bin Dinar
  dan Sa'd bin Aws) — sesuai unit. Klaim medis "intisari" dipagari bukan
  panduan modern. Pagar ditambah eksplisit: konteks pernikahan dewasa,
  perlindungan anak dan persetujuan mengikat penuh.
- **257** — Koreksi transkripsi `الْأَعْرَاب` (bukan `الأعراض`),
  `الْجَوَاهِرِ وَالْأَعْرَاضِ`, `غَرَقُهُ` sudah dicatat. "Lima pokok" matn
  dilengkapi hadis Jibril Muslim no. 8 (enam termasuk qadar); rumusan
  istiwa' dicatat ringkasan atsar Malik dengan variasi redaksi, bukan
  fatwa proyek; perbedaan ulama dihormati, anti-takfir di penerapan muda.
  Tanpa perubahan.
- **258** — Bacaan paket `وَتَهْدِمُ الْعُمْرَ` (mengikuti transkripsi
  pembanding Wikisource) **dikembalikan ke bacaan edisi acuan**
  `وَيَهْدِمُ الْعُمْرَ`; varian tetap dicatat di `source_audit`. Varian lain
  (`حَبَّة/مَحَبَّة`, `مُحْزِنًا/مُجْرِئًا`, `الْغِرّ/الْغُمْر`, `شَائِب/شَامِت`)
  dan frasa sulit `فَإِذَا أَنِفَتْ` sudah dicatat apa adanya. Hudud dipagari
  urusan hukum berwenang, bukan main hakim sendiri. Rujukan Wikisource
  dipertahankan sebagai pembanding transkripsi (bukan edisi kritis),
  dinyatakan demikian.
- **259** — Takhrij **terverifikasi**: tiga sahabat Tabuk Bukhari 4418 dan
  Muslim **2769** (catatan penyunting 2739 keliru, tidak diikuti);
  `«صَلِّ صَلَاةَ مُوَدِّعٍ»` Ibnu Majah 4171 dari Abu Ayyub — hasan menurut
  al-Albani, dhaif menurut penilai lain (mis. Zubair Ali Zai; al-Haitsami
  menilai sanadnya dhaif menurut catatan penyunting) — dicatat
  diperselisihkan, tidak diklaim sahih mutlak. Contoh potong tangan lima
  qirath dipagari argumen penulis, bukan fatwa/main hakim; nilai persis
  qirath tidak dinyatakan mutlak. Bacaan `عَلَى الْحَزْمِ` atas transkripsi
  `على الحرام` sudah dicatat.

## Keterbatasan

- Harakat editorial belum ditinjau ahli independen; label draf dipertahankan.
- Penyair syair 252 (dua bait), 253, 255 dan bait tak lengkap 256 tidak
  teridentifikasi; sumber kisah budak perempuan 252 tidak ditemukan.
- Makna `الْمُسْتَحْسَنَة` (250), `طَلَبُوا الرَّاحَةَ مِنْكَ` (253), dan
  `فَإِذَا أَنِفَتْ` (258) tidak sepenuhnya jernih; terjemahan hati-hati,
  tidak dibangun kaidah besar di atasnya.
- Pembanding cetakan al-Khanji dan tahqiq Amir bin Ali Yasin tidak dibuka
  pada audit ini; varian yang disebut unit berasal dari catatan penyunting
  dan transkripsi pembanding yang dinyatakan unit, bukan perbandingan
  langsung kedua cetakan itu.
- Nomor hadis qudsi 251 dan nilai persis lima qirath 259 tidak diverifikasi
  ulang; keduanya tidak ditulis sebagai kepastian dalam unit.
