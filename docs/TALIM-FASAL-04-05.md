# Ta‘lim al-Muta‘allim — Fasal 4–5

Paket kumulatif kitab *Ta‘lim al-Muta‘allim Thariq at-Ta‘allum* karya
Burhanuddin az-Zarnuji (tahun wafat diperselisihkan). Status setelah paket ini:
**Muqaddimah dan Fasal 1–5 dapat dibaca**. Fasal 6–13 dalam penyiapan, dikerjakan 2–3 fasal per paket berikutnya.

Pemecahan fasal menjadi unit bacaan adalah keputusan editorial proyek;
az-Zarnuji membagi kitabnya menjadi muqaddimah dan 13 fasal. Setiap unit
memuat teks Arab lengkap berharakat (Scheherazade New lokal), transliterasi
frasa penting, terjemahan Indonesia lengkap tulisan baru, panel Syarah (makna
global, syarah per frasa dengan frasa Arab persis dari matn, faedah, penerapan
untuk pelajar muda, kesalahpahaman yang diluruskan, rujukan), pelajaran untuk
pelajar muda, tiga pertanyaan refleksi, dan audit kutipan. Label kualitas:
draf AI yang disunting Muse, belum ditinjau ahli independen. Lisensi
terjemahan dan syarah menunggu keputusan proyek.

## Unit baru pada paket ini

| ID | Judul editorial | Syarah |
| --- | --- | --- |
| TAL-04.01 | Tidak Sampai Kecuali dengan Memuliakan | 821 kata |
| TAL-04.02 | Ridha Guru, Batas Ketaatan, dan Kisah Para Imam | 787 kata |
| TAL-04.03 | Mengagungkan Kitab: Suci, Rapi, dan Tidak Diremehkan | 737 kata |
| TAL-04.04 | Tulisan yang Jelas dan Kertas yang Layak | 707 kata |
| TAL-04.05 | Memuliakan Teman Belajar dan Menyerahkan Pilihan kepada Guru | 750 kata |
| TAL-04.06 | Menjauhi Akhlak Tercela, Terutama Kesombongan | 731 kata |
| TAL-05.01 | Kesungguhan yang Dibuka dengan Dua Ayat | 737 kata |
| TAL-05.02 | Malam untuk Belajar, Kelembutan untuk Diri | 760 kata |
| TAL-05.03 | Cita-Cita Tinggi, Kisah Dzulqarnain, dan Melawan Kemalasan | 721 kata |
| TAL-05.04 | Kemalasan Lahir dari Kurang Merenungkan Keutamaan Ilmu | 758 kata |
| TAL-05.05 | Syair Panjang tentang Kemuliaan Ilmu dan Fikih | 764 kata |
| TAL-05.06 | Balgham, Makanan, dan Jalan Mengurangi Kemalasan | 781 kata |

## Catatan sumber, perbedaan redaksi, dan takhrij kelompok ini

# Catatan Fasal 4–5 Ta‘lim al-Muta‘allim

Judul fasal pada edisi acuan (Qabbani) dan Sudaniyah sama dengan daftar isi muqaddimah:
Fasal 4 *fi ta‘zhīm al-‘ilm wa ahlihi*, Fasal 5 *fi al-jidd wa al-muwāzhabah wa al-himmah*.
Tidak ditemukan pemendekan judul pada kedua saksi yang diperiksa.

## Unit dan kata syarah

| ID | Judul editorial | Syarah |
| --- | --- | --- |
| TAL-04.01 | Tidak Sampai Kecuali dengan Memuliakan | 821 kata |
| TAL-04.02 | Ridha Guru, Batas Ketaatan, dan Kisah Para Imam | 787 kata |
| TAL-04.03 | Mengagungkan Kitab: Suci, Rapi, dan Tidak Diremehkan | 737 kata |
| TAL-04.04 | Tulisan yang Jelas dan Kertas yang Layak | 707 kata |
| TAL-04.05 | Memuliakan Teman Belajar dan Menyerahkan Pilihan kepada Guru | 750 kata |
| TAL-04.06 | Menjauhi Akhlak Tercela, Terutama Kesombongan | 731 kata |
| TAL-05.01 | Kesungguhan yang Dibuka dengan Dua Ayat | 737 kata |
| TAL-05.02 | Malam untuk Belajar, Kelembutan untuk Diri | 760 kata |
| TAL-05.03 | Cita-Cita Tinggi, Kisah Dzulqarnain, dan Melawan Kemalasan | 721 kata |
| TAL-05.04 | Kemalasan Lahir dari Kurang Merenungkan Keutamaan Ilmu | 758 kata |
| TAL-05.05 | Syair Panjang tentang Kemuliaan Ilmu dan Fikih | 764 kata |
| TAL-05.06 | Balgham, Makanan, dan Jalan Mengurangi Kemalasan | 781 kata |

Berkas: `repo/content/khazanah-islam/matn/talim-al-mutaallim/tal-04-01.json` …
`tal-05-06.json` (12 unit). Verifikasi python mandiri lulus: JSON valid, frasa
syarah persis ada di `arabic_vocalized`, syarah ≥650 kata, reflection=3,
lessons 3–5, benefits 5–8, phrases 3–6, references ≥2, tanpa placeholder.
Tidak menjalankan build; katalog/metadata/generator/validator/README tidak diubah.

## Sumber yang benar-benar dibuka

- Transkripsi edisi Qabbani di Arsyif al-Islam: islamarchive.cc/ketab_content/93084
  (halaman 1), /p-23, /p-24, /p-25, /p-26, /p-27 (awal–tengah Fasal 4).
  Halaman /p-28 mengembalikan 403 dan tidak diulang; halaman /p-36 dibuka untuk bagian kemalasan dan perenungan Fasal 5.
- Transkripsi lengkap edisi yang sama di mawsua.com/book/35045 (dibaca baris
  Fasal 4 mulai “fi ta‘zhīm al-‘ilm wa ahlihi” sampai akhir Fasal 5 sebelum
  Fasal 6); dipakai untuk bagian yang tidak terjangkau di islamarchive dan
  dicatat apa adanya di `source_audit`, bukan diklaim sebagai islamarchive.
- OCR cetakan Sudaniyah: `sumber/sudaniyah.txt` baris ±3170–3750 (Fasal 4–5),
  hanya pembanding karena OCR buruk.
- Takhrij/pembanding yang dibuka lewat pencarian: dorar.net (la tha‘ah,
  malaikat-anjing, al-malaq), Sunnah.com/ibnmajah:3966, islamqa.info/ar/answers/275080
  (ucapan satu huruf), shamela.ws/book/1000/1695 (syair asy-Syafi‘i dalam
  Wafayat al-A‘yan), shamela.ws/book/127677/1020 dan /8549/54, shamela.ws/book/30086/1390
  (nafsuka mathiyyatuka), dorar.net/aadab/151 (kutipan Fasal 4).
- Edisi Dar Ibn Katsir tidak dibuka dan tidak diklaim. Syamilah hanya
  bibliografis (2118/506, 819/662, 1242/975) sesuai pola.

## Perbedaan redaksi yang dicatat (tidak digabung diam-diam)

- *Wa yu‘ṭīhim syai’an* (Sudaniyah, bacaan utama) vs *wa yuṭī‘uhum* (transkripsi Qabbani).
- *Istikhfāfihā* (bacaan utama) vs dugaan editor *istiḥlālihā*; tidak ada di manuskrip kedua.
- Ucapan ‘Ali: sebagian pengutipan menambah *wa in syā’a a‘taqa*.
- *Li dunyā* (Qabbani) vs *li dunyā ghayrih* (Sudaniyah, lebih dekat riwayat Ibnu Majah).
- *Wajadtu bi hādzā al-manṣib* (Qabbani) vs *niltu hādzā al-manṣib* (Sudaniyah);
  *tsalātsīn sanah* dalam kurung Qabbani, ada di Sudaniyah.
- *Khidmat al-wālidah* (Sudaniyah, utama) vs *al-wilādah* (Qabbani);
  *Bakr bin Muhammad* vs *Abu Bakr* pada manuskrip/cetakan lain.
- Bait guru-dokter: dalam kurung (tambahan cetakan) pada Qabbani, bagian teks Sudaniyah.
- *Hārūn ar-Rasyīd* (Sudaniyah, utama) vs *Hārūn Rāsyīd* (Qabbani).
- *Kātiban yuqarmiṭh* (Sudaniyah, utama) vs *kitāban* (Qabbani).
- Nama Majduddin: ash-Sharkhaki/as-Sarakhsi/as-Sarjaki/ash-Sharhaki;
  varian *mā farraṭhnā* dan tambahan *illā nadimnā*.
- *Fī al-kitābah syai’ min al-ḥumrah* (Qabbani) vs *fī al-kitāb* (Sudaniyah).
- *Fa laysa bi ahl al-‘ilm* (Qabbani) vs *bi ahl li al-‘ilm* (Sudaniyah).
- *Li-mā ra’ā* (Sudaniyah, utama) vs *li-mā ruwiya* (Qabbani) pada kisah al-Bukhari.
- *Li al-fatā* dalam kurung Qabbani pada syair banjir (ajuz Abu Tammam).
- Urutan dua ayat awal Fasal 5 terbalik pada cetakan lain (catatan Qabbani).
- Bait *bi jiddin lā bi jaddin* tidak terbaca di OCR Sudaniyah; dalam cetakan
  berada di akhir fasal sebelumnya (catatan Qabbani).
- *Jadda wajada* (Qabbani) vs *wajada* sekali (Sudaniyah);
  *al-muta‘allim* (Qabbani) vs *at-ta‘allum* (Sudaniyah) pada jidd tsalatsah.
- Syair asy-Syafi‘i: urutan bait dan varian *bi ‘aisy/bi rizqin ḍhayyiq*,
  *wa ḥukmih/wa kaunih* berbeda dari Diwan/Wafayat.
- *Wa lam ara* (Sudaniyah/Diwan, utama) vs *wa lam arā* (transkripsi Qabbani).
- Syair malam: varian *yaghūṣh al-baḥra fī ṭhalab al-la’ālī* dsb. di Sudaniyah.
- *Saharan* (utama) vs *tsamaran* cetakan lain pada syair az-Zarnuji.
- Kalimat pagar *wa lā yujhid nafsahu… ar-rifq aṣl ‘azhīm* ada di Sudaniyah,
  tidak ada di transkripsi Qabbani; dipertahankan dengan catatan eksplisit
  di audit TAL-05.02 karena menjadi pagar makna unit.
- *Mulk ad-dunyā wa al-ākhirah* (Qabbani) vs *mulk ad-dīn wa al-ākhirah* (Sudaniyah).
- *Yu‘ṭhā* dalam kurung Qabbani; bait *iyyāka ‘an kasal* tambahan cetakan.
- *Bi baqā’ al-ma‘lūmāt* dan *wa qāla ghayruh* dalam kurung Qabbani, ada di Sudaniyah.
- Syair ‘Ali: varian *qismat ar-Raḥmān*, *li ats-Tsaqafī māl*, *bāqin lā yazāl*.
- *Fa ghammiḍh* (utama) vs *fa qul* naskah asal pada syair panjang.
- *Min katsrat ar-rummān* (Qabbani) vs *min katsīr ar-rummān* (Sudaniyah).

## Takhrij penting/diperselisihkan

- Ucapan ‘Ali “ana ‘abd man ‘allamanī ḥarfan”: sanad belum terverifikasi;
  bentuk populernya bukan hadis (al-Amir al-Maliki); hadis semakna ath-Thabarani
  dari Abu Umamah tidak sahih, Ibn Taimiyah menilainya maudhu‘ (via asy-Syaukani 879).
- *Lā ṭhā‘ata li al-makhlūq fī ma‘ṣiyat al-Khāliq*: sahih makna, Bukhari 7257,
  Muslim 1840 dari ‘Ali; lafaz Ahmad 1095.
- *Inna syarr an-nās man yadzhab dīnuh li dunyā*: parafrase; terdekat Ibnu Majah
  3966 dari Abu Umamah, diperselisihkan (az-Zawa’id hasan, Darussalam dhaif).
- Hadis malaikat-anjing-gambar: sahih muttafaq ‘alaih, Bukhari 3225, Muslim 2106
  dari Abu Thalhah; “anjing maknawi” adalah kiasan az-Zarnuji.
- *At-tamalluq*: hadis pendukung *laysa min akhlāq al-mu’min al-malaq* sangat
  lemah/maudhu‘ (Ibnu ‘Adi, Ibnu al-Jauzi al-Maudhu‘at 1/219; perawi dituduh dusta).
- Kisah al-Bukhari diarahkan Muhammad bin al-Hasan: anakronistis mustahil
  (wafat 189 H vs lahir 194 H); teladan yang dinukil, bukan fakta.
- Kisah az-Zaranjari tidak mengunjungi al-Halwani diragukan editor Qabbani
  berdasar al-Jawahir al-Mudhiyyah 1/172; kisah imam Bukhara, al-Arsabandi 30 tahun (anakronistis: ad-Dabusi wafat 432 H, al-Arsabandi wafat 512 H menurut koreksi al-Kafawi, Syamilah 30081/924; guru yang mungkin benar ‘Ala’uddin al-Marwazi), Harun–al-Ashma‘i, al-Halwani kertas, as-Sarakhsi 17 wudu,
  Dzulqarnain: dinukil az-Zarnuji, belum terverifikasi independen.
- Ayat Fasal 5: Maryam 12 dan al-‘Ankabut 69, disebut az-Zarnuji sebagai isyarat.
- Syair asy-Syafi‘i *al-jidd yudnī*: dinisbatkan dalam Wafayat al-A‘yan dari
  tulisan as-Silafi; urutan/varian berbeda. Al-Mutanabbi dua tempat masyhur.
  Syair ‘Ali *raḍhīnā qismat al-Jabbār*: Diwan yang dinisbatkan, varian ada.
  *Ya thalib al-‘ilm*: dinisbatkan Ibn ‘Abd al-Barr kepada Ibn al-Mubarak.
  Penyair lain umumnya tidak diketahui dan ditulis demikian.
- Hadis *ad-dīn matīn fa awghil fīhi bi rifq*: diperselisihkan, jalur terkuat
  mursal Muhammad bin al-Munkadir (az-Zuhd Ibn al-Mubarak 1178), al-Bukhari
  merajihkan irsal; tidak disebut sahih marfu‘.
- *Nafsuka maṭhiyyatuka fa urfuq bihā*: belum ditemukan lafaz hadisnya;
  beredar di fikih Hanafi, atsar serupa Abu ad-Darda’.
- Hadis *yuḥibb ma‘ālī al-umūr*: lafaz terkuat *ma‘ālī al-akhlāq* dari Sahl
  bin Sa‘ad (Thabarani 5928, Hakim 151–152 sahih isnad, Albani Shahih al-Jami‘
  1801; no. 1800 riwayat Sa‘d bin Abi Waqqash); lafaz al-umūr mempunyai jalur Jabir (al-Awsath 6906, isnad dinilai al-Albani tidak mengapa sebagai penguat) selain jalur al-Husain yang dhaif.
- *Tsalātsah yubghidhuhumullāh… al-akūl*: belum ditemukan lafaz hadisnya;
  mirip ucapan Luqman Majma‘ al-Amtsal 2/460. *Al-bithnah tudzhib al-fithnah*
  peribahasa (Majma‘ 1/106 varian ta’fin).

## Kehati-hatian yang diterapkan

Hormat guru dibedakan tegas dari kultus individu, ketaatan tanpa batas,
kekerasan/pelecehan (pagar *fī ghayri ma‘ṣiyah* dan kaidah sahihnya);
kritik beradab tetap dibuka. Kesungguhan dibedakan dari memforsir diri:
kurang tidur berbahaya, muntah disengaja, kelaparan, dan mengurangi minum
secara berbahaya ditolak eksplisit; teori balgham dibaca sebagai kedokteran
klasik. Tidak ada fatwa pribadi (termasuk menyentuh mushaf dan status
kekufuran karena meremehkan).

## Belum terverifikasi

- Teks Dar Ibn Katsir belum dibuka; identifikasi transkripsi Qabbani belum
  diverifikasi visual terhadap PDF cetakan; halaman islamarchive /p-28 dst.
  tidak terjangkau (403) sehingga bagian itu bertumpu pada transkripsi
  mawsua.com edisi yang sama + Sudaniyah.
- Harakat kata demi kata, nama Sadiduddin asy-Syirazi, Majduddin ash-Sharkhaki,
  dan penyair kebanyakan syair belum terverifikasi; perlu tinjauan ahli.
- Seluruh terjemahan dan syarah draf AI yang disunting Muse, belum ditinjau
  ahli independen (label kualitas mengikuti contoh).

## Edisi acuan (sama seperti paket Muqaddimah–Fasal 1)

Acuan utama tahqiq Marwan Qabbani (al-Maktab al-Islami, Beirut, cetakan
pertama 1401 H/1981 M; teks diperiksa melalui transkripsi Arsyif al-Islam),
pembanding cetakan ad-Dar as-Sudaniyah lil-Kutub, Khartoum (archive.org).
Edisi Dar Ibn Katsir (al-Khaimi dan Hamdan) belum dibuka teksnya dan tidak
diklaim. Di Maktabah Syamilah tidak ada edisi teks mandiri *Ta‘lim*; yang
dibuka hanya rujukan bibliografis (*Kasyf azh-Zhunun* shamela.ws/book/2118/506,
*al-Budur al-Mudhiyyah* shamela.ws/book/819/662, *Mu‘jam al-Mathbu‘at*
shamela.ws/book/1242/975). Matn klasik dibedakan dari tahqiq, catatan kaki,
takhrij, dan syarah modern; bagian modern itu tidak disalin.

## Validasi paket ini

```bash
node tools/build.mjs         # lulus
node tools/validate.mjs      # lulus
node tools/build.mjs --check # lulus; build kedua idempoten
```

Katalog hanya entri Ta‘lim yang berubah statusnya menjadi “Muqaddimah dan Fasal 1–5 dapat dibaca”;
*Pembelaan Sokrates* selesai Bab 1–10, *Kriton* selesai Bab 1–5, *Phaidon*
Bab 1–2, dan *Al-Arba‘in* selesai Hadis 1–42 dipertahankan.
Unit terakhir menampilkan “Fasal berikutnya — Dalam penyiapan” tanpa tautan kosong.
Halaman belum hidup sebelum paket ini diunggah dan GitHub Pages terbit,
lalu diperiksa.
