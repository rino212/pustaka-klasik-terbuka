# Audit Shaid al-Khatir — Khathirah 290–309

Staging terpisah `wells710-shaid-staging`, disalin dari
`wells36-shaid270289-staging` (Wells Bab 1–6, Shaid Muqaddimah + 1–289).
Wells tidak disentuh. Tidak ada push dan tidak ada verifikasi live pada
tahap ini.

Dua paket pengirim hanya berisi unit baru 290–299 dan 300–309, entri
metadata fasals baru, laporan paket, dan catatan impor; tanpa katalog,
metadata buku utuh, unit lama, atau HTML. Karena itu tidak ada regresi
katalog/metadata lama yang perlu ditolak. Impor selektif: 20 unit baru
`sha-290.json`–`sha-309.json` dan 20 entri metadata fasals digabungkan
ke metadata buku yang sudah ada. Status buku dan status katalog Shaid
diperbarui menjadi “Muqaddimah dan Khathirah 1–309 dapat dibaca”;
katalog hanya statusnya yang diubah. Deskripsi dan rujukan sumber buku
yang masih menyebut 1–249 diluruskan menjadi 1–309 (Syamilah /23–/689).

Label kualitas tiap unit persis “Draf AI disunting Ren, belum ditinjau
ahli independen.” Lisensi persis “Lisensi terjemahan dan syarah menunggu
keputusan proyek.” Penyunting edisi acuan Hasan as-Samahi Suwaidan,
Dar al-Qalam Damaskus, cetakan pertama 1425 H/2004 M, via Maktabah
Syamilah https://shamela.ws/book/12028. Judul khathirah adalah judul
penyunting Dar al-Qalam, bukan judul Ibnu al-Jauzi. Arab berharakat
lengkap (pelengkapan editorial, belum ditinjau ahli independen) tampil
dengan Scheherazade New dari aset proyek; transliterasi ringkas,
terjemahan Indonesia lengkap, dan syarah mendalam ada pada tiap unit.
Catatan kaki edisi tidak disalin sebagai isi; yang dirujuk diverifikasi
arahnya dan yang keliru tidak diikuti.

## Halaman Syamilah yang benar-benar dibuka dan kata syarah

Pada audit ini Syamilah book/12028/644–690 dibuka satu per satu dan
berhasil semua, tanpa 429. /690 dibuka hanya untuk memastikan batas:
khathirah 310 mulai di sana (cetak hlm. 422, paragraf 1376) dan tidak
dikerjakan. Matn Arab 290–309 cocok kata demi kata dengan halaman
tersebut kecuali varian/tashif yang dicatat di bawah dan di
`source_audit` tiap unit.

Kata syarah menurut rumus validator (`global_meaning` + penjelasan
frasa + `benefits` + `youth_application` + `misconceptions`):
rentang 735–831 kata, semua ≥650. Tiap unit 6 frasa (persis substring
matn berharakat), 7 faedah, 4 penerapan muda, 5 kesalahpahaman,
3 rujukan bernama, 5 pelajaran, 3 pertanyaan refleksi.

| Khathirah | Syamilah dibuka | Cetak Dar al-Qalam | Kata syarah |
|---|---|---|---:|
| 290 | /644–645 | 395–396 | 781 |
| 291 | /646–647 | 396–397 | 764 |
| 292 | /648–649 | 397–398 | 752 |
| 293 | /650–651 | 399–400 | 751 |
| 294 | /652–654 | 400–402 | 759 |
| 295 | /655 (/656 batas) | 402 | 756 |
| 296 | /656–658 | 402–404 | 778 |
| 297 | /659–661 | 404–406 | 735 |
| 298 | /662–663 | 406–407 | 745 |
| 299 | /664–665 | 407–408 | 791 |
| 300 | /666 | 408 | 831 |
| 301 | /667–668 | 408–409 | 753 |
| 302 | /669 | 409 | 767 |
| 303 | /670–671 | 409–410 | 774 |
| 304 | /672–673 | 410–411 | 761 |
| 305 | /674–675 | 411–412 | 752 |
| 306 | /676–677 | 412–413 | 767 |
| 307 | /678–679 | 413–414 | 750 |
| 308 | /680–681 | 414–415 | 760 |
| 309 | /682–689 | 415–422 | 790 |

## Koreksi audit Ren atas paket

- **294:** matn paket مِنْ شَرَابِ الرِّضَا dikoreksi menjadi
  مِنْ شُرْبِ الرِّضَا mengikuti Syamilah /653; terjemahan “minuman
  ridha” menjadi “tegukan ridha”. صدى القلوب (dahaga) dan صداها
  (karatnya) dibedakan.
- **297:** Syamilah /661 مِنْ بَعْضِهَا jelas tashif dalam konteks;
  unit membaca مِنْ بُغْضِهَا. Ejaan فجاءتني dibakukan dari فجائتني
  /660. Kedua hal kini dicatat di `source_audit` unit.
- **299:** bacaan أَعْلَمَ أَهْلَ الْأَسْقَامِ dan
  جَعَلُوا اللَّهَ الدُّنْيَا (/664) janggal/tidak pasti maknanya;
  dipertahankan persis edisi, ditandai di syarah dan `source_audit`,
  dan kaidah tidak dibangun di atasnya.
- **303:** terjemahan هٰذَا الْعَالَمِ الْمُظْلِمِ diluruskan dari
  “dunia yang gelap ini” menjadi “orang-orang yang gelap ini”.
- **305:** frasa كُلِّ مَا تَمَّ (/674) tidak pasti berhadapan dengan
  مَا ثَمَّ; bacaan edisi dipertahankan dan terjemahan ditandai
  sebagai tafsir, bukan kepastian.
- **308:** Syamilah /680 التَّطَلُّفِ jelas tashif; unit membaca
  التَّلَطُّفِ, kini dicatat di `source_audit`.
- **309:** terjemahan dan syarah النَّوَامِيس diluruskan dari
  “undang-undang” menjadi “wibawa buatan”, sejalan pemakaian kata itu
  pada khathirah 292.
- Unit lain tanpa perubahan substansi; varian dan takhrij paket
  terverifikasi pada halaman Syamilah yang dibuka.

## Takhrij yang perlu diperhatikan

- **290:** hadis syafaat sahih muttafaq ‘alaih (Bukhari 4476/Muslim 193
  dari Anas; Bukhari 4712/Muslim 194 dari Abu Hurairah); matn ringkasan
  penulis dengan elipsis, dan Isa dalam riwayat tidak menyebutkan dosa.
  Ucapan al-Fudhayl tanpa sanad/tidak terverifikasi independen.
- **291:** hadis ahli Badar sahih (Bukhari 3007, 2915, 3983; Muslim
  2494); catatan kaki edisi menyebut Bukhari 3081 dan penomoran itu
  tidak dipakai. Hadis “putarlah kebenaran bersamanya” at-Tirmidzi 3714
  lemah/sangat lemah (al-Mukhtar bin Nafi‘), dinyatakan lemah. Makna
  hadis ahli Badar diperselisihkan penjelasannya; dicatat hormat.
  جرأ mengikuti edisi (asal حدا tashif menurut catatan kaki).
- **292:** hadis salat sunah di rumah sahih (Bukhari 432; Muslim 777),
  lafaz matn ringkasan penulis. Kisah Abu Bakar/Abu ‘Ubaidah/Abu
  Thalhah/Ibnu Sirin, Ibrahim bin Adham, Malik bin Dinar tanpa sanad.
  Catatan kaki /648 tidak sejajar penomorannya; tidak dijadikan takhrij.
- **293:** al-Baqarah 216 dan Ali ‘Imran 128. Penulis menyebut Ishaq
  yang disembelih; jumhur menyebut Ismail — perbedaan dicatat. Syamilah
  بلوغ عرض، بالداء، وإن يلم ينل diduga tashif; bacaan pembanding
  غرض، بالدعاء، وإن لم ينل dipakai dan dicatat jujur. Syair at-Tihami
  nisbat terverifikasi dari cuplikan Diwan/Damyat al-Qashr/Wafayat
  al-A‘yan; varian الأقذاء/الأقذار dicatat.
- **294:** kisah Ahmad/Ibrahim al-Harbi/Bisyr al-Hafi dan ucapan ilmu
  tak bermanfaat tanpa sanad. Bait Kisra juga di al-Mudhhisy karya
  penulis dengan varian صاحب كسره; tanpa nisbat penyair terverifikasi
  di luar karya penulis. [لي] tambahan penyunting.
- **295, 298:** tanpa kutipan langsung (entri audit eksplisit).
  [باسمه] pada 295 tambahan penyunting. Pada 298 asal naskah همه
  diganti قلبه menurut catatan kaki; bacaan edisi dipertahankan.
- **296:** ath-Thalaq 2–3. Ucapan Sufyan/Ibnu al-Mubarak dan pemberian
  al-Laits (termasuk budak perempuan 300 dinar) tanpa sanad.
  [عنهم]، [لهم]، [هذا] tambahan penyunting.
- **297:** al-Baqarah 216 dan al-An‘am 17. الحسن بن الحجاج diduga
  tashif dari الحسن عن الحجاج (al-Hasan al-Bashri tentang al-Hajjaj);
  identifikasi catatan kaki edisi sebagai Abu as-Sari as-Sulami tampak
  keliru dan tidak disalin. Kisah Abu Yazid/salaf/Abu ‘Utsman tanpa
  sanad. [لي] tambahan penyunting.
- **299:** hadis jangan mencela masa sahih; lafaz matn lafaz Muslim
  2246, Bukhari 6181/6182 lafaz serupa. Syair dinisbatkan penulis
  kepada Abu Qasim al-Hariri; catatan kaki edisi ragu nama itu, varian
  أنحائه/إيجابه dan يحذو/يحذر; tanpa nisbat terverifikasi dari Diwan.
- **300, 301, 302:** tidak ada ayat/hadis/atsar/syair berkutipan
  bersanad; perumpamaan dan wasiat adalah ungkapan penulis.
- **303:** lafaz الأسواق تلهي وتلغي yang dikutip penulis sebagai hadis
  tidak terverifikasi sebagai hadis marfu‘ sahih; catatan kaki edisi
  menyebutnya mauquf Abu ad-Darda dalam az-Zuhd Ahmad hlm. 168. Hadis
  sahih terkait Qais bin Abi Gharazah (Abu Dawud 3326, Tirmidzi 1208
  hasan sahih, Nasa’i 3799, Ibnu Majah 2145). Header /670 menulis
  لا يصفون, judul fasal لا يصفو; judul fasal diikuti.
- **304:** al-Hasyr 2; varian مناجاة حلوة dari catatan kaki dicatat,
  teks matn مناجاة خلوة diikuti. Kehilangan manisnya munajat adalah
  pengalaman batin penulis, bukan kaidah hukum umum.
- **305:** ucapan penanya kubur دعوه، فما استراح إلا الساعة gambaran
  penulis tanpa sanad, tidak dinyatakan hadis sahih. Varian نسج الثياب،
  نغصة, dan sangka keselamatan oleh malaikat dicatat; teks matn diikuti.
- **306:** wajah Nabi seperti bulan sahih (Bukhari 3552 dari al-Bara;
  Tirmidzi 3636 hasan sahih); tambahan “malam purnama” dari riwayat
  syamail lain. Musa dicintai setiap yang melihatnya tanpa sanad.
  Angka satu dalam seratus tahun perkiraan penulis.
- **307:** Shad 27 dan kisah Musa–al-Khadhir (al-Kahfi). يتسعجل pada
  Syamilah dibaca يستعجل menurut konteks. Ucapan yang dinisbatkan
  kepada al-Ma‘arri tidak terverifikasi dari diwannya dalam paket ini;
  identitas Ibnu al-Hajjaj diperselisihkan catatan kaki edisi.
- **308:** kisah Manshur bin Ammar–ar-Rasyid dan al-Manshur dihadapi
  “engkau zalim” tanpa sanad, elipsis edisi dicatat. Hadis kata hak di
  hadapan penguasa zalim hanya disebut catatan kaki edisi; derajatnya
  tidak dinyatakan tanpa verifikasi tersendiri. عظنا asal ظنًا tashif
  menurut catatan kaki.
- **309:** al-Baqarah 23–24, 94–95, dan al-Anfal 8. Hadis Badar sahih
  (Muslim 1779 dari Anas). Hadis Kisra–Qaisar sahih muttafaq ‘alaih
  (Bukhari 3121, Muslim 2919 dari Jabir bin Samurah). Lapar, wol, dan
  bangun malam berdasar hadis sahih secara umum; nomor Muslim 274
  dalam catatan kaki edisi untuk wol tampak keliru dan tidak disalin
  sebagai takhrij. Kisah pengaku nabi tanpa sanad; penyunting edisi
  menyatakan tidak menemukan biografi Jundab bin Kultsum dan Kahmas
  al-Kilabi, kejujuran itu dipindahkan ke audit. Syair Sajah nisbatnya
  diperselisihkan (Utharid bin Hajib dalam matn, Qais bin ‘Ashim dalam
  al-Aghani menurut catatan kaki); bait Musailimah tanpa nisbat
  terverifikasi dari diwan. Tambahan kurung siku edisi (bait
  Musailimah, pengulangan Uyainah, رحى كرحاه), elipsis bait dan daftar
  bahan Kahmas, kata رعيث dan varian ماء مزن dicatat. Matn menyebut
  istri al-Aswad putri Syahr, catatan kaki menyebut al-Marzubanah
  menurut Fath al-Bari; perbedaan dicatat, tidak digabungkan.

## Pagar substansi

Isi yang keras diterjemahkan eksplisit, tidak disamarkan, lalu dipagari
di syarah: takfir dan kekerasan bukan wewenang pembaca (291, 295, 299,
307, 309); perbudakan historis pada 296 diterjemahkan apa adanya dan
dinyatakan tidak boleh diikuti; hak istri, larangan menyakiti pasangan,
keselamatan anak, mediasi/konseling dan perceraian yang sah (296, 297);
uzlah bukan isolasi yang merusak kesehatan jiwa dan bukan meninggalkan
kewajiban sosial/nafkah keluarga (298, 303); generalisasi orang awam
dan doa keras penulis bukan vonis atas orang masa kini (295, 298, 299);
rupa/warna kulit bukan ukuran cinta Allah (306); kisah al-Khadhir bukan
izin membunuh/merusak (307); nasihat kepada penguasa dengan adab dan
cara sah, bukan kekerasan (294, 308); rincian seksual Musailimah–Sajah
pada 309 diterjemahkan eksplisit sebagai bukti kehinaan pengaku nabi,
bukan bahan ejekan perempuan, dan penilaian tokoh/kelompok
diperselisihkan serta dicatat hormat.

## Keterbatasan

- Harakat pelengkapan editorial, belum ditinjau ahli independen; teks
  Arab diperiksa kata demi kata terhadap Syamilah /644–690, tetapi
  belum dicocokkan dengan cetakan fisik Dar al-Qalam.
- Pembanding cetakan lama al-Khanji dan tahqiq Amir bin Ali Yasin
  (Dar Ibnu Khuzaimah) belum dibuka dan belum dibandingkan pada
  tranche ini.
- Takhrij nomor/derajat hadis kunci bersandar pada cuplikan terindeks
  (antara lain ad-Durar as-Saniyyah) sebagaimana dicatat per unit;
  kisah/atsar/syair tanpa sanad dinyatakan tidak terverifikasi
  independen, dan nomor yang tidak terverifikasi tidak ditulis.
- Transliterasi tiap unit ringkas (awal–akhir matn plus ringkasan),
  mengikuti pola unit-unit sebelumnya, bukan transliterasi penuh.
