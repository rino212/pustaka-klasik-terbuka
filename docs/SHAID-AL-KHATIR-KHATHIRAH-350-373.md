# Audit Shaid al-Khatir Khathirah 350–373 (tiga paket)

Basis: `workspace/projects/marcus12-shaid330349-staging` (basis 3502ad1 menurut
koordinator; Marcus Buku I–II, Shaid Muqaddimah + Khathirah 1–349, entri fasals
terakhir SHA-349). Paket asal tidak diubah:
`Pustaka-Klasik-Terbuka-Shaid-al-Khatir-Khathirah-350-359.zip`,
`…-360-369.zip`, `…-370-373.zip` di `workspace/user/files/`.

Hasil siap overlay di direktori ini:

- `units/sha-350.json` … `units/sha-373.json` — 24 unit terkoreksi, hanya unit
  baru (impor selektif; tanpa katalog, metadata buku utuh, unit lama, HTML).
- `entri-metadata-350-373.json` — 24 entri fasals gabungan, cocok dengan unit.
- Laporan ini. Katalog final **tidak** diubah (tugas koordinator); tidak ada
  push/live.

Simulasi overlay (di /tmp, bukan katalog final): unit dimasukkan ke salinan
staging dan 24 entri fasals ditambahkan ke buku (374 entri termasuk
muqaddimah); `node tools/build.mjs` menulis 600 file dan
`node tools/validate.mjs` **lulus**. Deskripsi/status/source_reference buku dan
penanda selesai dalam simulasi belum diperbarui dari 349 — tugas koordinator.

## Standar yang terpenuhi

- Label persis “Draf AI disunting Ren, belum ditinjau ahli independen.” dan
  lisensi “Lisensi terjemahan dan syarah menunggu keputusan proyek.” di semua
  unit; penyunting Hasan **as-Samahi** Suwaidan, edisi Dar al-Qalam, Syamilah
  book/12028; judul penyunting diawali فصل: dan judul Indonesia diakhiri
  “(judul penyunting Dar al-Qalam)”.
- Arab berharakat lengkap editorial (rasio harakat/huruf ±0,81–0,89),
  terjemahan Indonesia lengkap, syarah **751–839 kata** (semua ≥650), 6
  phrase_sections (frasa persis substring arabic_vocalized), 7 benefits, 4
  youth_application, 5 misconceptions, 3 references, 5 lessons, 3 reflection.
- Matn diverifikasi langsung Syamilah **/766–/818** berurutan (cetak 466–498,
  paragraf 1527–1674) dan daftar isi **/892** (cetak 559). Urutan menyambung
  349 (/765, paragraf 1526): 350 /766–767 paragraf 1527–1534 … 373 /818
  paragraf 1670–1674.
- **368–369 kini terverifikasi langsung**: halaman /807–811 dibuka dalam audit
  ini tanpa 429. Paket masuk jujur mengosongkan shamela_urls karena batas laju
  dan memakai cuplikan terindeks + Wikisource; teksnya cocok persis, termasuk
  bacaan «يتسفت الفتيت» dan «عثمان الباقلاوي». URL kini diisi dan
  source_audit/quotation_audit diperbarui menyatakan pembukaan langsung audit
  Ren (pola yang sama seperti 349).
- **373 adalah unit terakhir** Shaid al-Khatir dalam penomoran Dar al-Qalam:
  daftar isi /892 berakhir 373 فصل: العاقل يدبر بعقله عيشته في الدنيا cetak
  498, paragraf 1674 adalah penutup penulis sendiri. Sesudahnya lampiran
  *Laftat al-Kabad ila Nashīhat al-Walad* (374 المقدمة cetak 499, 375/1 فصل:
  تميز الآدمي بالعقل cetak 500) — **tidak dimasukkan** dan tidak dicampur;
  keputusan memasukkannya sebagai karya tersendiri menunggu Rino. Edisi lain
  ada yang menyebut 372 fasal; perbedaan dicatat jujur di paket dan tetap
  dipertahankan.
- Takhrij/syair jujur dan pagar kuat, antara lain: nisbat bait ar-Radhi 352
  tidak terverifikasi; sanad 33.000 tahanan 353 lemah (‘Abbad bin Katsir);
  kisah nabi 354 Israiliyyat menurut catatan kaki edisi sendiri, hadis
  kebaikan baru lemah, hadis Abu Bakr diperselisihkan, catatan kaki «ابن حيان»
  keliru (Ibnu Hibban); hadis ilmu 360 gabungan dua lafaz; sandal Nabi 361
  Bukhari 3107/5857; bait hilal dan bait fikrah 362 tanpa nisbat terverifikasi;
  hadis air diam 365 Bukhari 239/Muslim 282 lafaz Tirmidzi 68, nisbat Dawud
  azh-Zhahiri tidak terverifikasi, bait Hassan/Imru’ al-Qais terdukung Diwan;
  hadis ru’yah 367 Bukhari 573/Muslim 633 (catatan kaki edisi meleset 572);
  kisah Waddhah 371 diperselisihkan keras; bait 372 tanpa nisbat; bait 373
  diperselisihkan Mansur al-Faqih vs al-Qadhi Ibnu Ma‘ruf. Pagar takfir
  (353, 358, 365, 367, 371), hudud (353, 363), Israiliyyat/kemaksuman nabi
  (354), kesehatan jiwa dan menyakiti diri (350, 354–355, 361, 366, 371–372,
  termasuk al-Hajj 15 bukan anjuran menyakiti diri), kekerasan keluarga (356),
  perbudakan/eksploitasi remaja/warna kulit (365–366), kehormatan Aisyah dan
  Zainab radhiyallahu ‘anhuma (372), hak istri/anak, persetujuan, dan
  perlindungan anak (369, 373) semuanya terpasang di syarah/misconceptions.

## Koreksi di salinan terkoreksi

- **350–359**: seluruhnya semula satu paragraf; jeda paragraf edisi dipulihkan
  di Arab dan Indonesia menurut nomor paragraf (Arab–Indonesia kini sejajar:
  350 delapan paragraf … 354 tujuh belas, 355 empat, 356–357 dua, 358 delapan,
  359 lima).
- **360–373**: jeda paragraf semula `\n` tunggal (ter-render sebagai `<br>`
  dalam satu paragraf); dinormalkan menjadi paragraf penuh `\n\n`, baris bait
  syair tetap satu paragraf. Arab–Indonesia sejajar di semua unit.
- **354**: judul ganda «فصل: فصل ينبغي تأمله: الجزاء بالمرصاد» diluruskan
  menjadi «فصل: ينبغي تأمله: الجزاء بالمرصاد» (heading asal edisi tetap
  dinyatakan di intro; daftar isi edisi sendiri menulis «فصل: الجزاء
  بالمرصاد» cetak 471). Entri metadata disesuaikan.
- **355**: terjemahan al-hibr «pendeta yang alim» → «ulama besar yang alim».
- **358**: al-khul‘a’ «orang bebas» → «orang yang lepas kendali» (matn dan
  syarah).
- **368**: shamela_urls diisi /807–809; takhrij dilengkapi catatan bahwa
  catatan kaki edisi menulis at-Tirmidzi «2364 dan 3465», sedangkan nomor
  terverifikasi lafaz kurma surga adalah **3464** (hasan sahih gharib menurut
  at-Tirmidzi; bukan Bukhari–Muslim walaupun matn berkata «في الصحيح»).
- **369**: shamela_urls diisi /810–811; takhrij Aisyah dilengkapi temuan audit:
  catatan kaki edisi menunjuk **at-Tirmidzi 2732** (kisah Zaid bin Haritsah;
  hasan gharib menurut at-Tirmidzi, lemah menurut al-Albani dan catatan kaki
  edisi sendiri menilainya dhaif), sedangkan rumusan matn adalah gabungan yang
  tidak sahih sebagaimana dirumuskan (jalur lafaz pendek Tirmidzi 2769/Ibnu
  Majah 662 dari mawla Aisyah; tambahan dua arah dinilai batil oleh Ibnu
  Hajar). Paket masuk melewatkan catatan kaki ini karena cuplikannya terpotong.
- Catatan pemulihan jeda paragraf dan pembukaan langsung 368–369 ditambahkan ke
  source_audit unit terkait.

Bacaan editorial paket yang dipertahankan dan dinyatakan apa adanya: 350
«وكان يضع» atas «وكن يضع»; 351 «مآلهم», «يتسمى»; 353 «لما قطعت» atas «لم
قطعت»; 355 «الميتة» atas «الميتى»; 358 «يستحقها/كلمة/ليدلوا» atas bacaan
terbalik Syamilah dan titik-titik «ولو أليق.... منكم أهلككم» diterjemahkan apa
adanya; 359 «أعدت» atas «أعددت», «مركبه»; 361 «الدين» atas dugaan catatan kaki
terhadap «الدنيا», «يستعذب»; 362 «حبا» dugaan penyunting atas «حيا» dan kata
al-firshad catatan kaki yang tidak tampak (kemungkinan kata gugur); 364
«الخوص/يستخدَم»; 365 «أكبر/يقطرن/طيبا»; 367 «بواقعاتهم» janggal dipertahankan;
370 nama al-Majdzu‘i mengikuti Syamilah; 371 «مخلوق» atas «خلوق» dan ungkapan
«قد ضاقت الدنيا إلا من روحي» ditandai janggal; 372 «رضي الله عنها» dan
«فيتنغص عند وجوده». Judul Arab 360–369 berharakat penuh dipertahankan
(konsisten di dalam paketnya dan cocok metadata; tetangganya berharakat
sebagian).

## Keterbatasan dan tugas koordinator

- Harakat editorial belum ditinjau ahli independen; pembanding cetakan lama
  al-Khanji dan tahqiq Amir bin Ali Yasin belum dibuka.
- Kisah/atsar tanpa sanad, angka sejarah, dan sebagian takhrij dari cuplikan
  terindeks dinyatakan apa adanya di quotation_audit tiap unit; tidak dijadikan
  kaidah.
- Koordinator: gabungkan 24 entri metadata, perbarui
  description/status/source_reference buku dari 1–349 menjadi **1–373**
  (Syamilah /766–818 untuk rentang ini, cetak 466–498), tandai kitab
  **selesai** di katalog/daftar isi (navigasi akhir 373), dan putuskan bersama
  Rino soal lampiran *Laftat al-Kabad* — jangan dicampur ke khathirah tanpa
  keputusan itu.
