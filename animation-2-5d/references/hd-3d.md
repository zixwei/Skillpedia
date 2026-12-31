# Benda 3D HD, tidak boleh low poly

Berlaku untuk SEMUA benda 3D di semua film, dari render pertama. Jangan menunggu pengguna meminta "HD", dan jangan mengirim versi kasar dulu dengan janji dihaluskan nanti.

Isi: [Standar](#standar) · [Pilih alat](#pilih-alat) · [Benda organik](#benda-organik-halus) · [Benda bubut](#benda-bubut) · [Model siap pakai](#model-siap-pakai) · [Pemeriksa](#pemeriksa-otomatis) · [Lihat sendiri](#yang-tidak-bisa-dilihat-pemeriksa)

## Standar
1. **Siluet halus.** Tepi lengkung tidak boleh terlihat bersegi saat dilihat dari kamera film.
2. **Satu permukaan.** Badan, leher, kepala, dan kaki menyambung. Tidak ada bola yang menembus bola lain dengan garis potong yang kelihatan.
3. **Bentuk asli.** Cari dulu ciri bendanya: proporsi, bagian yang menonjol, cara ia menempel. Nangka tumbuh dari batang, telinga kucing punya rongga, mobil punya garis pintu dan karet kaca.
4. **Bahan yang sesuai.** Bulu untuk hewan berbulu, pernis untuk cat mobil, warna yang tidak rata (`derau`), dan minimal satu detail kecil yang bercerita. Kilapnya juga tidak rata: peta kasar dan bekas pakai menyala sendiri lewat `S(...)`, jadi jangan membuat `MeshStandardMaterial` sendiri untuk benda biasa. Close-up benda mengilap memakai `light.potret` (`style.md`).
5. **Tepi tumpul.** Benda buatan pabrik pun tepinya sedikit membulat supaya menangkap cahaya. `bx` dan `prof` sudah melakukannya sendiri.

## Pilih alat
| Benda | Alat |
|---|---|
| Hewan, buah, boneka, helm, tas, bantal, batu besar, makanan | `halus()` di `smooth-tools.js` |
| Botol, galon, gelas, piring, pot, topi, velg, lampu | `bubut()` |
| Selang, ekor, tangkai, kabel tebal, gagang | `tabung()` |
| Batang dan dahan pohon yang dekat | `dahan()`, daunnya `helai()` + `daunB()` |
| Mobil | `mobilA..mobilH` dari `kendaraan(A)`, atau `mobilHD()` di `car.js` untuk warna dan plat sendiri |
| Kendaraan lain, mesin | `prof(titik, lebar, bevel, [], 2, empuk)` dengan `empuk` 0,1-0,2, atau `halus()` |
| Meja, lemari, bangunan, papan | `bx`, `prof` dari `world-tools.js` |
| Baut, tiang, pipa, roda | `cy`, `tor`, `sp`. Jumlah sisinya sudah otomatis cukup; jangan memberi angka kecil |

Dilarang: `flatShading: true`, `DodecahedronGeometry` atau `IcosahedronGeometry` tanpa detail, menulis `CylinderGeometry`/`SphereGeometry` langsung dengan sisi di bawah 32, dan menyusun makhluk hidup dari `sp` + `cy` + `bx`.

## Benda organik: `halus()`
Beberapa bentuk dilebur jadi satu kulit. `k` = selebar apa sambungannya melebur (meter): besar untuk leher dan bahu, kecil untuk jari dan bibir.
```js
import { halus, telur, ruas } from './smooth-tools.js';
function bebek(A) {
  const { S, add, sp, pr } = A, g = pr('bebek');
  halus(A, g, [
    telur([0, 0.22, 0], [0.31, 0.21, 0.23], 0, 0.1),                     // badan: pusat, jari-jari x y z, bagian, k
    ruas([0.16, 0.34, 0], [0.2, 0.48, 0], 0.12, 0.13, 0, 0.09),          // leher: dari, ke, jari-jari awal, akhir, bagian, k
    telur([0.21, 0.54, 0], [0.165, 0.155, 0.158], 0, 0.05),              // kepala
    ruas([-0.22, 0.28, 0], [-0.37, 0.41, 0], 0.11, 0.02, 0, 0.1),        // ekor meruncing
    ...[1, -1].map((s) => telur([-0.03, 0.27, s * 0.205], [0.17, 0.1, 0.06], 0, 0.03)),   // sayap
    telur([0.375, 0.515, 0], [0.09, 0.026, 0.075], 1, 0.018),            // paruh
  ], { warna: ['#ffce22', '#f2701a'], kasar: 0.32, kilap: 0.55 });       // bagian 0 kuning, bagian 1 oranye
  for (const s of [-1, 1]) add(sp(0.02), S('', '#15100e', 0.05, { env: 1.8 }), 0.33, 0.583, s * 0.094, g);
}
```
- Corak yang lebih rumit (belang, pipi merah, perut pucat): `warna: (x, y, z) => [r, g, b]` dengan `rgb()` dan `derau()`. Batas warnanya dicampur halus, jangan memakai `if` yang memotong tajam.
- `potong: [bentuk]` melubangi (rongga telinga, mulut, lubang helm). `bulu: 0.012` memberi bulu setebal 1,2 cm. `kilap: 1` pernis basah.
- Kerapatan jaring dipilih sendiri. Benda besar yang punya bagian tipis (kumis, jari): isi `h` sekitar seperempat jari-jari bagian tertipis, atau buat bagian tipisnya terpisah dengan `tabung()`.
- `halus()` tidak perlu `gab()`.
- Benda yang harus menekuk atau berlari: pelajari tulang di `animals.js`.

## Benda bubut
`add(bubut([[0, 0], [0.13, 0], [0.13, 0], [0.135, 0.3], [0.04, 0.42], [0.04, 0.47]]), S('', '#7fc4e8', 0.1, { tr: 0.6 }), 0, 0, 0, g)` = galon. Titiknya dihaluskan jadi lengkung; sudut yang harus tetap tajam ditulis dua kali.

## Model siap pakai
Impor di `web/world.js`, panggil di `bangun()`, tampilkan lewat `world.p`:
- `import { hewan, kucing } from './animals.js'`: `hewan(A)` membuat `kucingA`, `kucingB`, `merpati`, `bolaP`.
- `import { kambing } from './goat.js'`: `kambing(A)`.
- `import { mobilHD } from './car.js'`: `mobilHD(A, 'mobilP', { bentuk: 'hatch', warna: '#d8231c', plat: 'B 46 YO' })`. Tambahkan `buka: 0` kalau pintu sopirnya perlu dibuka lewat `world.pintu`.

Pakai hanya yang tampil di film; hewan berbulu membuat render lebih lama.

## Pemeriksa otomatis
```bash
node tools/render.mjs --periksa-3d
```
Ia mengukur semua benda dari kamera film ini di awal, tengah, dan akhir tiap shot. Benda yang sisi datarnya menyimpang 2 piksel atau lebih (di gambar 1080 x 1920) dilaporkan bersama nama, shot, dan letaknya. Pemeriksa ini juga berjalan di setiap `--cek`, `--adegan`, dan render penuh. Render penuh berhenti sendiri kalau masih ada yang low poly.

Kalau ada laporan: benda organik diganti `halus()`, benda bulat dinaikkan sisinya, hasil ekstrusi dibungkus `A.lembutkan(geometri)`. Jangan memakai `--tetap` tanpa izin pengguna, dan jangan menaikkan batas pikselnya.

`--periksa-3d` dan `qc.py` juga mencari **BENDA KOTAK**: properti buatanmu yang tingginya 15% layar atau lebih dan 80% permukaannya bidang datar. Hewan, kendaraan, makanan, dan mainan harus dibuat ulang. Kalau benda aslinya memang kotak, tulis alasannya di `qc.json`: `{ "kotak": { "lemari": "lemari kayu memang kotak" } }`.

## Yang tidak bisa dilihat pemeriksa
Pemeriksa hanya mengukur lengkung dan bidang datar. Ia tidak tahu apakah bentuknya mirip benda asli, dan benda yang dibangun langsung di lokasi (tanpa `pr`) tidak diperiksa kotak atau tidaknya. Karena itu, untuk tiap benda penting:
1. Render dari dekat, ukuran penuh, dari dua sudut.
2. Bandingkan dengan benda aslinya: apakah orang langsung tahu itu apa, tanpa diberi tahu?
3. Kalau jawabannya "mirip mainan" atau "kaku", buat ulang dengan `halus()` sebelum pengguna melihatnya.
