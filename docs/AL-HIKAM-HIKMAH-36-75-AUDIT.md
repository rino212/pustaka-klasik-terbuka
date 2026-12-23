# Audit Al-Hikam Hikmah 36–75 (empat paket selektif)

Hasil audit Ren atas `Pustaka-Klasik-Terbuka-Al-Hikam-Hikmah-36-45.zip`,
`-46-55.zip`, `-56-65.zip`, dan `-66-75.zip`, dibandingkan basis commit
`e28d7b4` di staging `katalog-populer-staging` (Frankenstein Surat 1–4 dan
Bab 1–4, Al-Hikam Hikmah 1–35, katalog populer 5+5 dan daftar 15/halaman,
footer Syamil Pustaka + penghitung, admin `base_url` Worker aktif).
Hanya unit baru yang diimpor secara selektif; katalog/metadata utuh dan unit
lama paket tidak diimpor. Metadata buku hanya ditambah entri unit baru dan
status Hikmah 1–75 diterapkan ke basis. Staging hasil audit:
`workspace/projects/hikam3675-staging`. Belum diunggah; koordinator yang
menggabungkan dan mengunggah.

## Temuan terbesar: paket 36–45 bergeser +3, Hikmah 43–45 hilang

Paket 36–45 **mengulang Hikmah 33–35 sebagai 36–38**, sehingga unit
berikutnya bergeser +3, lalu paket 46–55 kembali sinkron mulai Hikmah 46.
Akibatnya Hikmah 43–45 yang sebenarnya tidak ada dalam keempat paket.
Pencocokan dilakukan ke urutan matn acuan OpenITI edisi Dar al-Iman
Damaskus cetakan pertama 1406 H/1986 M editor Muhammad Abd ar-Rahim
(sesudah penanda `PageV01P282`, Hikmah 53–75 sesudah `PageV01P283`) dan
daftar hikmah syarah asy-Syarnubi sebagai pembanding urutan/lafal.

| File paket asal | Isi sebenarnya | Unit terkoreksi |
|---|---|---|
| hik-36, hik-37, hik-38 | duplikat Hikmah 33, 34, 35 | dibuang (sudah ada di basis) |
| hik-39 | Hikmah 36 (شعاع البصيرة…) | hik-36 |
| hik-40 | Hikmah 37 (كان الله ولا شيء معه…) | hik-37 |
| hik-41 | Hikmah 38 (لا تتعد نية همتك…) | hik-38 |
| hik-42 | Hikmah 39 (لا ترفعن إلى غيره حاجة…) | hik-39 |
| hik-43 | Hikmah 40 (إن لم تحسن ظنك به…) | hik-40 |
| hik-44 | Hikmah 41 (العجب كل العجب…) | hik-41 |
| hik-45 | Hikmah 42 (لا ترحل من كون إلى كون…) | hik-42 |
| — (tidak ada) | Hikmah 43 (لا تصحب من لا ينهضك حاله…) | hik-43 (baru) |
| — (tidak ada) | Hikmah 44 (ربما كنت مسيئا…) | hik-44 (baru) |
| — (tidak ada) | Hikmah 45 (ما قل عمل برز من قلب زاهد…) | hik-45 (baru) |
| hik-46 … hik-75 | Hikmah 46 … 75 | tetap (nomor sudah benar) |

Unit yang dipetakan ulang (36–42) dinomori ulang menyeluruh
(id/slug/page_slug/fasal_number/unit_number/title/meta_description/
done_key dan penyebutan nomor dalam `source_audit`), dan pergeseran paket
asal dicatat terbuka pada `source_audit.text_basis` tiap unit itu.
Unit baru Hikmah 43–45 ditulis dalam audit ini mengikuti pola basis persis:
intro, Arab berharakat editorial, transliterasi berglos, terjemahan lengkap,
syarah (makna global + 6 frasa persis matn + 7 faedah + 4 penerapan pemuda +
5 koreksi salah paham + 3 rujukan), 5 pelajaran pemuda, 3 pertanyaan
refleksi, takhrij jujur, audit sumber, label dan lisensi persis.

Sesudah koreksi tidak ada celah, duplikat, atau pengulangan pada
Hikmah 36–75, dan urutannya menyambung Hikmah 35 basis serta berhenti
sebelum Hikmah 76 (الحزن على فقدان الطاعة…).

## Koreksi catatan varian dan kawasan transkripsi rusak

Kawasan transkripsi OpenITI yang rusak dilengkapi dari pembanding dan
dinyatakan per unit pada `source_audit.text_basis`; tidak ada perbaikan
diam-diam dan klausa tambahan syarah lain tidak digabungkan diam-diam
(keputusan Hikmah 16). Koreksi audit atas catatan paket:

1. **Hikmah 39** (asal 42): paket menyatakan tidak ada varian berarti;
   sebenarnya OpenITI menulis «أن يرجع حاجة عن نفسه» (يرجع tampak salah
   salin). Matn membaca يرفع dari asy-Syarnubi dan kerusakan itu kini
   dicatat terbuka.
2. **Hikmah 40** (asal 43): varian asy-Syarnubi diluruskan menjadi
   لأجل وصفه / لأجل معاملته معك; matn utama mengikuti OpenITI
   لأجل حسن وصفه / لوجود معاملته معك.
3. **Hikmah 44** (baru): OpenITI rusak «ضجتك إلى من هو أسوأ حالا منك»;
   matn membaca صحبتك من هو… dari asy-Syarnubi, dinyatakan terbuka.
4. **Hikmah 45** (baru): OpenITI rusak «برز مت قلب راغب»; matn membaca
   من قلب dari pembanding, dinyatakan terbuka.
5. **Hikmah 73**: paket membalik atribusi varian pembuka; sebenarnya
   OpenITI dan asy-Syarnubi membaca إذا أردت, matn utama membaca إن أردت
   mengikuti bacaan lazim Ibnu Ajibah. Catatan diluruskan.

Catatan varian paket yang terverifikasi benar dan dipertahankan antara
lain: Hikmah 38 (لا تتعدنية menyatu di OpenITI), 41 (ما لا له معه dan
kutipan ayat terpotong الآية di OpenITI, dilengkapi pembanding), 42
(asy-Syarnubi berhenti pada وأن إلى ربك المنتهى, matn mengikuti OpenITI
yang memuat kutipan hadis hijrah dan penutup perenungan, dicatat terbuka),
47 (عما سوى الذكر, بعزيزه, dan pengulangan frasa di OpenITI), 50
(واجهت vs واجهك), 53 (وليحـرر tanpa dhamir), 58 (فل بفضل tanpa الله),
61 (ما قادرك), 62 (فيه vs له), 65 (لا يعملون), 66 (مقام العبد vs مقام
البعد), 67 (سما vs سيما), 68–70 (OpenITI melompat dari akhir Hikmah 68 ke
ekor Hikmah 70 sehingga Hikmah 69 tidak ada di transkripsi itu dan awal
Hikmah 70 dilengkapi pembanding, dinyatakan jujur per unit), 74 (نعمة
tunggal vs نعمه), dan 75 (تطلب vs تطلبه).

## Takhrij dan audit kutipan

- Kutipan ayat langsung dicatat apa adanya: Hikmah 41 (QS al-Hajj 22:46),
  42 (QS an-Najm 53:42), 47 (penutup وما ذلك على الله بعزيز, QS Ibrahim
  14:20 dan Fathir 35:17), 58 (QS Yunus 10:58), 65 (QS al-A'raf 7:182 dan
  al-Qalam 68:44), 68 (QS al-Isra 17:20, dengan catatan konteks ayat).
- Hikmah 42 juga mengutip hadis niat bagian hijrah dengan atribusi
  eksplisit; sahih muttafaq 'alaih, pembuka innama al-a'mal tidak dikutip.
- Hikmah 37 (كان الله ولا شيء معه…) dicatat jujur: pokok makna sahih dari
  hadis Imran bin Hushain riwayat al-Bukhari, redaksi persis hikmah adalah
  ungkapan literatur akidah/tasawuf dan tidak diklaim lafaz hadis sahih
  kata demi kata.
- Gema ayat/hadis pada unit lain (mis. Hikmah 36, 38, 39, 40, 43, 44, 45,
  49, 64, 74) dicatat hanya sebagai gema makna, bukan kutipan dan bukan
  klaim sumber lafaz. Unit tanpa kutipan langsung menyatakannya eksplisit.

## Standar unit

Seluruh 40 unit: Arab berharakat editorial (Scheherazade New dari
generator), transliterasi, terjemahan lengkap, syarah 662–771 kata per unit
(minimum validator 650), 6 frasa syarah persis terdapat dalam matn,
7 faedah, rujukan syarah 3 per unit, pagar substansi (tasawuf bukan fatwa;
tawakal/zuhud/uzlah tidak meninggalkan usaha, pengobatan, dan tanggung
jawab; relasi guru–murid tanpa kekerasan, pelecehan, atau ketaatan dalam
maksiat; kesehatan jiwa berat dirujuk kepada ahli; hak keluarga dijaga),
label persis "Draf AI disunting Ren, belum ditinjau ahli independen." dan
lisensi persis "Lisensi terjemahan dan syarah menunggu keputusan proyek."
Kartu katalog tetap kategori, judul Indonesia, subjudul pengarang — judul
asli, tombol hanya "Baca"; status Hikmah 1–75 hanya di data/daftar isi.

## Belum terverifikasi

Halaman cetak persis edisi Dar al-Iman untuk Hikmah 36–75; pembanding cetak
independen visual kata demi kata; harakat editorial belum ditinjau ahli
independen; sebagian rujukan syarah klasik dari daftar isi/teks pembanding
terindeks (halaman Iqazh al-Himam yang disebut paket 46–75 tidak dibuka
ulang halaman demi halaman dalam audit ini); edisi matn mandiri Al-Hikam di
Maktabah Syamilah tidak ditemukan pada pencarian proyek 24 Desember 2026
sehingga `shamela_urls` dikosongkan jujur.
