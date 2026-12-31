# Tokoh: memakai, mengubah, dan menggambar yang baru

Tokoh utama dibuat dari permintaan pemilik film di `main-character.js`; baca `main-character.md` dulu. Pilihan siap pakai di berkas ini untuk pemeran pembantu, dan cara menggambarnya berlaku untuk keduanya.

Gambar katalog di `assets/reference-images/`: `expressions.jpg`, `pose.jpg`, `accessories-1.jpg` (rambut, topi, kepala), `-2` dan `-3` (muka, baju, celana, benda di tangan), `drawings-1.jpg` sampai `-3` (hewan, efek, tangan, tulisan). Buka dulu sebelum memilih nama. Setelah menambah gambar sendiri di `cast.js`, buat ulang dengan `python3 tools/catalog.py`.

## Rambut, topi, dan muka: aturan wajib
Berlaku untuk SEMUA orang di film, termasuk yang hanya lewat, sejak lembar pemeran pertama. Jangan menunggu pengguna mengeluh.

**Rambut harus seperti rambut orang.** Rambutnya utuh: menutup batok kepala, punya garis rambut di dahi, helai yang mengikuti arah sisiran, cambang, dan dua telinga yang kelihatan (kecuali gaya yang memang menutupinya). Jangan menempelkan jambul, poni, atau satu helai di atas kepala botak, dan jangan membuat rambut dari satu bentuk polos seperti helm. Tokoh yang konyol pun rambutnya tetap rambut sungguhan; lucunya dari akting dan ceritanya.

**Rambut tidak boleh generik atau kembar.** Tiap orang punya gaya sendiri: `h1: 'rambut', hb: 'rambutB'` + `rb`, dan warnanya bebas lewat `hair`. `build.mjs` memberi tahu kalau dua orang berambut sama ("Rambut kembar"); bedakan `rb` atau `hair`-nya.

| Gaya | Pakai |
|---|---|
| acak samping, belah tengah, cepak, ikal | `rb: 'A'`, `'B'`, `'C'`, `'D'` |
| belah samping rapi, jambul rebah ke samping, poni koma | `rb: 'E'`, `'F'`, `'G'` |
| klimis disisir ke belakang, bangun tidur, anak kecil dengan helai mencuat | `rb: 'K'`, `'L'`, `'M'` |
| poni panjang menutup mata, basah kuyup, bekas pakai helm | `rb: 'N'`, `'O'`, `'R'` |
| jabrik, poni disemir | `rb: 'P'`, `'Q'` + `poniC` warna semirnya (akarnya tetap warna asli) |
| bob sebahu | `h0: 'bobB', h1: 'rambut', rb: 'H'`; dengan bando: `h1: 'bando'` + `bando: '#ffd23a'` |
| cepol tinggi | `h0: 'cepol', h1: 'rambut', rb: 'I'` + `ikat` warna karet |
| sanggul berkonde, tusuk emas, melati, anting | `h0: 'konde', h1: 'sanggul', rb: 'J'` (baju: `bx: 'kebaya'`) |
| bapak berambut perak | `h1: 'perak', hb: 'perakB'` |
| badut: keriting sungguhan, topi kecil, hidung merah | `h0: 'wigB', h1: 'clownTop', hb: 'wigBack'` + `wig` warna rambut; `tophat: 0` = tanpa topi |
| jambul dengan kumis melintir | `h1: 'jambulTipu'` |
| botak | `hat: 'bald'` + `hair` warna sisa rambutnya |

Nama lama tetap jalan dan sekarang memakai gaya di atas: `klimis` K, `acak` L, `cowlick` M, `poniTutup` N, `lepek` O, `jambulH` P, `poni` Q, `gepeng` R. Rambut Pak tua, bos, atau tokoh penting jangan dibuat dari gumpalan bulat; pakai gaya di atas atau gambar yang setara.

**Topi harus seperti topi sungguhan:** alasnya melingkari dahi, bukan menempel di atas kepala; ada bagian yang bisa dikenali (jahitan, kancing, pita, lencana, rusuk); lidahnya punya ketebalan dan sisi bawah yang gelap; ada bayangan di dahi; rambut keluar di sampingnya dan telinganya kelihatan (kecuali helm motor); tampak belakangnya ikut dibuat.

| Topi | Pakai |
|---|---|
| topi bisbol | `h1: 'topiBis', hb: 'topiBisB', topi: '#2f6fc4'`, `lidah` warna lidah, `logo` nama gambar `(p, x, y)` (contoh `logoTetes`) |
| topi pet satpam, polisi, pilot | `h1: 'topiPet', hb: 'topiPetB', topi: '#5b3d28'` |
| peci | `h1: 'peci', hb: 'peci'` + `peci` warna |
| helm proyek | `h1: 'helmP', hb: 'hbP'` + `helmC` warna |
| helm motor | hijau `helm`/`hbO`, hitam `helmM`/`hbM`, putih `helmA`/`hbA`, merah muda `helmB`/`hbB` |

Topi lain (caping, blangkon, kupluk, topi koki): tiru cara `HOOK.topiBis` di `library/10-hair-hats.js`, pakai `bayangTopi()` untuk bayangan di dahi, `sampingTopi()` untuk rambut dan telinga di sampingnya, dan `tengkukTopi()` untuk tampak belakangnya.

`hat: 'hair'`, `'bun'`, dan `'cap'` tetap boleh ditulis; mesin menggantinya sendiri dengan rambut dan topi di atas (gayanya mengikuti `seed`). Untuk tokoh yang mukanya terlihat jelas, pilih gayanya sendiri.

**Menangis:** cukup `expr: 'nangis'`. Mata berkaca-kaca, air mata bening di pipi, tetes dari dagu, dan mulut bergetar digambar otomatis, dengan topi apa pun. `pj: 0..1` = panjang alirannya. Air mata saja untuk ekspresi lain: `f0: 'alir'`. Benda yang dipeluk jangan menutupi mukanya.

**Duduk dengan kaki terlihat:** `sit: 1` + `mid: 'panjangKets'` (celana panjang dan sepatu kets, ada versi duduknya), atau tanpa `mid`. `mid` lain digambar berdiri, jadi sepatunya akan dobel.

**Foto orang di kartu, KTP, atau poster** digambar dari tokohnya sendiri, bukan dari lingkaran: `pasfoto(p, TOKOH, x, y, lebar, tinggi)`. Untuk tekstur benda 3D, di `world.js`: `import { Pen, pasfoto } from './toon.js'`, lalu `cv(600, 700, (c) => pasfoto(new Pen(c), TOKOH, 300, 350, 600, 700))`.

**Benda di tangan:** tulisannya kecil dan muat di labelnya. Kalau tulisannya penting bagi cerita, beri satu gambar dekat dengan benda 3D-nya.

**Tangan dari dekat** tetap bulat seperti tokohnya, dengan lengan baju yang sama. Aksi benda kecil (memutar kunci, menekan tombol) dilihat dari samping supaya jelas apa yang masuk ke mana.

## Merakit orang
Tulis satu objek per tokoh di atas `story.js`, lalu pakai di semua shot dengan `{ ...KAMU, expr: 'kepo', L: 'down' }`. Dengan begitu bajunya tidak pernah berubah di tengah film.
```js
const KAMU = { cloth: '#8a5cf0', pant: '#d99a6c', skin: '#d99a6c', hat: 'none', h1: 'rambut', hb: 'rambutB', rb: 'B', bx: 'mGaris', mid: 'kolor' };
```
| Opsi | Isi |
|---|---|
| `cloth`, `pant`, `skin`, `shoe` | warna. Kulit yang dipakai: `#e8b488 #e2a878 #d99a6c #d8a078 #c98a5e` |
| `hat` | `none` (kepala polos, wajib ditutup `h1` dan `hb`; lihat tabel rambut dan topi di atas), `hijab` (+`scarf`), `bald` (+`hair`). Singkatan yang diganti otomatis: `hair`, `bun` (+`hair` warna), `cap` (+`cap` warna) |
| `h1` depan, `hb` belakang, `h0` di balik kepala, `f0` di muka | nama perlengkapan kepala. Helm: `helm`/`hbO`, `helmM`/`hbM`, `helmA`/`hbA`, `helmB`/`hbB`, `helmP`/`hbP`. Peci: `peci`/`peci` |
| `rb`, `hair` | gaya rambut A-R (tabel di atas, pakai `h1: 'rambut', hb: 'rambutB'`) dan warnanya |
| `bx` | gambar di badan (motif, seragam). `mid` = celana, sarung, sandal |
| `hr`, `hl` | benda di tangan kanan / kiri (kanan = sisi kanan layar kalau tampak depan) |
| `apron`, `coat`, `tie`, `specs: 1`, `beard`, `stache`, `belly: 120` | celemek, jas, dasi, kacamata, janggut, kumis (warna), perut buncit |
| `kuping: 0` | tanpa telinga manusia (hewan, robot) |
| `seed` | bentuk kepala sedikit berbeda tiap angka |

| Opsi gerak | Isi |
|---|---|
| `expr` | nama ekspresi. `open: 0..1` + ekspresi apa pun = mulut terbuka bicara, `mw` melebar |
| `L`, `R` | pose lengan, nama atau larik. `L2`/`R2` + `lk`/`rk` 0..1 = berpindah ke pose kedua |
| `wa`, `wb` | ayun lengan kanan / kiri. `sw` ayun bersama |
| `facing` -1..1, `look` -1..1 | muka dan mata menoleh. Mata dulu, kepala menyusul |
| `headTilt`, `lean` | miring kepala / badan (derajat) |
| `nd` | muka menunduk (0-24): dipakai saat melihat ke bawah |
| `cr` | jongkok sedikit (0-70) untuk ancang-ancang dan mendarat |
| `step` | fase langkah (dari `JL`) |
| `blink`, `sweat: 1` | kedip paksa, keringat |
| `back: true` | tampak belakang |
| `sit: 1`, `tk: 1` | duduk (letaknya di `world.md`, bagian Duduk), tanpa kaki (pengendara motor) |
| `na: 1` | matikan gerak hidup otomatis (kalau badan dikendalikan shot) |

Jalan pintas: `Bk(KAMU)` belakang dengan tangan mengunci, `Dp(KAMU)` depan dengan tangan di belakang dan muka serius.

## Menggambar benda, baju, atau ekspresi baru (`cast.js`)
Kanvas 1000 x 1000. Tengah badan x = 500, telapak y = 975, bahu y ±566, pusat kepala y ±414 dengan jari-jari 118, 1 unit = 2,25 mm.
```js
HOOK.payung   = (p, x, y, s, o) => {...};   // di tangan: (x, y) titik tangan, s = -1 kiri / 1 kanan
HOOK.kaosBola = (p, x, o) => {...};         // di badan (bx) atau kaki (mid). o.back = tampak belakang
HOOK.topiX    = (p, x, hc, o) => {...};     // di kepala: hc = y pusat kepala
FACE.jumawa   = { eye: ['lid', 'lid'], brow: [-7, -9], mouth: 'smirk' };
Object.assign(MP, { dagu: [92, 30, -8, -70, 1] });     // pose: siku dan tangan dari bahu, x menjauh dari badan, y ke bawah
export const robot = (p, o = {}) => {...};  // gambar utuh, dipakai A('robot', {...}, [x, y, z])
```
Mata: `dot small shock happy squeeze lid slit dash spiral none`. Mulut: `smile smileWide smirk frown o O grin laugh wave dash teeth lick`, `-` tanpa mulut. Alis: angka negatif = naik/miring keluar; `[-8, 3]` satu naik satu turun, `null` tanpa alis.

Pena: `p.poly(titik, isi, garis)` (isi `null` = garis saja, garis `0` = tanpa garis), `p.ell(x, y, rx, ry, isi, garis)`, `p.stroke(titik, tebal, warna)`, `p.arc(...)`, `p.dot(x, y, r, warna)`, `p.gradFill(titik, terang, gelap, DEF_LIGHT)`, `p.clip(titik, () => {...})`. Titik: `curve([a], [kontrol], [b], 10)`, `rrect(x0, y0, x1, y1, r)`, `ellPts(x, y, rx, ry, dari, sampai)`, `rotPts(titik, radian, x, y)`. `withT(p, x, y, derajat, sx, sy, () => {...})` memutar sekelompok gambar. `txt(p, 'TEKS', x, y, ukuran, isi, derajat, tebalGaris)`. Warna: `mul('#aabbcc', [0.7, 0.66, 0.74])` menggelapkan, `mix(a, b, t)`.

Aturan gambar supaya menyatu:
1. Garis luar 9-13 unit dengan `INK`, detail dalam 5-8. Benda kecil di tangan pun 9-10.
2. Isi dengan `gradFill` warna terang ke versi gelapnya (`mul(..., [0.62, 0.6, 0.72])`), lalu garis dengan `p.poly(q, null, 11)`.
3. Bentuk sederhana dan terbaca sebagai siluet pada tinggi 200 px. Detail kecil hilang di layar HP.
4. Benda di tangan harus melewati titik tangan (x, y), supaya benar-benar terpegang.
5. Buat juga tampak belakangnya kalau tokohnya pernah membelakangi kamera.

## Orang bersendi: `rig()`
`m()` cocok untuk orang di latar dan pose sederhana. Orang yang berakting, memegang sesuatu, menyender, atau tampil dekat memakai `rig()` dari `director.js`: baju, rambut, topi, dan mukanya sama, tapi pinggul, dada, bahu, siku, lutut, leher, dan matanya bergerak sendiri-sendiri. Contoh jadi: `assets/tests/fixed-story.js`.
```js
const DIAM = { expr: 'santai' }, HP = { expr: 'kepo', tR: [552, 626, 1, 146, 716], hr: 'hpB', headTilt: 7, nd: 15 }, LANGIT = { expr: 'tatapAtas', headTilt: -8, nd: -12, bb: -3 };
act: [rig(s, NANDA, pz(s, [[0, DIAM], [1.2, HP], [3.4, LANGIT, 0.6]]), [0.6, 0.12, -6], 1, { yaw: 0 })]
```
`pz(s, [[0, POSE], [detik, POSE, lama]])` memindahkan pose dengan urutan yang wajar: kepala dulu, lalu badan, tangan paling akhir. Napas, kedip, dan pindah tumpuan jalan sendiri; `hid: 0` mematikannya.

| Isi pose | Arti |
|---|---|
| `tL`, `tR` | `[X, Y, depan, siku ke samping, siku Y]` di kanvas 1000 x 1000. `depan` 1 = lengan di depan badan. Bahu di X 500 +/- 82, Y 566; bibir sekitar 500, 480; tangan lurus ke bawah 604, 712 |
| `px`, `py`, `ba`, `bb` | pinggul geser, pinggul turun, badan berputar dari pinggul, dada membalik. Untuk berdiri santai `bb` berlawanan arah dengan `ba` |
| `headTilt`, `nd`, `gv`, `nk`, `nf` | kepala miring, muka turun/naik, kacamata ikut naik/turun, leher, bahu naik |
| `ikut` 0..1 | kamera bergeser, badannya diam, mata dan mukanya mengikuti kamera |
| `jln`, `ljk`, `lat` | fase langkah, tinggi langkah, arah jalan di layar (-1 kiri, 1 kanan) |
| `lengan: 'pendek'` | kaos lengan pendek (di objek tokohnya) |

Menyender ke mobil, tembok, atau pagar: `rig(s, NANDA, pose, p, 1, { yaw, lk: SENDER, maju: 0.16 })`. `lk` mendorong pinggul, dada, dan kepala ke belakang; `maju` membuatnya digambar di depan benda itu tanpa memindahkan orangnya.

Benda 3D di tangan atau bibir selalu ditempel dengan hitungan, bukan dikira-kira: `titikKartu(p, yaw, X, Y, d, skala, lk)` mengubah titik kanvas jadi titik dunia, dan `bibir(pose)` memberi titik bibirnya (ikut kepala yang menoleh dan miring). `d` = jarak ke depan kartu, minimal 0,03.

### Tangan, lengan, dan muka: aturan wajib
- Tangan kosong = bulatan biasa. Tidak ada telapak terbuka berjari kecuali ceritanya butuh.
- Bawaannya dua tangan lurus ke bawah. Bertolak pinggang hanya untuk marah atau sombong, dan tidak dua shot berturut-turut.
- Tiap shot di atas 3 detik punya kegiatan: melihat HP lalu menatap langit, membetulkan kacamata, memindahkan tumpuan. Gerakannya punya alasan di cerita.
- Lengan yang diangkat digambar di depan baju, dan bahu, lengan baju, siku, lengan bawah, serta tangannya semua terlihat. Siku keluar dari badan, sudutnya minimal 15 derajat. Baju gelap tetap punya garis tepi yang lebih terang.
- Mulut selalu ada. Satu-satunya pengecualian: ada benda di bibir.
- Sedih yang ditahan: `expr: 'jaim', f0: 'airDikit', pj: 0..1` = muka datar dengan satu tetes air mata (`pj` = sejauh mana tetesnya turun). `nangis` untuk tangisan yang memang meledak.
- Gambar dekat tangan: lengannya menyambung ke bahu atau terpotong tepi layar. Tidak pernah berhenti di tengah layar.

### Rambut baru
Tiru `RB.B` di `library/08-hair.js`. `d` = bentuk dasar yang menutup seluruh batok kepala; `l` = daftar gumpal `lok(akarX, akarY, ujungX, ujungY, lebar, lengkung)` yang semua akarnya dekat pusar (0, -140) dan ujungnya mengikuti arah sisiran. Urutannya dari belakang ke depan. Sediakan `depan(f)` dan `blk()`. Poni berhenti di atas alis (y -20 relatif ke pusat kepala). Contoh lain di `library/10-hair-hats.js`. Untuk perempuan: `hat: 'hijab'`, bob, cepol, dan sanggul sudah siap; rambut panjang lain digambar di `h0` (di balik kepala) + `h1` (poni). `tutup: 1` = telinganya tertutup rambut.

## Memeriksa tokoh sebelum dipakai
Kirim lembar pemeran dulu (adegan `potret(...)` di `lain`, lihat `storyboard.md`). Tokoh utama ditunjukkan depan, belakang, dan 2-3 ekspresi, plus pilihan rambut atau motif kalau pemilik film belum memutuskan. Mengubah desain setelah animasi selesai jauh lebih mahal.

Tokoh harus asli. Tidak memakai orang nyata yang masih hidup, maskot, atau karakter milik orang lain. Tokoh Kisalora di pustaka (Freekitiew, Tuan Kembung, kucing iuran, Hihu, dan "Kamu" berkaos garis ungu) boleh jadi contoh cara menggambar, tapi buat tokoh utama sendiri supaya channelnya punya wajah sendiri.
