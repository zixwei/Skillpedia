# Gaya: apa yang membuat filmnya terlihat seperti ini

Tokoh kartun datar bergaris tebal, berdiri di dunia 3D bertekstur yang disinari matahari sungguhan. Kontras itulah gayanya: orangnya gambar, dunianya nyata. Kalau tokohnya ikut jadi 3D, atau dunianya jadi datar dan bergaris hitam, gayanya hilang.

Lihat gambar acuan sebelum mulai: `assets/reference-images/style-1.jpg` dan `style-2.jpg` (24 frame dari film contoh), `special-shots.jpg` (lantai basah, malam menyala, lantai mengilap), `locations.jpg` (kampung dan ruangan), `lighting.jpg`, `expressions.jpg`, `pose.jpg`, `accessories-1.jpg` dan `-2`, `drawings-1.jpg` sampai `-3`, `props.jpg`, `textures.jpg`. Setelah merender, bandingkan hasilmu dengan gambar itu berdampingan.

## Angka yang mengunci gaya (sudah tertanam di mesin, jangan diubah per film)

| Bagian | Nilai |
|---|---|
| Video | 1080 x 1920, 30 fps, panjang = VO |
| Garis tokoh | hanya di tokoh dan tulisan: garis luar 7 unit warna `#1f1422`, garis dalam `#241726` tebal 8-13 |
| Volume tokoh | sisi jauh dari matahari digelapkan ungu `#6a4a8a` 80% (multiply), tepi arah matahari disinari `#8a7a50` 42% (color dodge) |
| Dunia | tanpa garis hitam. Bahan bertekstur + normal map + peta kasar, bekas pakai halus di benda polos, langit berawan memantul di benda mengilap, bayangan lembut, sudut-sudut menggelap halus (AO), cahaya tepi tipis dari arah matahari |
| Cahaya | matahari terarah + cahaya langit, preset di `lighting.js` |
| Lensa | fov 42, latar buram, gerak cepat menyisakan motion blur |
| Warna akhir | film tonemap (ACES), saturasi 1,06, kontras 0,35, tepi gelap 0,3 |
| Ketajaman | video akhir dihitung 1620 x 2880, lalu diperkecil ke 1080 x 1920 dan detail halusnya dipertajam |

## Tokoh
- Kepala besar bulat telur tanpa hidung, mata titik atau bulat putih, tangan dan kaki seperti selang. Tinggi 1,6 m, kepala sepertiga badan.
- Satu tokoh = satu warna baju utama yang tidak dipakai tokoh lain, supaya penonton langsung mengenalinya dari jauh. Baju pakai motif (garis, kawung, daun, kotak, bola-bola), bukan tulisan.
- Rambut tokoh utama selalu dari pustaka `rambut` (rb A-D) atau digambar dengan cara yang sama: massa menutup seluruh batok kepala, gumpalan searah dari pusar, sampai cambang dan tengkuk. Rambut yang cuma jambul di tengah terlihat jelek dan pernah ditolak.
- Alis harus selalu terlihat; di situlah ekspresinya.
- Tokoh lain boleh lebih sederhana (`hat: 'hair' | 'cap' | 'hijab' | 'bald'`), tapi pakaiannya bercerita: seragam, sarung, handuk di leher, gelas di tangan.

## Dunia
- Ukuran nyata dalam meter. Motor 1,1 m tingginya, mobil 1,7 m, pintu 2 m. Benda yang skalanya salah langsung terasa.
- Semua benda napak: alas di y = 0 (jalan) atau 0,12 (trotoar), orang di trotoar y = 0,12.
- Warna dunia agak kusam dan alami, warna tokoh lebih jenuh. Mata penonton jadi selalu ke tokoh.
- Lelucon kecil ditaruh di benda: plat nomor (`B 3 NGONG`), papan nama toko, papan bus (`KOTA JAYA - PUTAR BALIK`), pesan di papan proyek.
- Tidak ada merek asli, logo, atau tokoh milik orang lain.

## Komposisi 9:16
- Setiap gambar punya tiga lapis: sesuatu di depan yang buram (daun, papan, bahu orang, kap mobil), subjek yang tajam, latar yang dalam sampai ujung jalan dan langit. Latar kosong terlihat murahan.
- Layar sempit: pada jarak d meter, fov 42 hanya memuat lebar 0,43 d dan tinggi 0,77 d. Susun orang ke belakang, bukan berjajar ke samping.
- Dua shot berurutan tidak boleh punya ukuran DAN sudut yang sama.
- Muka dan lelucon di luar daerah subtitle (y 0,69-0,82). Kalau tidak bisa, pindahkan subtitlenya untuk baris itu.

## Kamera dan tempo
- Satu gambar bertahan minimal 2 detik supaya sempat dibaca, kecuali satu deret cepat per film. Rinciannya di `camera-motion.md`, bagian Tempo.
- Selalu ada yang bergerak: kamera, tokoh, atau keduanya.
- Gerak kamera punya alasan: menyentak dekat di kata kunci, mundur untuk mengungkap, naik seperti drone untuk skala, terkunci diam supaya perubahan terlihat.
- Tidak ada tokoh yang beku. Orang diam pun bernapas, berkedip, memindah tumpuan (otomatis lewat `m()`).

## Bahan dan cahaya tepi
Lihat `assets/reference-images/materials.jpg` (kiri tanpa, kanan dengan). Ketiganya menyala sendiri; yang di bawah ini hanya untuk menyetelnya.

- **Peta kasar.** Tiap tekstur punya pasangan `nama_r.jpg`: muka batu aspal lebih licin dari sela-selanya, noda oli mengilap, karat kusam, tiap papan kayu beda. Angka kekasaran di `S(...)` tetap berarti rata-ratanya.
- **Bekas pakai.** Benda polos (cat, plastik, logam, karet) punya usapan, debu tipis, baret halus, dan sidik jari. Baru kelihatan waktu kena kilau, jadi jangan heran kalau di tempat datar tidak tampak. Barang baru dari toko atau porselen bersih: `S('', warna, r, { gosok: 0 })`. Barang tua: `{ gosok: 1 }`.
- **Cahaya tepi.** Garis terang tipis di pinggir benda 3D yang di belakangnya kosong atau jauh, supaya benda gelap tidak menyatu dengan latar. Datang dari arah matahari, paling kuat kalau mataharinya di belakang benda. Tokoh 2D punya cahaya tepinya sendiri.

| Kunci `light` | Arti | Kisaran |
|---|---|---|
| `rim` | kuat cahaya tepi | siang 0,3-0,5, sore 0,6-1, malam 0,8-1,3. Di atas 1,5 bendanya seperti stiker. 0 = mati |
| `rimC` | warnanya. Bawaan warna matahari | malam: warna neon terdekat bagus |
| `rimW` | lebarnya | bawaan 12 |
| `rimA` | `[x, y]` arah datangnya di layar, misalnya `[-1, 0.4]` dari kiri atas | bawaan arah matahari |
| `potret` | `[x, y, z]` titik di dekat mobil atau benda mengilap. Bodinya lalu memantulkan jalan, pohon, dan gedung yang sebenarnya, bukan langit polos | tinggi 1,2-1,8 m, 2-3 m dari bendanya |

`potret` wajib untuk close-up mobil, motor, helm, dan logam di siang hari. Shot dengan `mutu` sudah memakainya sendiri; isi `potret` di sana hanya kalau pantulannya ingin diambil dari titik lain. Benda yang berdiri di titik itu (jarak di bawah 2,6 m) tidak ikut terpotret, jadi bodinya tidak memantulkan dirinya sendiri. Benda lain yang mengganggu: `grup.userData.tanpaPotret = true`.

## Shot istimewa: lantai memantul, udara bercahaya, lampu berpendar
Lihat `assets/reference-images/special-shots.jpg`. Dunia terlihat jauh lebih mahal kalau lantainya memantulkan bangunan dan langit, sinar matahari kelihatan di udara, dan lampu berpendar. Semua itu menyala lewat satu kunci `mutu` di `light`. Tanpa `mutu`, gambarnya persis gaya dasar.

**Pakai di 3-6 shot saja:** pembuka, puncak cerita, malam hari, perpindahan tempat. Kalau dipakai di semua shot, efeknya jadi biasa dan render-nya kira-kira dua kali lebih lama.

| Preset | Suasana | Syarat supaya bagus |
|---|---|---|
| `SORE_BASAH` | sore habis hujan, kilau panjang di jalan | kamera rendah (y 0,5-0,8), menghadap matahari |
| `PAGI_BASAH` | pagi berkabut, genangan memantulkan langit | jalan terbuka, ada benda berwarna di belakang |
| `HUJAN` | sedang hujan | pasangkan dengan properti hujan (contoh `hujan` di templat) |
| `MALAM_NEON` | malam, toko menyala dan terpantul | `world.malam` 1,3-1,6, 2-3 `titik` lampu berwarna, dan `lampuMuka(x, z)` |
| `DALAM_KILAP` | ruangan dengan lantai mengilap | set `ruangan`, kamera setinggi pinggang atau lebih rendah |

```js
light: SORE_BASAH
light: { ...MALAM_NEON, titik: [{ c: '#ffb060', i: 26, p: [3.4, 2.2, -5.2], d: 11 }, { c: '#5ad0ff', i: 22, p: [-11, 3.2, -8.5], d: 13 }, lampuMuka(-1.2, 2.2)] }, world: { p: LOK, malam: 1.6 }
```

| Kunci `mutu` | Arti | Kisaran |
|---|---|---|
| `basah` | lantai jadi gelap dan mengilap | 0-1 |
| `genang` | luas genangan yang memantul seperti cermin | 0-1; 0,5 pecah-pecah, 0,9 hampir penuh |
| `geser` | `[x, z]` memindahkan letak genangan, supaya jatuh tepat di depan tokoh | meter |
| `licin` | lantai ubin mengilap di dalam ruangan | 0-1 |
| `sinar` | sinar matahari yang kelihatan di udara | 0-2; di atas 1,5 gambar jadi berkabut |
| `pendar` | cahaya melebar di sekitar benda terang | 0-2 |
| `neon` | terang papan toko dan etalase | siang 0-1, malam 2,5-4 |
| `env` | pantulan sekitar di mobil dan logam | 0,8-1,4 |
| `lantai` | tinggi lantai yang memantul, paling banyak dua | bawaan `[0, 0.12]`, ruangan `[0]` |

Supaya hasilnya bagus:
- **Kamera rendah.** Pantulan baru terasa kalau lantainya mengisi sepertiga bawah gambar. Dari atas hampir tidak kelihatan.
- **Harus ada yang dipantulkan:** papan toko, lampu, baju berwarna, langit jingga. Lantai basah di depan tembok polos tidak menambah apa-apa.
- **Muka tetap paling terang.** Efek ini untuk dunianya. Kalau muka kalah terang, tambah `lampuMuka` atau naikkan `kx`.
- **Subtitle jatuh di atas lantai.** Kalau pantulannya terlalu ramai di belakang tulisan, kecilkan `genang` atau pakai `geser`.
- **Basah harus ada alasannya di cerita:** habis hujan, subuh, jalan disiram. Shot berikutnya di tempat yang sama ikut basah.

## Tulisan
- Subtitle: Lilita One kapital, putih, kata kunci kuning `#FFD92E`, garis `#14101c`, muncul memantul.
- Tulisan bunyi di dunia (TIN!, KLIK!): Lilita, `#ffd23a`, `#ffffff`, atau `#ff6a4a`. Satu per kejadian, sebentar saja.
- Balon ucapan: Fredoka, putih bergaris, kata yang sedang diucapkan merah `#e2303a`. Badan dan ekor harus satu garis (satu path), jangan menempelkan segitiga. Teks panjang dipecah dengan \n; kalau tetap satu baris, hurufnya mengecil sendiri.

## Yang pernah ditolak (jangan diulang)
- Gerakan kaku, pose berubah tanpa ancang-ancang, tokoh diam seperti stiker.
- Rambut cuma di tengah kepala, kaos bertulisan, kumis atau poni yang menutupi ekspresi.
- Benda melayang atau salah ukuran, tangan tidak menyentuh yang dipegang.
- Kameo atau efek aneh yang dipaksakan padahal tidak ada di cerita. Tidak ada warna psikedelik.
- Lelucon yang penonton tidak akan paham dari gambarnya. Tes: kalau suaranya dimatikan, apakah masih terbaca?
- Momen puncak yang lewat begitu saja. Dikerubungi orang harus terasa: rapat, bertambah satu per satu, kamera ikut terdesak.
- Gambar yang diganti terlalu cepat sampai penonton tidak sempat paham apa yang lucu.
- Kembali ke gaya film-film awal: dunia bergaris hitam dengan cahaya datar.
