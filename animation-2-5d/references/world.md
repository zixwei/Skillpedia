# Dunia: lokasi dan properti 3D

**Semua benda harus HD sejak awal. Baca `hd-3d.md` dulu**; berkas ini menjelaskan lokasi dan alat dasarnya.

Isi: [Set siap pakai](#set-siap-pakai) · [Properti](#properti-siap-pakai) · [Alat](#alat-membuat-benda) · [Benda baru](#benda-baru) · [Lokasi baru](#lokasi-baru) · [Aturan napak](#aturan-napak-dan-skala)

Satuan meter. x ke kanan, y ke atas, z ke arah kamera. Jalan y = 0, trotoar y = 0,12.

## Set siap pakai
Dipanggil dari `bangun()` di `web/world.js`:

| Set | Isi |
|---|---|
| `jalan(A)` | jalan raya memanjang z (x -10,2..-3,2), trotoar kanan x -3..5,4, trotoar kiri x -13,2..-10,4. `{ lubang: true }` menyisakan lubang di (0, 0) |
| `kota(A)` | ruko dua sisi (muka toko kanan x 5,4, kiri x -13,2), ujung jalan, gedung, gunung, pohon, tiang listrik, pot |
| `lubangGalian(A)` | lubang 3,8 x 3 m sedalam 1,7 m, gundukan, pipa |
| `alatProyek(A)` | kerucut, penghalang, rambu, pita, ekskavator, pipa, gorong-gorong, sekop, lampu kerja |
| `kendaraan(A)` | motor, mobil, bus, van, angkot, antrean |
| `perabotJalan(A)` | gerobak kopi, bangku, kardus, lampu lalu lintas |
| `latarDepan(A)` | semak pembingkai, rumput, lubang kecil, bekas ban, gelombang |
| `kampung(A, { x, z, jalan })` | gang kampung memanjang z: jalan semen x -1,7..1,7 (`jalan: 'tanah'` untuk jalan tanah), selokan, rumah bergenteng di dua sisi (muka x ±4,2), teras, pot, pagar, jemuran, pos ronda di kanan z -13, kelapa, gunung. `world.malam` menyalakan lampu teras |
| `ruangan(A, { x, z, cat })` | ruang 6 x 5 m, tinggi 2,9 m: tegel, tiga dinding, jendela di kiri tempat matahari masuk, lemari, jam, kalender, lampu gantung. Kamera di sisi +z sampai z + 4. Pakai cahaya `DALAM` |

Lihat `assets/reference-images/locations.jpg` untuk `kampung` dan `ruangan`, `style-1.jpg` untuk jalan kota. Satu film boleh memakai beberapa lokasi; beri jarak supaya tidak bertumpuk: `kampung(A); ruangan(A, { x: 60 })`, lalu posisi tokoh, kamera, `foc`, dan `sh` di ruangan ditambah 60.

Titik yang enak di jalan kota: orang berjalan di trotoar kanan x 0,2-1,2 sepanjang z; warung di x 3,3 z -11; penyeberang di x -4..-9. Pohon ada di x 4 (z -4,6; 5,6; -14; -24) dan x -11,7. Jauhi kamera dari situ.

## Properti siap pakai
Lihat `assets/reference-images/props.jpg`. Tampilkan lewat `world.p`. Semua kendaraan menghadap +z; r: [0, Math.PI, 0] berbalik.

`con0..con5` kerucut · `bar0..bar3` penghalang · `rambu`, `rambu2` papan · `pita` · `eks` ekskavator · `pipa` · `gorong` · `sekopG` · `lampuK` · `motorA` merah, `motorO` biru, `motorC`, `motorD`, `motorE` · `mobilA..mobilH` (A, D, F, H pintunya bisa terbuka) · `bus` · `van` · `angkot` · `gerobak` · `bangku` · `kardusG` · `apil` · `daun1`, `daun2` (berbunga), `daun3`, `rumputD` · `lubangK` · `rem` bekas ban

Dari `ruangan()`: `meja` (daun meja y 0,745) · `kursiK0..kursiK3` (dudukan y 0,47) · `sofa` (dudukan y 0,45) · `tv` (`world.tv` 0-1,5 menyala) · `kulkas` · `kasur`. Bisa dipakai di luar ruangan juga asal set-nya dipanggil.

**Duduk.** Tokoh `sit: 1`, y = tinggi lantai - 0,085 (telapaknya jadi napak), z 8-12 cm di depan tepi depan dudukan. Contoh: `kursiK0` di z -0,42 maka tokoh di z -0,12; `sofa` di z -1,7 maka tokoh di z -1,26; `bangku` di z -1,55 maka tokoh di z -1,3. Meja ditaruh 0,5-0,7 m di depan tokohnya.

Satu nama = satu benda. Butuh dua gerobak? Buat dua grup (`pr('gerobak2')`) atau pakai `ant` untuk kendaraan.

## Alat membuat benda
Ambil dari `A`: `const { S, cat, baja, kaca, krom, karet, hitam, add, bx, cy, sp, tor, prof, pl, papan, plat, cv, G, gab, pr, roda, kartu, pohon, semak, rumput, palem, gunduk, batu, lantai, jendela, tiang, kabel, PI, rnd } = A;`

| Alat | Guna |
|---|---|
| `S(tekstur, warna, kekasaran, { ns, m, em, ei, tr, ds, gosok, rs })` | bahan. Tekstur: `aspal tanah paving plester beton genteng seng kayu rumput kulit` atau `''` polos. Warna mengalikan tekstur (putih = asli). `m` logam, `em`/`ei` menyala, `tr` tembus pandang, `gosok` 0-1 bekas pakai di benda polos (bawaan 0,5), `rs: 0` tanpa peta kasar |
| `cat(warna)`, `baja(warna)`, `kaca`, `krom`, `karet`, `hitam` | bahan jadi |
| `bx(l, t, d, meterPerUbin, sudutBulat)` | kotak; tepinya otomatis sedikit bulat, beri 0,01-0,05 kalau mau lebih empuk |
| `cy(rAtas, rBawah, t)`, `sp(r)`, `tor(r, tebal)`, `pl(l, t)` | tabung, bola, cincin, bidang |
| `prof([[z, y], ...], lebar, sudut)` | siluet samping yang ditebalkan: sofa, atap, papan. Sudutnya ditumpulkan sendiri. Untuk bodi kendaraan dan mesin tambahkan `, [], 2, empuk` (jari-jari sudut 0,1-0,2) |
| `lembutkan(geometri)` | menghaluskan hasil `ExtrudeGeometry` buatan sendiri |
| `halus`, `bubut`, `tabung`, `dahan` | benda lengkung dan makhluk hidup, di `smooth-tools.js` (lihat `hd-3d.md`) |
| `papan('TEKS\nBARIS 2', px, px, latar, huruf, ukuran, { tepi, strip })` | bahan papan nama |
| `cv(px, px, (g) => {...})` | tekstur gambar sendiri: poster, kemasan, layar, kalender |
| `add(bentuk, bahan, x, y, z, grup, [rx, ry, rz])` | taruh |
| `G(x, y, z, grup)` | grup biasa (selalu tampil) · `pr('nama')` grup properti (tampil lewat world.p) |
| `gab(grup)` | gabungkan bagian diam supaya cepat. Panggil sebelum menambah bagian yang bergerak atau bertulisan |
| `tiap((s) => {...})` | dijalankan tiap frame dengan isi `world` |

## Benda baru
```js
const g = pr('meja');
add(bx(1.2, 0.05, 0.6, 1.2, 0.012), S('kayu', '#f0d0a8'), 0, 0.72, 0, g);                       // daun meja
for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.06, 0.7, 0.06, 1), S('kayu', '#d8b080'), a * 0.52, 0.35, b * 0.24, g);
gab(g);
const s = add(pl(0.5, 0.2), papan('TUTUP', 512, 200, '#c9342c', '#fff3d6', 120), 0, 0.5, 0.31, g);  // tulisan sesudah gab
```
Bagian yang bergerak: simpan grupnya, lalu putar di `tiap((s) => { daun.rotation.y = s.pintuRumah || 0; })`.

Supaya tidak terlihat seperti kotak mainan: sudut dibulatkan, minimal dua bahan, sedikit perbedaan warna antarbagian, dan satu detail yang bercerita (tutup panci, stiker, kabel, noda).

## Lokasi baru
Yang membuat lokasi terasa kaya di film contoh, urut dari paling penting:
1. **Tanah bertekstur** dengan batas yang jelas: `lantai(x0, x1, z0, z1, bahan, meterPerUbin, y)`, kanstin, selokan, rumput di celah.
2. **Dinding dan atap bertekstur** dengan jendela, kusen, talang, papan: `jendela(grup, x, y, z, l, t)`, `S('plester', warna)`, `S('genteng')`, `S('seng', warna)`.
3. **Kedalaman**: deretan benda sampai 40-90 m, lalu kabut. Jangan berhenti di dinding polos 5 m di belakang tokoh.
4. **Tumbuhan**: `pohon(x, z, skala, benih)`, `semak`, `rumput([[x, z, ukuran], ...])`, `palem` (hanya untuk kejauhan), dan `kelapa(A, x, z, skala, benih)` dari `world-sets.js` untuk yang terlihat jelas.
5. **Benda kecil yang masuk akal**: pot, kursi plastik, jemuran, galon, kabel.

Contoh yang bisa dibongkar: fungsi `kampung()` dan `ruangan()` di akhir `web/world-sets.js`. Salin salah satunya ke `world.js` milik film, ganti isinya (jadi sawah, pasar, kantor, kelas, dapur), dan pertahankan urutan di atas.

Setelah jadi, render dari tiga sudut dan bandingkan dengan `assets/reference-images/style-1.jpg`: sama kayanya atau belum?

Tekstur baru: tulis di `tools/textures.py` dengan cara yang sama (bisa diulang tanpa sambungan, warna + normal map 1024 px + peta kasar `nama_r.jpg` 512 px, paling licin 0,42; ketiganya wajib ada, kalau tidak filmnya gagal dimuat), lalu tambahkan ke daftar `N` (`namaBahan: 'nama-berkas'`) di `world-tools.js` milik proyek.

## Aturan napak dan skala
- Titik terendah benda tepat di permukaan. Cek dari samping, setinggi lantai.
- Orang 1,6 m. Tinggi duduk 0,45 m, meja 0,72 m, pintu 2 m, langit-langit 2,8 m, plafon mobil 1,6 m.
- Tangan yang memegang harus menyentuh: hitung dari posisi benda, bukan dikira-kira. Untuk motor pakai `naik()`.
- Kamera jangan menembus dinding, pohon, atau atap; cek jalur geraknya di 3-4 titik.
- Tulisan di belakang benda akan terbalik kalau grupnya dicerminkan. Baca semua papan di hasil render.
