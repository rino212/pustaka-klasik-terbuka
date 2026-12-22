# Ta‘lim al-Muta‘allim — Fasal 2–3

Paket kumulatif kitab *Ta‘lim al-Muta‘allim Thariq at-Ta‘allum* karya
Burhanuddin az-Zarnuji (tahun wafat diperselisihkan). Status setelah paket ini:
**Muqaddimah dan Fasal 1–3 dapat dibaca**. Fasal 4–13 dalam penyiapan, dikerjakan 2–3 fasal per paket berikutnya.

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
| TAL-02.01 | Niat Adalah Fondasi, Bukan Formalitas | 814 kata |
| TAL-02.02 | Syukur, Bukan Popularitas | 774 kata |
| TAL-02.03 | Jangan Tukar Jerih Payah dengan Dunia yang Fana | 700 kata |
| TAL-02.04 | Tawadhu di Antara Sombong dan Hina | 757 kata |
| TAL-02.05 | Bekal Pulang: Wasiat Abu Hanifah | 756 kata |
| TAL-03.01 | Memilih Ilmu: yang Terbaik, yang Dibutuhkan, yang Asli | 789 kata |
| TAL-03.02 | Memilih Guru dan Bermusyawarah Sebelum Melangkah | 787 kata |
| TAL-03.03 | Dua Bulan Menimbang, Seumur Belajar Menetap | 693 kata |
| TAL-03.04 | Teguh pada Guru, Kitab, Bidang, dan Negeri | 758 kata |
| TAL-03.05 | Memilih Teman Belajar: yang Rajin, yang Wara‘, yang Memahami | 730 kata |

## Catatan sumber, perbedaan redaksi, dan takhrij kelompok ini

# Catatan Fasal 2–3 Ta‘lim al-Muta‘allim

Ditulis 22 Desember 2026. Hanya berkas unit kelompok ini + catatan ini yang
ditulis; katalog/metadata/generator/validator/README tidak diubah, build tidak
dijalankan, tidak ada unggahan. Integrasi oleh koordinator.

Judul fasal pada edisi acuan: Fasal 2 «فصل في النية في حال التعلم» (transkripsi
Qabbani hlm. 15); Fasal 3 pada kepala fasal «فصل في اختيار العلم والأستاذ
والشريك والثبات» (hlm. 18), sedangkan daftar fasal di muqaddimah (hlm. 10)
terbaca «والأساتذ» (al-asātidz). Bacaan utama mengikuti kepala fasal
(al-ustādz), sama dengan cetakan Sudaniyah.

## Unit yang ditulis

Berkas di `repo/content/khazanah-islam/matn/talim-al-mutaallim/`.
Kata syarah dihitung menurut rumus validator (global_meaning +
phrase_sections[].explanation + benefits + youth_application + misconceptions,
dipisah spasi).

| ID | Judul editorial | Kata syarah |
| --- | --- | --- |
| TAL-02.01 | Niat Adalah Fondasi, Bukan Formalitas | 814 |
| TAL-02.02 | Syukur, Bukan Popularitas | 774 |
| TAL-02.03 | Jangan Tukar Jerih Payah dengan Dunia yang Fana | 700 |
| TAL-02.04 | Tawadhu di Antara Sombong dan Hina | 757 |
| TAL-02.05 | Bekal Pulang: Wasiat Abu Hanifah | 756 |
| TAL-03.01 | Memilih Ilmu: yang Terbaik, yang Dibutuhkan, yang Asli | 789 |
| TAL-03.02 | Memilih Guru dan Bermusyawarah Sebelum Melangkah | 787 |
| TAL-03.03 | Dua Bulan Menimbang, Seumur Belajar Menetap | 693 |
| TAL-03.04 | Teguh pada Guru, Kitab, Bidang, dan Negeri | 758 |
| TAL-03.05 | Memilih Teman Belajar: yang Rajin, yang Wara‘, yang Memahami | 730 |

Pemecahan: Fasal 2 menjadi 5 unit (niat fondasi+syair fasād; syukur/bukan
popularitas+pengecualian kedudukan; jerih payah vs dunia; tawadhu+sorban;
wasiat Abu Hanifah). Fasal 3 menjadi 5 unit (memilih ilmu; memilih
guru+musyawarah; dua bulan menimbang+sabar/tsabat; teguh empat hal+enam
syarat; memilih teman).

Verifikasi mandiri dengan python: 10 JSON valid; urutan kunci sama dengan
contoh tal-01-01; semua arabic_phrase persis terdapat dalam arabic_vocalized;
syarah 693–814 kata (≥650); phrase_sections 4–5; benefits 6–7;
lessons_for_youth 4; reflection_questions tepat 3; references 2–3 per unit.

## Sumber yang benar-benar dibuka

Teks matn:

- Transkripsi Arsyif al-Islam edisi Qabbani:
  islamarchive.cc/ketab_content/93084/p-15, p-16, p-17, p-18, p-19, p-21,
  p-22, p-23 (dan p-10 daftar fasal, p-14 akhir Fasal 1 sebagai penanda).
  **p-20 gagal dibuka (403) dan tidak diulang** sesuai aturan; segmen
  musyawarah di dalamnya (kisah hakim Samarkand lanjutan, perintah musyawarah,
  ucapan Ali, tiga golongan manusia) ditetapkan dari cetakan Sudaniyah +
  transkripsi pembanding di bawah, dan hal ini dicatat di source_audit
  TAL-03.02.
- Cetakan ad-Dar as-Sudaniyah: OCR lokal
  `~/workspace/pustaka-klasik-terbuka-talim/sumber/sudaniyah.txt`
  (baris ±2925–3300), hanya pembanding, OCR buruk.
- Transkripsi pembanding yang mencerminkan edisi Qabbani (termasuk segmen
  p-20): https://www.fatihsyuhud.org/2013/04/niat-taallum-taklim-zarnuji.html
- Edisi Dar Ibn Katsir **belum dibuka** — tidak diklaim.
- Syamilah: tidak ada edisi teks mandiri Ta‘lim; yang dipakai hanya rujukan
  bibliografis contoh (2118/506, 819/662, 1242/975) di source_audit.

Takhrij (URL yang benar-benar dibuka/diperiksa lewat hasil pencarian):

- Hadis niat: sunnah.com/forty:1 (Bukhari 1, Muslim 1907, dari Umar).
- «Kam min ‘amal…»: pencarian lafaz persis hanya menemukan pengutipan dari
  Ta‘lim sendiri; catatan kaki Qabbani: tidak ditemukan lafaznya, makna sahih.
- Syair fasād kabīr: shamela.ws/book/9823/565 (as-Safiri 2/144, anonim);
  masuk Diwan asy-Syafi‘i sebagian edisi, tanpa kepastian.
- Ucapan Muhammad bin al-Hasan: shamela.ws/book/30081/1044 (al-Kafawi).
- Syair Abu Hanifah man thalaba al-‘ilma lil-ma‘ad: shamela.ws/book/1130/403
  (al-Jawahir 2/146, ath-Thabaqat 3/181), shamela.ws/book/819/6244 (varian
  al-Khathib).
- Hadis ittaqu ad-dunya… ashar min Harut wa Marut: shamela.ws/book/38171/1833
  (al-‘Iraqi; adz-Dzahabi: munkar la ashla lahu; al-Albani, Silsilah dha‘ifah
  no. 34), shamela.ws/book/720/72 (Nawadir al-Ushul, dari Abdullah bin Busr).
- Syair dunia aqall min al-qalil: tidak ditemukan sumber independen pasti.
- Syair tawadhu Rukn al-Din: tidak ditemukan sumber independen; identitas
  penyair dari catatan editor Qabbani (Muhammad bin Abi Bakr al-Farghani,
  w. 594 H).
- ‘Azhzhimu ‘ama’imakum: shamela.ws/book/6878/115, shamela.ws/book/17878/1149.
- Wasiat Abu Hanifah kepada as-Samti: teks wasiat yang beredar
  (mukhtar.ca); penisbatan tradisi Hanafi, sanad tidak diverifikasi.
- ‘Alaikum bil-‘atiq: shamela.ws/book/7310/109 (atsar Ibnu Mas‘ud, Darimi
  1/54). Terangkatnya ilmu: sunnah.com/bukhari:100, sunnah.com/muslim:2673a.
- Kisah Hammad/Abu Hanifah: Siyar A‘lam an-Nubala’ (biografi Hammad bin Abi
  Sulaiman); redaksi ucapan nukilan az-Zarnuji.
- Ma halaka imru’ ‘an masyurah: an-Nuwairi, Nihayat al-Arab 6/69 mengutip
  anonim; penisbatan kepada Ali belum terverifikasi sanadnya.
- Syawir fi amrika: al-Khishal ash-Shaduq 1/8 (wasiat Ja‘far kepada Sufyan).
- Syair likullin ila sya’wi al-‘ula: shamela.ws/book/9472/1246 (Ihya’ 4/87,
  anonim). Asy-syaja‘ah shabru sa‘ah: anonim, sumber independen tidak
  ditemukan.
- Syair al-hawa/al-hawan: al-Qurthubi pada QS al-Jatsiyah 23 (anonim),
  shamela.ws/book/26102/88 (al-Muwasysya).
- Khaza’in al-minan: anonim, sumber independen tidak ditemukan.
- Syair enam syarat: Diwan asy-Syafi‘i hlm. 116 bentuk serupa
  (khzanah.com/books/96524/text/ar/2); matn: «dikatakan karya Ali».
- Syair qarin: Adi bin Zayd al-‘Ibadi (al-Muharrar al-Wajiz 5/163).
- Syair kaslan: islamweb.net/ar/article/232513 (Adab ad-Dunya wa ad-Din,
  dinisbatkan Abu Bakr al-Khawarizmi).
- Hadis fitrah: beta.sunnah.com/muslim:2658d (Bukhari 1358/1385, Muslim 2658,
  Abu Hurairah).
- Syair Persia yar-i bad: tidak ditemukan sumber independen; redaksi rusak.
- Syair in kunta tabghi: altarajim.org/print/m2injs6ahf?seq=1892 (Khizanat
  al-Adab 4/491); nama penyair di halaman sebelumnya, belum teridentifikasi.

## Perbedaan redaksi yang dicatat (tidak digabung diam-diam)

- Judul Fasal 3: al-ustādz (kepala fasal Qabbani + Sudaniyah) vs al-asātidz
  (daftar fasal Qabbani hlm. 10). Bacaan utama al-ustādz.
- Hadis niat/kam min ‘amal: Qabbani memisah «hadis sahih» lalu «[ruwiya] ‘an
  rasulillah: kam min ‘amal…» (ruwiya dalam kurung siku editorial);
  Sudaniyah menggabungkan atribusinya. Bacaan utama mengikuti Qabbani.
- Muhammad bin al-Hasan: ‘an wala’ihim (Qabbani) vs min wala’ihim (sebagian
  kutipan); OCR Sudaniyah kehilangan la-a‘taqtuhum (tampak kerusakan OCR).
  [Wa dzalika li-anna] dalam kurung siku pada Qabbani.
- Syair Abu Hanifah: faya la-khusran thalibihi (matn) vs wa ba’a bil-khusran
  man atahu / wa nala khusran man atahu (riwayat al-Khathib dkk).
- Pengecualian kedudukan: Qabbani lengkap dengan la li-nafsihi wa hawah,
  fa-yajuz; OCR Sudaniyah rusak di bagian ini.
- Hadis ittaqu ad-dunya: dalam Qabbani bertanda kurung, tambahan manuskrip
  asal saja; Sudaniyah memuatnya tanpa tanda. Varian ihdzaru/ittaqu dan
  nafsi/nafsu Muhammadin.
- Syair dunia: margin manuskrip pertama Qabbani memuat dua bait lain
  (innama ad-dunya kazhillin za’il…), dicatat sebagai catatan pinggir.
- Ahli ilmu: li-ahl al-‘ilm an la yudzilla nafsahu (Qabbani) vs li-thalib
  al-‘ilm (Sudaniyah). Bacaan utama Qabbani.
- Rukn al-Din vs Rukn al-Islam (manuskrip asal).
- Wasiat: penerima Yusuf bin Khalid as-Samti (utama) vs Abu Yusuf bin Khalid
  as-Sahmi / Yunus bin Khalid as-Samti (sebagian naskah); radhiya Allahu
  ‘anhu vs ‘alayhi (tampak kekeliruan penyalin); gelar guru Burhanuddin vs
  Burhan al-A’immah.
- Hammad bin Abi Sulaiman (Sudaniyah + literatur biografi) vs terbaca Hammad
  bin Sulaiman pada transkripsi Qabbani. Bacaan utama bin Abi Sulaiman.
  Fanabatt vs fanamaytu.
- Tiga golongan: rajul tamm (Qabbani) vs rajul tanpa tamm (sebagian saksi).
- Yaṣbir (Sudaniyah, bacaan utama) vs terbaca yaṣīr pada transkripsi Qabbani
  (dua tempat di TAL-03.04); al-wari‘ vs terbaca al-wara‘ (الوراع) pada
  transkripsi. Keduanya tampak kekeliruan transkripsi.
- Syair qarin: la tasal wa abshir qarinah (matn) vs la tas’al wa sal ‘an
  qarinihi (redaksi masyhur Adi bin Zayd).
- Syair kaslan: kal-jamri (matn) vs wal-jamru (al-Mawardi).
- Hadis fitrah: ‘ala fitrat al-islam (matn) vs ‘ala al-fitrah (lafaz pokok
  riwayat sahih); illa anna abawaihi vs fa-abawahu.
- Syair Persia: redaksi kedua edisi terbaca rusak (barbad…); bacaan unit
  adalah rekonstruksi hati-hati yar-i bad… dari makna catatan editor,
  ditandai belum terverifikasi huruf demi huruf.

## Ringkasan takhrij penting/diperselisihkan

- Sahih muttafaq ‘alaih: hadis niat (Bukhari 1, Muslim 1907, Umar; matn
  mengutip potongan awal); terangkatnya ilmu (Bukhari 100, Muslim 2673,
  Abdullah bin Amr; matn ringkasan); hadis fitrah (Bukhari 1358/1385, Muslim
  2658, Abu Hurairah; tambahan al-Islam penafsiran).
- Tidak berdasar/munkar: ittaqu ad-dunya… ashar min Harut wa Marut
  (adz-Dzahabi, al-Albani Silsilah dha‘ifah 34; jalur Abu ad-Darda’
  ar-Rahawi majhul; tambahan manuskrip asal). Ditandai jelas di unit,
  makna ditopang QS al-Hadid 20 dll.
- Belum ditemukan lafaznya: kam min ‘amal yutashawwar… (makna sahih,
  ditopang hadis niat). Jangan disebut hadis sahih.
- Atsar, bukan marfu‘ berlafaz matn: ‘alaikum bil-‘atiq (Ibnu Mas‘ud,
  Darimi 1/54).
- Syair diperselisihkan penyairnya: fasād kabīr (anonim di matn; masuk
  Diwan asy-Syafi‘i sebagian edisi), enam syarat (dikatakan Ali; bentuk
  serupa Diwan asy-Syafi‘i), man thalaba al-‘ilma lil-ma‘ad (dinisbatkan
  Abu Hanifah, varian bait kedua).
- Syair teridentifikasi: qarin = Adi bin Zayd al-‘Ibadi; kaslan = Abu Bakr
  al-Khawarizmi (menurut al-Mawardi); tawadhu = Rukn al-Din al-Farghani
  (penisbatan az-Zarnuji kepada gurunya).
- Anonim/tidak diketahui: syair dunia, likullin ila sya’wi al-‘ula,
  al-hawa/al-hawan, khaza’in al-minan, asy-syaja‘ah shabru sa‘ah, syair
  Persia, in kunta tabghi (penyair belum teridentifikasi).
- Kisah belum terverifikasi sanadnya, ditulis «az-Zarnuji menukil…»: hakim
  Samarkand/Bukhara, redaksi ucapan Abu Hanifah tentang Hammad, wasiat
  kepada as-Samti (penisbatan tradisi Hanafi), ma halaka imru’ (dinisbatkan
  Ali), ucapan Muhammad bin al-Hasan dan ‘azhzhimu ‘ama’imakum.
- Ayat allusi: Ali ‘Imran 159 (musyawarah), Fathir 28 (yang takut kepada
  Allah para ulama). Iman muqallid dicatat sebagai pandangan mazhab penulis,
  bukan fatwa pribadi.
- Kehati-hatian diterapkan: niat tidak membuat putus asa (2.1, misconceptions
  + youth_application); memilih guru/teman menekankan adab + keselamatan,
  ketaatan guru tidak membenarkan kekerasan/pelecehan/perintah maksiat,
  hormat bukan kultus (2.4, 2.5, 3.2, 3.3, 3.4).

## Belum terverifikasi / perlu ditinjau ahli

- Halaman 20 transkripsi Qabbani tidak dapat dibuka (403, tidak diulang);
  segmen musyawarah perlu dicek visual ke cetakan Qabbani/Dar Ibn Katsir.
- Redaksi Persia yar-i bad belum terverifikasi huruf demi huruf; rekonstruksi
  di TAL-03.05 wajib dicek ke edisi Dar Ibn Katsir/manuskrip.
- Edisi Dar Ibn Katsir belum dibuka; identifikasi transkripsi Arsyif
  al-Islam sebagai edisi Qabbani belum diverifikasi visual (warisan catatan
  paket Fasal 1).
- Harakat kata demi kata terhadap cetakan berharakat perlu pemeriksaan ahli;
  syair Persia diberi harakat rekonstruksi.
- Penyair beberapa syair, sanad ucapan/kisah di atas, dan nama penyair
  in kunta tabghi belum terverifikasi.
- Seluruh terjemahan dan syarah draf AI yang disunting Muse, belum ditinjau
  ahli independen; lisensi menunggu keputusan proyek.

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

Katalog hanya entri Ta‘lim yang berubah statusnya menjadi “Muqaddimah dan Fasal 1–3 dapat dibaca”;
*Pembelaan Sokrates* selesai Bab 1–10, *Kriton* selesai Bab 1–5, *Phaidon*
Bab 1–2, dan *Al-Arba‘in* selesai Hadis 1–42 dipertahankan.
Unit terakhir menampilkan “Fasal berikutnya — Dalam penyiapan” tanpa tautan kosong.
Halaman belum hidup sebelum paket ini diunggah dan GitHub Pages terbit,
lalu diperiksa.
