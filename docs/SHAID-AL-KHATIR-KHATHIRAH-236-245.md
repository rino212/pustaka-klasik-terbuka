# Laporan Audit Shaid al-Khatir Khathirah 236–245

Tanggal audit: 2026-12-23. Basis: `hippiasmayor34-shaid226235-staging` (tidak diubah). Paket: `Pustaka-Klasik-Terbuka-Shaid-al-Khatir-Khathirah-236-245.zip`, diekstrak ke `hippiasmayor56-shaid236245-audit-paket`. Tidak push, tidak verifikasi live.

## Putusan

Paket **tidak lolos apa adanya**; sesudah koreksi di folder ini, unit **lolos untuk integrasi** (simulasi overlay pada salinan staging: `node tools/build.mjs` menulis 444 file, `node tools/validate.mjs` lulus). Syarah menurut rumus validator: 752–904 kata/unit (minimum 650), 6 frasa/unit, semua frasa persis terdapat dalam matn terkoreksi.

## Isi paket

- Hanya unit baru 236–245 + `baca/` 236–245 + metadata buku + 2 dokumen. Tanpa index/assets/katalog — pola benar.
- Label "Draf AI disunting Ren, belum ditinjau ahli independen" ada di semua unit. Ejaan penyunting "Hasan as-Samahi Suwaidan" benar di semua unit.
- **Regresi metadata serius, jangan impor utuh:** `books/shaid-al-khatir.json` paket mengubah 16 judul lama (171, 172, 176, 178, 179, 187, 188, 190, 191, 201, 214, 216, 229, 232, 233, 235 — beberapa salah terjemah, mis. 201 "Berdongeng", 214 "Kebangkitan", 216 "Terkaya"), deskripsi mundur ke 1–215, `source_reference` mundur ke 1–215. `baca/shaid-al-khatir.html` paket bahkan berstatus 1–166. Metadata di folder ini dibangun ulang dari basis staging + 10 entri baru saja; halaman `baca/` harus dihasilkan generator, bukan disalin dari paket.

## Syamilah yang dibuka langsung

`shamela.ws/book/12028/538` sampai `/558` (21 halaman, cetak Dar al-Qalam hlm. 335–348), semuanya terbuka, tanpa 429. Rincian: 236=/538–539, 237=/540–543, 238=/544–545, 239=/546–547, 240=/548–549, 241=/550, 242=/551–553, 243=/554, 244=/555–556, 245=/557–558.

## Koreksi terpenting per unit

- **236:** الْحِدّ→الْحَدّ; الْمُحَبُّوبِين→الْمُحِبِّين; حوشي, قدِّر, أجال على خاطره, انتهب الزمان diterjemahkan ulang ("merebut waktu", bukan "merampas zaman"); pagar anak zina tidak menanggung dosa orang tua.
- **237:** تُسَبّ→نَسَبُوا; لينفعهنّ→لينفعهم; في أمّة→في أمره; تخليط الكفار→تخليد الكفار; شقاء→شفاء; "pengetahuan mereka tentang-Nya tidak tercapai" (paket membalik makna); يتمحل = bersusah payah mencari alasan; "kemungkinan halal"→kemungkinan yang dapat dibayangkan. Takhrij nuzul dilengkapi (Bukhari 1145, Muslim 758); kalimat "siapa kufur kepada-Ku" dinyatakan bukan lafaz ayat; identitas Ibn ar-Rumi diragukan (varian ar-Rumudni di edisi at-Tanthawi); pagar takfir perorangan.
- **238:** أعلموه→أعملوه (menggunakan qiyas); أعراض الدنيا = perhiasan dunia fana; فالذث→فَلُذْ; hak Allah (al-Haqq); subjek kalimat upah dibetulkan: pekerja yang tulus, bukan "Sang Pencipta murah"; pagar doa/ridha vs pengobatan dan pertolongan.
- **239:** فأطيش, شجّع قلبك, المجدّين, dan terutama حمية = pantangan menjaga diri (paket: "gengsi terhormat" di 12 tempat). Takhrij dilengkapi: tasbih-kurma at-Tirmidzi 3464 hasan sahih gharib; ruh-burung Malik 49 / Muslim 1887 dengan lafaz matn dinyatakan gabungan penyebutan penulis.
- **240:** الالتذاذ, مقصّر, judul "Berpaling dari Allah"; pagar kesehatan jiwa (diagnosis ruhani ≠ diagnosis medis).
- **241:** نعقاء المغرب→عنقاء مغرب; معارف يفتقدون…قد عدموا; لا تصفو لي; ما آمن مع ذلك البلاء; دار ذاك = negeri untuk itu (paket: "rumah penipu"); konteks edisi dibetulkan: putranya Abu al-Qasim Ali (bukan anak-anaknya); pagar hak istri/anak.
- **242:** أبرويز = Abrawiz (paket "Anburwiz" 16 kali); محفلة→محفة; عصا الزناة; من زنى; مدية = pisau; دسيسًا; فضولي; عمال = pejabat; أقامت على قتله; بعل = suami (paket "orang busuk"); قتلت له قريبة→قتلت له قريبًا; خواص جواريه bukan "istri-istri istana". Kisah Abrawiz ditakhrij ke at-Taj fi Akhlaq al-Muluk/al-Hafawat an-Nadirah (tanpa sanad, bukan teladan hukuman); kisah Umar bin Abdul Aziz dinyatakan tanpa sanad/tidak terverifikasi independen; pagar perbudakan, jebakan seksual, tanda bakar, memotong kemaluan sendiri.
- **243:** تشيب→تشبّ; فراغ اليدِ; أبعد رؤية…أضلّ dan أبعد مشارفة الحرم تأخذني أعراب البادية diterjemahkan ulang total (paket membalik arah); أيطلع; ملجأ/اللجأ; bait tanpa nisbat terverifikasi (pencarian lafaz persis hanya menemukan Shaid al-Khatir).
- **244:** paling berat. الجواري الصغار dan المراهقات diterjemahkan eksplisit (paket menyamarkan remaja menjadi "perempuan muda"); الجواب العامي = jawaban sederhana; استشراء→اشتراء; أنشدنا = membacakan syair; bait موثوق = terikat (bukan "dipercaya"); menahan ejakulasi dinyatakan **bukan 'azl** (paket mengklaim kaidah 'azl fikih). Nisbah bait terverifikasi: Abu Muhammad Rizqullah bin Abd al-Wahhab at-Tamimi (400–488 H), matn kehilangan "Abu". Pagar tegas di terjemahan, audit kutipan, dan syarah: nasihat historis perbudakan/remaja tidak boleh diikuti, hukum perlindungan anak dan persetujuan berlaku, hak istri penuh.
- **245:** يبذّر, يسلوها/يطلب غيرها (subjek laki-laki; paket membalik), أضاف→أضعاف, يوثق, كلًّا = beban (bukan "kalaal"), علّ به = kikir kepadanya, طروق الموت; kalimat penutup التفريط الواسع وقت البذر dinyatakan sulit dengan varian asal المد سع; pagar hak pasangan/anak dan perbudakan historis.

Matn dan terjemahan kesepuluh unit ditulis ulang per frasa terhadap halaman Syamilah di atas; intro/syarah/lessons dibersihkan dari istilah salah yang merambat.

## Keterbatasan

Harakat editorial, belum ditinjau ahli independen. Tidak dibandingkan cetakan al-Khanji/tahqiq Amir bin Ali Yasin. Bacaan الحدّ (236), إضمار القياس (238), فأما من أفعاله (237), dan kalimat penutup 245 mengikuti edisi acuan dengan ketidakpastian dicatat. Kisah Abrawiz dan Umar bin Abdul Aziz tanpa sanad. Bait 243 tanpa nisbat terverifikasi.

## File hasil

- `content/khazanah-islam/matn/shaid-al-khatir/sha-236.json` … `sha-245.json` (terkoreksi, struktur sama dengan staging)
- `content/khazanah-islam/books/shaid-al-khatir.json` (dari basis staging + 236–245, status 1–245)
- `entri-metadata-236-245.json` (10 entri fasals saja, untuk impor selektif)
- Laporan ini. Integrasi: salin unit + metadata ke staging, jalankan build lalu validate; jangan salin `baca/` atau metadata dari paket asli.
