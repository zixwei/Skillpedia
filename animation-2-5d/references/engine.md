# Mesin: cara kerja dan isi satu adegan

Isi: [Berkas](#berkas) · [Satu adegan](#satu-adegan) · [Kartu](#kartu-tokoh-dan-gambar) · [Dunia per frame](#dunia-per-frame) · [Cahaya](#cahaya) · [Mesin film](#mesin-film) · [Perintah render](#perintah-render) · [Batas](#batas-dan-jebakan)

Semua fungsi murni dari nomor frame: frame yang sama menghasilkan gambar yang sama, di urutan mana pun (selisih satu-dua tingkat warna di pantulan mobil wajar). Jangan memakai `Math.random`, `Date`, atau menyimpan keadaan antar-frame. Untuk acak pakai `rn(i, k)`.

## Berkas
| Berkas | Isi | Diubah per film? |
|---|---|---|
| `web/story.js` | waktu shot, tokoh, adegan | ya, inti film |
| `web/world.js` | set yang dipakai + properti dan lokasi khusus | ya |
| `main-character.js` | tokoh utama: `UTAMA`, `PROFIL`, dan gambarnya (`main-character.md`) | ya, sekali per channel |
| `cast.js` | gambar 2D khusus film: pakaian, benda, ekspresi | ya |
| `audio.py`, `subs.txt`, `thumb.json`, `board.json`, `script.txt` | suara, subtitle, thumbnail, storyboard, naskah | ya |
| `web/director.js` | alat gerak, kamera, tokoh, mesin shot | tidak |
| `web/lighting.js`, `web/main.js`, `web/motion.js`, `web/render.html` | gaya gambar | tidak |
| `web/world-tools.js`, `web/world-sets.js` | alat 3D dan set siap pakai | tidak |
| `library/*.js` | tokoh dan gambar. Digabung dengan `main-character.js` dan `cast.js` jadi `web/toon.js` oleh `build.mjs` | tidak |

Kalau mesin memang harus diperbaiki, ubah di proyek itu saja dan bandingkan beberapa frame film contoh sebelum dan sesudahnya.

## Satu adegan
```js
'2A': (f, l, s) => ({          // f frame film, l frame dalam shot, s detik film. Pakai s: semua waktu ditulis dalam detik VO
  cam: K(s, [[4.2, cam([1.1, 1.2, 4.3], [0.8, 1.0, -1.7], 42, 0)], [6.0, cam([1.0, 1.2, 3.6], [0.8, 1.05, -1.7], 42, 1), 'lin']]),
  foc: [0.85, 1, 0],           // titik yang tajam
  ap: 0.0014,                  // buram: 0.0003 drone, 0.0010 sedang, 0.0014 setengah badan, 0.0026 sangat dekat
  act: [m(KAMU, [0.85, 0.12, 0])],
  world: { p: LOK },           // properti yang tampil
  sh: [0.8, 0, 0],             // pusat daerah bayangan. Lebarnya light.bay (bawaan 11 m, drone 20-30)
  light: { sat: 0.9 },         // opsional: sebagian = menimpa preset dasar, preset utuh = mengganti
  bl: 1,                       // opsional: fokusnya pindah dari satu benda ke benda lain (foc bergerak) sementara kameranya diam; tanpa ini gambarnya ikut kabur. JANGAN dipakai kalau kameranya mengejar orang atau kendaraan: orangnya yang jadi kabur
  shake: kick(s, 5.1, 0.01),   // opsional: getar kamera
  hand: 1,                     // opsional: goyang tangan. 0 terkunci, 1 bawaan, 1.3 tegang
})
```
`cam(posisi, lihat, fov, miring)`. Kamera biasanya di z lebih besar dan menghadap -z. x ke kanan, y ke atas.

## Kartu (tokoh dan gambar)
`m(tokoh, [x, y, z], skala, opsi)` untuk orang; ia menambah napas, kedip, dan tumpuan otomatis. `A('cat', {...}, p, { s: 0.36 })` untuk gambar lain di `toon.js`. `X('konfeti', {...}, p, s)` untuk efek datar tanpa cahaya; p-nya titik tengah gambar, bukan telapak.

| Opsi kartu | Arti |
|---|---|
| `s`, `sx`, `sy` | skala; sx/sy untuk gepeng dan mulur (jaga 0,8-1,2) |
| `roll`, `yaw`, `pitch` | putaran (radian). Tanpa yaw kartu selalu menghadap kamera |
| `order` | urutan gambar: 2 orang, 5 tangan depan, 6 efek, 7 tulisan |
| `lk: SENDER` | orang menyender: pinggul, dada, dan kepala terdorong ke belakang (meter), kakinya tetap |
| `maju: 0.16` | digambar seolah 16 cm lebih dekat ke kamera, tanpa memindahkan orangnya. Untuk orang yang menempel ke benda 3D |
| `blob: false`, `shadow: false` | tanpa bayangan kontak / bayangan matahari (pengendara motor, tulisan) |
| `datar: 1` | tidak kena cahaya. `atas: 1` = selalu di depan benda 3D |
| `alpha`, `tint`, `garis` (0 = tanpa garis luar), `isi` (0 = tanpa volume), `px` (ketajaman paksa) | |

Kartu cuma menoleh kiri-kanan ke kamera, jadi kamera yang menukik lebih dari 45 derajat membuat orang terlihat gepeng. Untuk pandangan tinggi, naik sambil mundur.

## Dunia per frame
`world: { p: { nama: { p: [x, y, z], r: [rx, ry, rz], s } }, ... }`. Properti yang tidak disebut tidak tampil.

| Kunci | Arti |
|---|---|
| `ant: [{ p, r }]` | antrean kendaraan ringan (maks 26): `lajur(x, zAwal, jumlah, arah, benih)` |
| `pintu: { mobilA: 1.02 }` | sudut pintu sopir (mobilA, D, F, H bisa terbuka) |
| `kaki: ['motorA']` | kaki pengendara tampil di motor |
| `bm: [boom, stik, ember, putar]`, `isi` | lengan ekskavator, ember berisi; `gali(s)` untuk gerak pelan |
| `lk` 0-5, `malam` 0-1.3, `apil` 0/1/2 | lampu kerja, lampu toko, lampu lalu lintas |
| `gel: [[x, y, z, jari, alpha]]` | gelombang di tanah (4 cincin) |
| `t` | waktu awan; tambah cepat untuk timelapse |

Properti buatan sendiri membaca kunci buatan sendiri lewat `tiap((s) => ...)` di `world.js` (contoh: `hujan` di templat).

## Cahaya
`SIANG` (dasar), `PAGI`, `SEPI`, `MENDUNG`, `MAGHRIB`, `SORE`, `PETANG`, `MALAM`, dan `DALAM` untuk set `ruangan`. Lihat `assets/reference-images/lighting.jpg` dan `locations.jpg`. Ruangan malam hari: `{ ...DALAM, sunI: 0.6, sky: '#8a94d0', hemi: 0.9, kx: 0.95, titik: [satu lampu hangat di dekat plafon] }`. Perpindahan waktu: `light: mixL(SIANG, PETANG, u)`. Lampu: `light: { ...MALAM, titik: [{ c: '#ffdfb0', i: 14, p: [x, y, z], d: 9 }] }`, paling banyak 4 titik. `kx` = terang kartu tokoh; kalau muka gelap naikkan `kx`, bukan matahari. `rim`, `rimC`, `rimW`, `rimA` = cahaya tepi benda 3D, `potret: [x, y, z]` = bodi mengilap memantulkan tempat sebenarnya; artinya di `style.md`, bagian "Bahan dan cahaya tepi".

**Shot istimewa** (`SORE_BASAH`, `PAGI_BASAH`, `HUJAN`, `MALAM_NEON`, `DALAM_KILAP`): lantai memantul, udara bercahaya, lampu berpendar. Menyala lewat `light: { ..., mutu: { basah, genang, geser, licin, sinar, pendar, neon, env, lantai } }`; arti dan kisarannya di `style.md`, bagian "Shot istimewa". `mixL` ikut mencampur `mutu`, jadi jalan bisa pelan-pelan basah. Pantulan sekitar diambil dari frame pertama shot itu. Yang memantul hanya lantai datar bawaan set (jalan, trotoar, gang kampung, ubin `ruangan`); lantai ubin buatan sendiri ikut memantul kalau diberi `bahan.userData.lantai = 1`.

`lampuMuka(x, z, y, i)` = satu titik lampu hangat di depan muka tokoh yang berdiri di (x, z). Pakai di semua adegan malam; tanpa itu kulitnya jadi abu-abu.

Matahari `az` 132 datang dari kiri depan. Kalau tokoh jatuh di bayangan gedung, geser `az` sampai mukanya terang (jalannya terbuka ke arah kiri).

## Mesin film
```js
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({
  TOTAL, ST, TR, N,
  cahaya: SIANG,                       // preset dasar
  loop: '13C',                         // id shot penutup yang menyambung ke shot pertama; tidak perlu ditulis di N
  benih: { '5A': 5, '5B': 5 },         // dua shot dengan gerak hidup yang menyambung
  lain: { THUMB: () => ({...}), KAMU: potret(KAMU) },   // di luar film: node tools/render.mjs --adegan THUMB
});
```
`TR` = cara masuk shot: `['W', 1, 0]` kamera disentak ke kanan (keluar 4 frame, masuk 6 frame), `['Z']` menembus maju, tanpa entri = potongan langsung atau gerak yang menyambung. Motion blur dihitung sendiri.

**Loop.** Shot terakhir 10-20 frame berisi shot pertama pada waktu negatif, jadi tulis shot pertama sebagai fungsi `s` yang juga benar untuk s < 0 (mulai kunci kamera dari -0.4). Kalau shot pertama memakai awan atau benda bergerak, semuanya ikut dari `s`, sehingga sambungannya mulus.

## Perintah render
| Perintah | Guna |
|---|---|
| `node tools/build.mjs` | wajib setiap habis mengubah kode: gabung, cek sintaks, hitung semua frame, tangkap salah ketik pose/ekspresi/perlengkapan |
| `node tools/render.mjs --cek 12,40,88-120 [--langkah 3] [--ukuran penuh]` | gambar contoh ke `check/` |
| `--ukuran tajam` | persis mutu video akhir: dihitung 1620 x 2880 lalu diperkecil ke 1080 x 1920. Untuk thumbnail dan memeriksa tekstur dari dekat |
| tambah `--tajam` | tanpa blur gerak, untuk memeriksa tangan dan muka di tengah gerakan. Lihat juga beberapa frame TANPA ini, supaya blur yang salah tempat ketahuan |
| `node render.mjs --ringan` | video akhir dihitung 1080 x 1920 saja: kira-kira dua kali lebih cepat, sedikit kurang tajam. Untuk laptop yang lambat |
| `python3 tools/qc.py`, `node tools/collide.mjs 1` | gerbang mutu dan pemeriksa tabrakan (`checks.md`) |
| `node tools/render.mjs --adegan THUMB --ukuran tajam` | adegan luar film, hasil PNG |
| `python3 tools/sheet.py check/sheet.jpg check 0-240 4` | satukan untuk dilihat |
| `node tools/render.mjs --cek --ukuran kecil --polos --ke check/small` lalu `python3 tools/motion.py check/small` | cek gerak seluruh film |

Tanpa GPU: ukuran kecil sekitar 0,4 detik per frame, setengah 1 detik, penuh 4-8 detik, tajam kira-kira dua kalinya. Shot dengan `mutu` kira-kira dua kali lebih lama. Render penuh sebuah film di sini makan waktu berjam-jam; itu tugas laptop pemilik film lewat ZIP.

## Batas dan jebakan
- Kunci kartu dibuat dari isi opsinya. Bulatkan semua nilai yang bergerak dengan `q()`, kalau tidak setiap orang digambar ulang setiap frame.
- Untuk pose di luar nama yang ada pakai larik `[sikuX, sikuY, tanganX, tanganY]`; angka kelima `1` menggambar lengan di depan badan.
- Benda tembus pandang (kaca buatan sendiri, garis cahaya, hujan) perlu `userData.ndSkip = true`, kalau tidak ia mengacaukan blur dan bayangan sudut.
- Kabut, awan, dan pantulan ikut preset; jangan menambah latar gambar di belakang.
- `build.mjs` tidak mengenal nama properti 3D; salah ketiknya dilaporkan saat render dengan tanda `!`.
