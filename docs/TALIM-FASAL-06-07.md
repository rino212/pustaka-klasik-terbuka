# Ta‘lim al-Muta‘allim — Fasal 6–7

Paket kumulatif kitab *Ta‘lim al-Muta‘allim Thariq at-Ta‘allum* karya
Burhanuddin az-Zarnuji (tahun wafat diperselisihkan). Status setelah paket ini:
**Muqaddimah dan Fasal 1–7 dapat dibaca**. Fasal 8–13 dalam penyiapan, dikerjakan 2–3 fasal per paket berikutnya.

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
| TAL-06.01 | Memulai pada Hari Rabu dan Kadar Pelajaran Pertama | 856 kata |
| TAL-06.02 | Mulai dari yang Paling Dekat dengan Pemahaman | 781 kata |
| TAL-06.03 | Syair tentang Mengulang, Mencatat, dan Mengajar | 666 kata |
| TAL-06.04 | Berdiskusi untuk Menampakkan Kebenaran | 707 kata |
| TAL-06.05 | Merenung sebelum Bicara, Mengambil Hikmah di Mana Pun | 710 kata |
| TAL-06.06 | Belajar dari Siapa Pun, Bekerja, dan Bersyukur | 785 kata |
| TAL-06.07 | Meminta Kebenaran dari Allah dan Menjauhi Bakhil | 728 kata |
| TAL-06.08 | Menjaga Harga Diri, Ritme Pengulangan, dan Anti-Jeda | 866 kata |
| TAL-07.01 | Tawakal: Hati Tidak Sibuk oleh Rezeki | 746 kata |
| TAL-07.02 | Gelisah yang Bermanfaat dan yang Merusak | 653 kata |
| TAL-07.03 | Lelah Perjalanan Ilmu dan Kelezatannya | 736 kata |
| TAL-07.04 | Sibuk dengan Fikih sampai Akhir Hayat | 669 kata |

## Catatan sumber, perbedaan redaksi, dan takhrij kelompok ini

# Catatan Fasal 6–7 *Ta‘lim al-Muta‘allim*

Tanggal pemeriksaan: 22 Desember 2026. Hanya berkas unit Fasal 6–7 dan catatan ini yang ditulis; katalog/metadata/generator/validator/README tidak diubah, build tidak dijalankan, tidak ada unggahan. Integrasi diserahkan kepada koordinator.

Fasal 6: فصل في بداية السبق وقدره وترتيبه — Memulai Pelajaran, Kadarnya, dan Urutannya.
Fasal 7: فصل في التوكل — Tawakal.

Fasal 6 sangat panjang, sehingga dipecah menjadi 8 unit (melewati batas lazim 7) mengikuti panjang teks nyata dan gagasan utuh; Fasal 7 menjadi 4 unit. Total 12 unit.

## Daftar unit dan kata syarah

Hitungan kata syarah menurut rumus validator: `global_meaning + phrase_sections[].explanation + benefits + youth_application + misconceptions`. Verifikasi mandiri dengan python: JSON valid, frasa syarah persis ada di `arabic_vocalized`, reflection tepat 3, lessons 3–5, benefits 5–8, phrases 3–6, references ≥2 — semua lulus.

| Berkas | ID | Judul editorial | Kata syarah |
|---|---|---|---:|
| tal-06-01.json | TAL-06.01 | Memulai pada Hari Rabu dan Kadar Pelajaran Pertama | 856 |
| tal-06-02.json | TAL-06.02 | Mulai dari yang Paling Dekat dengan Pemahaman | 781 |
| tal-06-03.json | TAL-06.03 | Syair tentang Mengulang, Mencatat, dan Mengajar | 666 |
| tal-06-04.json | TAL-06.04 | Berdiskusi untuk Menampakkan Kebenaran | 707 |
| tal-06-05.json | TAL-06.05 | Merenung sebelum Bicara, Mengambil Hikmah di Mana Pun | 710 |
| tal-06-06.json | TAL-06.06 | Belajar dari Siapa Pun, Bekerja, dan Bersyukur | 785 |
| tal-06-07.json | TAL-06.07 | Meminta Kebenaran dari Allah dan Menjauhi Bakhil | 728 |
| tal-06-08.json | TAL-06.08 | Menjaga Harga Diri, Ritme Pengulangan, dan Anti-Jeda | 866 |
| tal-07-01.json | TAL-07.01 | Tawakal: Hati Tidak Sibuk oleh Rezeki | 746 |
| tal-07-02.json | TAL-07.02 | Gelisah yang Bermanfaat dan yang Merusak | 653 |
| tal-07-03.json | TAL-07.03 | Lelah Perjalanan Ilmu dan Kelezatannya | 736 |
| tal-07-04.json | TAL-07.04 | Sibuk dengan Fikih sampai Akhir Hayat | 669 |

Lokasi: `content/khazanah-islam/matn/talim-al-mutaallim/tal-06-01.json` … `tal-06-08.json`, `tal-07-01.json` … `tal-07-04.json` di repo `~/workspace/pustaka-klasik-terbuka-talim/repo`. Field bersama disalin persis dari contoh `tal-01-01.json` (diperiksa dengan python, termasuk kesamaan himpunan kunci).

## Halaman/URL sumber yang benar-benar dibuka

Teks matn:

- Transkripsi edisi tahqiq Marwan Qabbani di Arsyif al-Islam yang dibuka penuh: `https://islamarchive.cc/ketab_content/93084/p-39` (awal Fasal 6, hadis Rabu, varian أبي/أبو حنيفة), `/p-45` (الغافل/العاقل, من عرف نفسه, أي دواء أدوأ من البخل, الحلواني, شراء الكتب), `/p-46` (محمد بن الحسن dan pakaian, ليس للمؤمن أن يذل نفسه, الأرسابندي وقشور البطيخ, إياك والطمع, الناس كلهم في الفقر, أعوذ بالله من طمع), `/p-47` (لا يرجو إلا من الله, تقدير التكرار 5-4-3-2-1, المخافة/المخافتة, أبو يوسف جائع خمسة أيام, الفترة, الإسبيجابي), `/p-48` (akhir Fasal 6 قاضي خان dan awal Fasal 7 sampai bait دع المكارم).
- Halaman 38, 40, 49, 50 hanya muncul sebagai hasil pencarian/snippet, tidak dibuka penuh; snippet p-38 memuat judul «فصل فى بداية السبق وقدره وترتيبه», snippet p-40 memuat يوسف الهمذاني dan قدر السبق serta catatan anakronisme az-Zaranjari. Tidak diklaim dibuka penuh.
- Transkripsi pembanding MatnDuo yang dibuka penuh: `https://www.matnduo.com/books/talim-mutaallim/6` (Fasal 6, terpotong di tengah pembahasan أهل الضلالة; kelanjutannya dari Qabbani p-45–p-48 dan Sudaniyah) dan `https://www.matnduo.com/books/talim-mutaallim/8` (Fasal 7 Tawakal lengkap, lalu awal Fasal 8 yang tidak termasuk tugas; penomoran MatnDuo bergeser). MatnDuo hanya pembanding transkripsi; gloss dan terjemahan Inggrisnya tidak disalin.
- OCR pembanding lokal `~/workspace/pustaka-klasik-terbuka-talim/sumber/sudaniyah.txt` (cetakan ad-Dar as-Sudaniyah lil-Kutub, Khartoum; archive.org item `talimul-mutaallim-syeikh-burhanuddin-az-zarnuji-al-hanafi`), dibaca bagian akhir Fasal 5, seluruh Fasal 6–7, awal Fasal 8. OCR buruk, hanya pembanding.
- Edisi Dar Ibn Katsir (tahqiq Shalah Muhammad al-Khaimi dan Nadzir Hamdan) belum dibuka teksnya; tidak diklaim. Satu kutipan sekunder menyebut edisi itu hlm. 85 berbunyi «وهكذا كان يفعل أبو حنيفة».
- Syamilah tidak mempunyai edisi teks mandiri *Ta‘lim al-Muta‘allim*; yang dipakai hanya rujukan bibliografis `https://shamela.ws/book/2118/506`, `https://shamela.ws/book/819/662`, `https://shamela.ws/book/1242/975`. Teks matn tidak diklaim dari Syamilah.

Takhrij (pencarian web 22 Desember 2026, URL yang muncul/dibuka):

- Hadis Rabu: `https://archive-1446.islamqa.info/index.php/ar/downloads/answers/267086`, `https://shamela.ws/book/1130/508` (*Thabaqat al-Qari* 2/523), `https://shamela.ws/book/132617/143` (*al-Fawa’id al-Bahiyyah*), `https://taqrib.ir/ar/library/pdf/1431/2243` (*Kasyf al-Khafa’* no. 2191), `http://daruliftahanfia.com/view_fatwa_unicode/1223`.
- Cahaya diciptakan Rabu: `https://sunnah.com/muslim:2789`, `https://dorar.net/hadith/sharh/66449`.
- Hikmah barang hilang mukmin: `https://shamela.ws/book/98138/2903` (Ibnu Majah tahqiq al-Arna’uth 5/269), `https://dorar.net/h/Ealn06UI?osoul=1`, `https://shamela.ws/book/856/367` (*Kasyf al-Khafa’* no. 1159).
- Ayyu da’in adwa min al-bukhl: `https://dorar.net/h/6CUSduZE/osoul`, `https://shamela.ws/book/22669/1190` (*Siyar A‘lam an-Nubala’*).
- Ni‘ma al-mal ash-shalih: `https://dorar.net/h/zcOHrdPb/osoul`, `https://www.esnad-hadith.com/hadith/34566`, `https://shamela.ws/book/978/405`.
- Laysa lil-mu’min an yudzilla nafsahu: `https://dorar.net/h/REnareCQ/osoul`, `https://dorar.net/h/zaUrHO1u?osoul=1` (*‘Ilal Ibnu Abi Hatim*), `https://dorar.net/h/Zv2SvwLL?osoul=1` (Ibnu ‘Adi, *al-Kamil*).
- Iyyaka wa ath-thama‘: `https://shamela.ws/book/13223/589` (*at-Targhib wa at-Tarhib* 1/590), `https://shamela.ws/book/1480/171` (*Itqan ma Yahsun* no. 459), `https://en.tohed.com/hadith/mustadrak-hakim/8126/`.
- An-nas kulluhum fi al-faqr: `https://islamarchive.cc/ketab_content/93084/p-46` (hanya *Ta‘lim* sendiri), `https://mail.almerja.net/more.php?idm=137459` (kompilasi Syiah tanpa sanad Sunni).
- A‘udzu billah min thama‘: `https://dorar.net/h/MsptcXMh?osoul=1`, `https://dorar.net/h/tyU8KPS4?osoul=1`, `https://shamela.ws/book/148271/3145` (*Jami‘ al-Masanid* Ibnu al-Jauzi).
- Man tafaqqaha fi dinillah: `https://hadithanswers.com/a-narration-on-the-virtue-of-one-who-studies-and-understands-din/`, `https://shamela.ws/book/18315/202` (*az-Ziyadat ‘ala al-Maudhu‘at* 1/153).
- Inna min adz-dzunub: `https://www.islamweb.net/ar/fatwa/print.php?id=72483`, `https://dorar.net/h/XvW0rnep?osoul=1`, `https://alsunniah.com/book/7127/716`.
- Man ‘arafa nafsahu: `https://ketabonline.com/ar/books/1423/read?page=192&part=1` (*Silsilah adh-Dha‘ifah* no. 66), `https://takhrij.org/en/learn/widely-shared-sayings/`.
- Al-ghafil/al-‘aqil: `https://islamarchive.cc/ketab_content/93084/p-45` (hanya *Ta‘lim* sendiri).
- Khair al-umūr ausaṭhuhā: `https://khzanah.com/books/862/text/ar/16`, `https://www.radiosunna.com/article_327.html`, `https://shamela.ws/book/27107/11057`.
- Bait da‘ al-makarim al-Huthai’ah: `https://shamela.ws/book/9773/5083` dan `/5084` (*Ansab al-Asyraf* 12/356–357).
- Bilisānin sa’ūl (Ibnu Abbas): `https://shamela.ws/book/9773/1389` (*Ansab al-Asyraf* 4/46), `https://www.islamweb.net/amp/ar/article/239539/`.
- Ucapan al-Hallaj: rujukan sekunder `https://islamarchive.cc/ketab_content/67308/p-24` (*Adab Thalib al-‘Ilm* hlm. 24, menyebut *al-Ihya’* 4/57, *Tafsir ats-Tsa‘alibi* 4/306, *Tarikh Baghdad* 8/131); sanad belum terverifikasi mandiri.
- Hafal dua huruf: `https://shamela.ws/book/9579/69` (*Abjad al-‘Ulum*, mengutip rangkaian Fasal 6–7 dari az-Zarnuji).

## Perbedaan redaksi

Bacaan utama mengikuti Qabbani kecuali koreksi jelas mengikuti Sudaniyah; perbedaan tidak digabungkan diam-diam dan dicatat juga di audit kutipan tiap unit.

- Judul Fasal 6: acuan «فصل في بداية السبق وقدره وترتيبه». Satu hasil pencarian edisi lain memuat urutan «في بداية السبق وترتيبه وقدره». Daftar isi OCR Sudaniyah menguatkan قدره وترتيبه.
- Hadis Rabu: «وهكذا كان يفعل أبي» (bacaan utama Qabbani/MatnDuo/Sudaniyah) vs «وهكذا كان يفعل أبو حنيفة» (dua manuskrip dan salinan lain; koreksi muhaqqiq dari *al-Jawahir al-Mudhiyyah* al-Qurasyi 1/384; as-Sakhawi *al-Maqashid al-Hasanah* no. 943 juga meriwayatkan ayahnya). Kutipan sekunder menyebut Dar Ibn Katsir hlm. 85 berbunyi أبو حنيفة, edisi itu tidak dibuka langsung.
- Yusuf al-Hamadhani: catatan kaki Qabbani (snippet p-40) menyebut dalam dua manuskrip «أبو يوسف»; yang dimaksud Yusuf bin Ayyub al-Hamadhani Abu Ya‘qub, wafat 535 H/1140 M.
- Kadar sabq: matn «كان أبو حنيفة يحكى عن الشيخ القاضي الإمام عمر بن أبي بكر الزرنجري». Catatan kaki Qabbani menilai ini kekeliruan pengarang/penyalin karena Umar bin Bakr az-Zaranjari wafat 584 H/1188 M; anakronisme dicatat di audit, matn tidak diubah.
- «صغارات المبسوط» (MatnDuo/Qabbani) vs OCR Sudaniyah «صفارات البسوط» — OCR buruk, dipakai صغارات.
- «ولا يكتب المتعلم شيئا لا يفهمه» (MatnDuo) vs OCR Sudaniyah «ولا يكتب العلم شيئا» — dipakai المتعلم.
- «فهم حرفين خير من حفظ سطرين» (bacaan utama) vs sebagian kutipan «وفهم حرفين خير من حفظ وقرين». وقرين dibaca وِقْرَيْن, dua muatan unta.
- Syair Hammad: nisbah al-Khalil bin Ahmad asy-Syajari (MatnDuo الشجرى) vs OCR Sudaniyah الشحرى — belum pasti. Bait «لا ترى غير جاهل وبليد» vs OCR «وباد».
- Munazharah: MatnDuo «فإن المناظرة والمذاكرة مشاورة، والمشاورة إنما تكون لاستخراج الصواب» vs Sudaniyah «فإن المناظرة والمذاكرة والمشاورة إنما تكون لاستخراج الصواب». Dipakai bacaan MatnDuo/Qabbani.
- «بأب غني» (bacaan utama) vs OCR Sudaniyah «باب غني».
- «عجل لكم، وأجل لنا» (Qabbani p-46) vs OCR Sudaniyah «عجل لك أجل لنا».
- «صاحب الشرع عليه السلام» (Sudaniyah) vs transkripsi Qabbani p-46 «صاحب الشرح عليه السلام» — tampak salah salin, dipilih صاحب الشرع.
- «المخافتة» (Sudaniyah, suara sangat pelan) vs Qabbani p-47 «المخافة» — dipilih المخافتة.
- «وكان الشيخ الإمام الأجل شمس الأئمة الحلواني» vs transkripsi Qabbani p-45 «وكان أبو الشيخ الإمام الأجل» — tampak salah salin, dipilih bacaan bermakna.
- Akhir Fasal 6 Qadhi Khan: catatan kaki Qabbani p-48, dalam dua manuskrip «نسخة ونسخ», koreksi dari cetakan menjadi «كتابا واحدا من كتب الفقه».
- Fasal 7 awal: «التوكل في طلب العلم» (MatnDuo/Sudaniyah) vs Qabbani p-48 «في طالب العلم» — tampak salah salin, dipilih في طلب العلم.
- Nama perawi hadis tafaqquh: «عبد الله بن الحارث الزبيدي» (koreksi muhaqqiq dari *Musnad Abi Hanifah* hlm. 7) vs manuskrip dan cetakan «ابن الحسن». Lafaz catatan kaki «من تفقه في دين الله كفاه الله مهمه ورزقه من حيث لا يحتسب» dan klaim Abu Hanifah mendengarnya tahun 96 H dibantah takhrij modern.
- «الهم والحزن يضر بالقلب والعقل» (MatnDuo) vs Sudaniyah menambah «والبدن».
- «أفضل من الغزاة» diterjemahkan hati-hati sebagai lebih utama daripada berperang menurut kebanyakan ulama sebagaimana dinukil az-Zarnuji.

## Ringkasan takhrij penting/diperselisihkan

- **Hadis Rabu** «ما من شيء بدئ يوم الأربعاء إلا وقد تم»: tidak ada asalnya menurut as-Sakhawi (*al-Maqashid al-Hasanah* no. 943); riwayat lawan nahas Rabu dhaif, lafaz akhir Rabu maudhu‘. Rabu disampaikan sebagai tradisi guru, bukan kepastian syariat. Cahaya diciptakan Rabu sahih (Muslim no. 2789) tetapi tidak memerintahkan memulai pelajaran pada Rabu.
- **Hikmah barang hilang mukmin**: dhaif jiddan (at-Tirmidzi no. 2687, Ibnu Majah no. 4169, Ibrahim bin al-Fadl matruk); makna mengambil kebenaran dari siapa pun sahih dari dalil lain.
- **Al-ghafil/al-‘aqil**: belum ditemukan sumber hadis independen, hanya *Ta‘lim* sendiri; hadis-hadis akal dinilai dusta sanadnya oleh Ibnu Qayyim.
- **Man ‘arafa nafsahu**: tidak ada asalnya (al-Albani, *adh-Dha‘ifah* no. 66); Ibnu Taimiyah menyebut maudhu‘; diceritakan dari Yahya bin Mu‘adz ar-Razi.
- **Ayyu da’in adwa min al-bukhl**: sahih (al-Bukhari, *al-Adab al-Mufrad* no. 296, dari Jabir; al-Albani sahih). Lafaz matn tanpa waw dan memakai dawā’.
- **Ni‘ma al-mal ash-shalih**: sahih (Ahmad no. 17763, *al-Adab al-Mufrad* no. 299, Ibnu Hibban no. 3210, dari Amr bin al-Ash).
- **Laysa lil-mu’min an yudzilla nafsahu**: diperselisihkan (at-Tirmidzi no. 2254 hasan gharib; Ali bin Zaid bin Jud‘an dhaif; Ibnu Hajar hasan, Ahmad Syakir dan al-Albani sahih). Lafaz sumber utama «لا ينبغي للمؤمن».
- **Iyyaka wa ath-thama‘**: dhaif/diperselisihkan (al-Hakim dan al-Baihaqi dari Sa‘d; Muhammad bin Abi Humaid dhaif; al-Albani *Dha‘if al-Jami‘* no. 2201; sebagian menilai hasan sebagai mawquf).
- **An-nas kulluhum fi al-faqr makhafat al-faqr**: belum ditemukan dalam sumber hadis Sunni yang diperiksa.
- **A‘udzu billah min thama‘ yudni ila thaba‘**: dhaif (Ahmad no. 22128 dari Mu‘adz; Abdullah bin Amir al-Aslami dhaif; al-Hakim menyebut mustaqim isnad). Varian يدني (matn) vs يهدي (sumber).
- **Khair al-umūr ausaṭhuhā**: dhaif sebagai hadis marfu‘ (al-Baihaqi munqathi‘, al-Albani *adh-Dha‘ifah* no. 7056); tsabit sebagai atsar Mutharrif dan Abu Qilabah.
- **Man tafaqqaha fi dinillah**: batil/maudhu‘ menurut banyak muhaddits (Ibnu al-Jauzi, adz-Dzahabi, Ibnu Hajar); kronologi Abu Hanifah–Ibnu Jaz’ mustahil. Tidak dikutip sebagai hadis sahih.
- **Inna min adz-dzunub**: maudhu‘ (Ibnu al-Jauzi *al-Maudhu‘at* no. 1398, al-Albani *adh-Dha‘ifah* no. 924); penafsiran az-Zarnuji dibaca sebagai penafsirannya.
- **Ayat/allusi**: QS al-Kahf [18]:62 (Musa), QS Yusuf [12]:76 (allusi Muhammad bin Yahya), QS ath-Thalaq [65]:3 (allusi tawakal, digabung frasa hidayah).
- **Bait da‘ al-makarim**: al-Huthai’ah menghina az-Zibriqan bin Badr; sindiran, bukan anjuran.
- **Bilisānin sa’ūl**: atsar Ibnu Abbas dalam *Ansab al-Asyraf* 4/46 dan *Fadhail ash-Shahabah*; ucapan serupa dinisbatkan kepada Daghfal an-Nassabah; sebagian riwayat menambah sifat lain.

Kehati-hatian isi yang diterapkan: kadar/ritme belajar dibedakan dari memforsir dan kurang tidur berbahaya (kisah Abu Yusuf lapar lima hari dan begadang Muhammad bin al-Hasan dibaca sebagai kisah kesungguhan yang dinukil, bukan anjuran); hari Rabu disampaikan sebagai tradisi guru; tawakal tidak menghapus sebab, perencanaan, dan tanggung jawab; tidak ada fatwa pribadi.

## Hal belum terverifikasi

- Edisi Dar Ibn Katsir belum dibuka teksnya; identifikasi transkripsi Arsyif al-Islam sebagai edisi Qabbani mengikuti pola paket sebelumnya, belum diverifikasi visual terhadap PDF cetakan.
- Halaman Qabbani 38, 40, 49, 50 hanya snippet pencarian, tidak dibuka penuh; bagian teks yang hanya ada di halaman itu (antara lain transisi akhir Fasal 5 ke Fasal 6 dan kelanjutan Fasal 7 sesudah bait al-Huthai’ah) ditetapkan dari MatnDuo dan Sudaniyah.
- MatnDuo Fasal 6 terpotong di أهل الضلالة; kelanjutannya dari Qabbani p-45–p-48 dan Sudaniyah.
- Nisbah al-Khalil bin Ahmad (asy-Syajari/asy-Syahri/as-Sijzi) dan identitasnya belum terverifikasi; kepengarangan bait «العلم من شرطه لمن خدمه» ambigu.
- Ucapan/kisah berikut belum ditemukan sumber independen atau belum terverifikasi mandiri, ditulis sebagai dinukil az-Zarnuji: kadar sabq para masyayikh, «السبق حرف والتكرار ألف», ucapan Syarafuddin al-Uqayli, «حفظ حرفين», syair Hammad, ucapan Muhammad bin Yahya, «مطارحة ساعة», «تأمل تدرك», kutipan Ushul al-Fiqh anonim, «رأس العقل», syair lima hal نظم الكلام (penyair tidak diketahui), «خذ ما صفا ودع ما كدر», kisah jariyah Abu Yusuf/saham ad-daur, ucapan Abu Yusuf ما استنكفت, sebutan mā taqūl, Abu Hanifah di toko kain, Abu Hafsh al-Kabir, Abu Yusuf paling fakir, alim بأب غني, Abu Hanifah بالحمد والشكر, kisah al-Halwani, Muhammad bin al-Hasan 300 wakil dan menolak pakaian, al-Arsabandi kulit semangka, «من استغنى بمال الناس افتقر», Abu Yusuf lapar lima hari, Burhanuddin soal fatrah, al-Isbijabi fatrah 12 tahun, Qadhi Khan satu kitab fikih, ucapan al-Hallaj (sanad belum terverifikasi), Muhammad bin al-Hasan أين أبناء الملوك dan صناعتنا من المهد إلى اللحد, Ibrahim bin al-Jarrah dan Abu Yusuf sakaratul maut, mimpi Muhammad bin al-Hasan soal mukatab dan ucapan akhir umurnya.
- Tahun wafat az-Zarnuji diperselisihkan (591 H, 593 H, sekitar 600 H/1203 M, sekitar 610 H/1213 M); label kualitas draf AI belum ditinjau ahli independen dan lisensi menunggu keputusan proyek, mengikuti pola contoh.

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

Katalog hanya entri Ta‘lim yang berubah statusnya menjadi “Muqaddimah dan Fasal 1–7 dapat dibaca”;
*Pembelaan Sokrates* selesai Bab 1–10, *Kriton* selesai Bab 1–5, *Phaidon*
Bab 1–2, dan *Al-Arba‘in* selesai Hadis 1–42 dipertahankan.
Unit terakhir menampilkan “Fasal berikutnya — Dalam penyiapan” tanpa tautan kosong.
Halaman belum hidup sebelum paket ini diunggah dan GitHub Pages terbit,
lalu diperiksa.
