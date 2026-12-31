# Daftar cek dan jebakan

## Sebelum mengirim storyboard
- [ ] `build.mjs` lolos, semua panel sudah dilihat satu per satu pada ukuran setengah
- [ ] bandingkan 3 panel dengan `assets/reference-images/style-1.jpg`: garis, cahaya, kekayaan latar setara
- [ ] `node tools/render.mjs --periksa-3d` menulis "tidak ada benda low poly", dan tiap benda penting sudah dilihat dari dekat (`hd-3d.md`)
- [ ] semua orang dilihat dari dekat (`characters.md`, aturan wajib): rambut seperti rambut orang (utuh, ada helainya, dua telinga kelihatan, tidak ada tempelan di kepala botak) dan tidak ada yang kembar, topi melingkari dahi dan rambut keluar di sampingnya, kaki orang duduk tidak dobel; `build.mjs` tidak menulis "Rambut kembar"
- [ ] daftar periksa di `storyboard.md`
- [ ] 3-6 shot istimewa sudah dipilih, dibandingkan dengan `assets/reference-images/special-shots.jpg`, dan muka tokohnya tetap paling terang

## Gerbang mutu: `tools/qc.py`
| Perintah | Guna |
|---|---|
| `python3 tools/qc.py --cepat` | sambil bekerja: pose, tabrakan, low poly. Tanpa lembar gambar |
| `python3 tools/qc.py` | sebelum membungkus: semua frame, ditambah lembar gambar tajam tanpa blur gerak, dengan potongan dekat muka dan tangan |
| `python3 tools/qc.py --teliti` | sama, gambarnya dari ukuran penuh |
| `python3 tools/qc.py --status` | apa yang masih kurang |
| `node tools/collide.mjs 1` | hanya tabrakan 2D dan 3D, semua frame |

Yang dihitung sendiri oleh mesin:
| Temuan | Artinya | Obatnya |
|---|---|---|
| `mulut` | ekspresi tanpa mulut padahal tidak ada benda di bibir | ganti ekspresinya; ekspresi tanpa mulut baru dipakai sesudah bendanya sampai di bibir |
| `miring` | seluruh badan diputar sebagai satu lembar | `rig()`: geser pinggul, balikkan dada, tekuk lutut |
| `siku` | lengan bawah menutupi lengan baju | geser siku ke luar (angka ke-4 di `tL`/`tR` sekitar 140-180) |
| `jangkauan` | tangan terlalu jauh dari bahu | dekatkan bendanya atau geser badannya |
| `diam` | pose sama persis lebih dari 4 detik | ganti tumpuan, tangan, arah pandang, atau pecah jadi dua shot |
| `tabrak` | benda 3D menembus kartu orang | mundurkan orangnya. Kalau memang menempel (menyender), pakai `lk` dan `maju` |
| `kaki` | telapak terpotong lantai lebih dari 3 cm | y orang = tinggi lantai tempat ia berdiri |
| `kamera` | kamera di dalam atau menempel pada benda | pindahkan kameranya |
| `LOW POLY` | lengkungnya bersegi 2 piksel atau lebih | `hd-3d.md`, bagian Pemeriksa otomatis |
| `BENDA KOTAK` | properti buatanmu tampil besar tetapi hanya bidang datar | buat ulang dengan `halus()`, `bubut()`, atau `mobilHD()`. Kalau aslinya memang kotak, beri alasan |

Temuan yang memang wajar ditulis alasannya di `qc.json`, per shot: `{ "tabrak": { "3B:kursiA": "duduk di kursi" }, "kamera": { "7A": "makro tombol" }, "diam": { "5A": "waktu berhenti" } }`. Khusus `kotak`, kuncinya nama properti: `"kotak": { "lemari": "lemari kayu memang kotak" }`. Alasan ditulis sesudah framenya dilihat pada ukuran penuh, bukan untuk membuat pemeriksanya diam.

Yang TIDAK bisa dihitung mesin, jadi wajib dilihat di lembar gambar dan ditulis di `check/review.md` per shot:
- **Tangan:** menyambung ke bahu, tidak melayang; tangan kosong bulat biasa; tangan yang memegang benar-benar menyentuh bendanya.
- **Lengan yang terangkat:** kelihatan di depan baju, dari bahu, lengan baju, siku, sampai tangan. Warnanya terbaca di atas baju.
- **Benda kecil** (rokok, gelang, gantungan, HP, sendok): menempel di titik pegangnya, tidak melayang, tidak menembus badan, tidak tertutup badan.
- **Api, asap, cahaya, percikan:** ada di depan orangnya kalau memang di depan.
- **Muka:** mulut ada, emosinya sesuai cerita dan tidak berlebihan.
- **Terang gelap:** tidak ada bagian putih menyala, badan gelap separuh, atau hitam di atas hitam.
- **Latar:** tidak ada bidang kosong berwarna aneh, dan tidak ada benda yang tidak bisa dijelaskan. Kalau kamu sendiri tidak tahu itu benda apa, penonton juga tidak.
- **Tulisan:** ejaan dan bahasanya benar, tidak terbalik.
- **Pantulan:** terbalik ke bawah, tepat di bawah orangnya.

## Sebelum membungkus ZIP
**`python3 tools/qc.py --status` menulis "QC lolos".** Sesudah itu:
0. **3D HD.** `node tools/render.mjs --periksa-3d` bersih. Benda baru yang ditambahkan sesudah storyboard juga dilihat dari dekat.
1. **Gerak.** Render kecil seluruh film, jalankan `motion.py`. `beku` harus kosong. Setiap `lonjakan` harus bisa dijelaskan (sentakan kamera, tulisan muncul, lampu menyala). `loop` harus sebanding dengan tetangganya.
2. **Lihat urutannya.** `sheet.py` untuk tiap adegan padat, langkah 2-3 frame: kaki tidak meluncur, tangan tetap memegang, pose tidak loncat, orang tidak saling tembus.
3. **Sambungan shot.** Lihat 4 frame sebelum dan 6 frame sesudah setiap potongan.
4. **Shot istimewa.** Lihat 8 frame berurutan dari tiap shot yang memakai `mutu`: pantulannya diam mengikuti lantai, tidak berkedip, subtitle di atasnya tetap terbaca.
5. **Suara.** Ukuran dari `mix.py`; bunyi jatuh di frame kontaknya; VO tetap terdengar jelas di bagian ramai.
6. **Subtitle.** Lihat 6-8 frame bersubtitle pada ukuran penuh: ejaan, letak, tidak menutupi muka.
7. **Paket.** `python3 tools/pack.py --uji` harus menulis "paket jalan dari folder kosong".

Laporkan apa adanya: apa yang dicek, apa yang belum bisa dicek di sini (misalnya kecepatan di laptop pemilik film).

## Jebakan yang pernah terjadi
| Gejala | Sebab dan obat |
|---|---|
| Awan atau orang loncat di titik loop | ada nilai yang ikut `f`, bukan `s`. Pakai `loop` di `film({...})` dan tulis shot pertama sebagai fungsi `s` |
| Kepala botak dari belakang | `hat: 'none'` tanpa `hb` |
| Tangan melayang dari setang, sekop, gelas | posisi dikira-kira. Pakai `naik()`, atau hitung titik tangan lalu tulis pose larik |
| Orang gepeng | kamera menukik lebih dari 45 derajat |
| Muka gelap | tokoh di bayangan gedung (geser `az` atau posisinya) atau `kx` terlalu kecil |
| Kulit abu-abu di malam hari | tidak ada lampu hangat di depannya: tambahkan `lampuMuka(x, z)` ke `titik` |
| Lantai basah tapi tidak memantul | kamera terlalu tinggi, `genang` terlalu kecil, atau lantainya buatan sendiri tanpa `userData.lantai` |
| Gambar pucat seperti berkabut | `mutu.sinar` atau `fogD` terlalu besar |
| Gambar kabur saat fokus berpindah | tambahkan `bl: 1` di adegannya |
| Orang atau kendaraan yang dikejar kamera ikut kabur | ada `bl` di adegannya. Hapus; `bl` hanya untuk kamera yang diam |
| Mobil siang hari memantulkan warna polos | isi `light.potret` dengan titik di dekat mobilnya |
| Aspal atau bata berbintik putih, atau ada pita bergaris di tempat teduh | peta kasar (`_r.jpg`) buatan sendiri terlalu licin. Buat lewat `textures.py`: paling licin 0,42, dan untuk bahan berbutir kontrasnya 0,075 |
| Pinggir benda seperti stiker | `light.rim` terlalu besar, turunkan ke 0,3-0,8 |
| Bayangan patah di tepi | `light.bay` terlalu kecil atau `sh` jauh dari adegan |
| Semua buram | `foc` bukan di tokoh, atau `ap` terlalu besar untuk shot lebar |
| Balon atau tulisan bunyi terpotong | di luar bingkai: setengah lebar 0,21 d, setengah tinggi 0,38 d dari titik lihat |
| Tulisan bunyi tidak kelihatan | di belakang benda lain; majukan z atau naikkan |
| Render lambat sekali | nilai gerak tidak dibulatkan `q()`, atau benda baru tidak di-`gab()` |
| Badan bergetar sendiri | gerak otomatis bertabrakan dengan gerak shot: beri `na: 1` |
| Pose salah nama diam-diam jadi aneh | jalankan `build.mjs`; ia menyebut nama terdekat |
| Efek suara menutupi kata | `ruang([...])`, bukan mengecilkan seluruh efek |
| Kedip layar | jangan lebih dari 3 kilat per detik |
| `rm` dengan bintang ditolak | tulis ke folder baru, atau sebut nama folder lengkapnya |
| Seluruh badan miring seperti papan | `roll`/`lean` pada kartu. Pakai `rig()`: pinggul, dada, kepala, dan lutut bergerak sendiri-sendiri |
| Badan ikut berputar waktu kamera bergeser | beri `ikut: 1` di pose `rig()`: badannya diam, mata dan mukanya yang mengikuti kamera |
| Lengan yang diangkat tertutup baju, atau lengan bawah di belakang lengan baju | angka ke-3 di `tL`/`tR` harus 1. Lengan buatan sendiri wajib lewat `lenganDepan()`; urutannya kulit atas, lengan baju, lengan bawah, siku, tangan, benda, ujung jari |
| Pose seperti mengangkat ketiak | dua tangan bertolak atau siku terlalu tinggi. Bawaannya tangan lurus ke bawah, lalu satu tangan yang berakting |
| Orang ditembus benda yang disenderi | badan miring ke belakang lewat `lk: SENDER`, urutan gambarnya dimajukan dengan `maju: 0.16`, lalu `collide.mjs` di semua frame shot itu |
| Tangan dan benda melayang di gambar dekat | gambar dekat tetap butuh lengan yang menyambung ke bahu atau terpotong tepi layar |
| Rokok, sedotan, atau sendok lepas dari bibir | titiknya dikira-kira. Pakai `bibir(o)` lalu `titikKartu()`, dan `expr: 'bendaDiBibir'` hanya selama bendanya di bibir |
| Liontin atau gantungan menembus badan | titik gantungnya di ujung jari (`titikKartu` dengan d 0,05 ke atas), ayunannya ke depan, `jariJepit` di depan rantainya |
| Api, asap, atau cahaya hilang di balik orang | kartunya digambar sebelum orangnya. `order` 6 ke atas |
| Telapak sepatu hilang garis bawahnya | kartu tepat di lantai. Mesin mengangkatnya 3 cm; jangan diturunkan lagi |
| Separuh gambar gelap atau tertutup | kamera di dalam pembatas jalan, dinding, atau mobil |
| Pantulan di genangan terasa tidak terbalik | kameranya yang diputar 180 derajat. Kamera tetap tegak, pantulannya yang terbalik |
| Tangis berlebihan | untuk sedih yang ditahan pakai `expr: 'jaim'` dan satu tetes air mata |
| Tokoh berdiri diam di bagian lagu atau jeda | isi dengan kegiatan yang menyambung cerita: berjalan, membuka pintu, menoleh, melihat HP |
| Kalimat di layar HP, tombol, atau papan salah | baca semua tulisan keras-keras. Tombol dan antarmuka mengikuti benda aslinya (tombol mobil bertulisan ENGINE START) |

## Masukan pemilik film yang jadi aturan tetap
- Cacat yang dilaporkan sekali dicari di semua shot (`SKILL.md`, "Kalau pemilik film melaporkan cacat").
- Tidak perlu pratinjau 15 fps. QC memakai gambar diam, lalu langsung versi 30 fps.
- Tangan kosong bulat biasa. Tangan bawaan lurus ke bawah, bukan bertolak pinggang, dan tidak satu pose terus.
- Kamera bergeser, badan tokoh boleh diam; matanya yang mengikuti.
- Benda 2D tidak boleh menembus atau ditembus benda 3D di frame mana pun.
- Storyboard dulu, tunggu setuju, baru animasi.
- VO tidak diubah.
- Tokoh tetap gambar datar; yang dibuat kaya adalah dunianya.
- Satu video bersubtitle. Tidak perlu versi tanpa subtitle.
- Yang dikirim: ZIP render, thumbnail, judul Shorts, caption. Render penuh dikerjakan di laptop pemilik film, karena di awan tanpa GPU makan waktu berjam-jam. Kalau kamu memang bekerja di laptopnya, render langsung di sana dan sebutkan lokasi videonya.
- Gambar harus sempat dibaca: minimal 2 detik, ada jeda setelah punchline.
- Tokoh tanpa hidung, di semua film.
- Kamera dinamis untuk cerita yang cepat; gerakan harus halus.
- Cerita di jalan dan tempat umum perlu warga di latar.
- Caption sederhana, tanpa emoji.
