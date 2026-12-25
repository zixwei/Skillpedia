---
name: amrender-skill
description: Baca preset alight motion dari link alight.link atau gambar qr 5mb, cek slot media yang bisa diganti, lalu render jadi video mp4 pakai foto atau klip sendiri. Ditenagai oleh am web (am.zervida.my.id).
author: "@adamnurs_"
homepage: "https://github.com/adamnursetyawan3"
---

# Amrender Skill

Skill ini dipakai saat pengguna ingin mengecek isi preset alight motion atau merender preset tersebut menjadi video mp4 menggunakan foto atau klip video sendiri. Input yang diterima bisa berupa tautan `alight.link` maupun gambar kode qr 5mb.

Mesin utama di balik skill ini adalah `am-render` dari **am web** ([am.zervida.my.id](https://am.zervida.my.id/)) karya **kukuh**. Situs am web menyediakan ruang kerja alat alight motion yang lengkap mulai dari membuka preset, mencari template, konversi link 5mb ke xml, sampai ekspor video berbasis webgl2, gles, dan mesin native `amcore` di node.js.

## Persiapan Awal

Pastikan node.js 24 ke atas serta `ffmpeg` dan `ffprobe` sudah terpasang di sistem. Setelah itu pasang dependensi dan jalankan setup mesin render satu kali:

```bash
npm install
npx am-render setup
```

Khusus pengguna termux di android, tambahkan opsi backend gpu android:

```bash
npx am-render setup --backend android-system
```

## Perintah Yang Tersedia

### 1. Membaca Kode Qr 5Mb

Mengambil tautan preset `alight.link` dari tangkapan layar atau berkas gambar qr:

```bash
node scripts/amrendercli.js qr "<path_gambar>"
```

### 2. Memeriksa Slot Preset

Menampilkan judul preset, ukuran resolusi, durasi, serta daftar slot foto atau video yang bisa diganti. Layer tersembunyi, trek audio, dan layer efek overlay luma atau chroma otomatis dilewati:

```bash
node scripts/amrendercli.js inspect "<url_preset_atau_gambar_qr>"
```

### 3. Merender Video Mp4

Mengisi slot visual dengan berkas media pilihan pengguna lalu mengekspornya menjadi video mp4:

```bash
node scripts/amrendercli.js render "<url_preset_atau_gambar_qr>" --media "img1.jpg,img2.jpg" --res 320 --out "/tmp/out.mp4"
```

Jika jumlah berkas media yang dimasukkan lebih sedikit daripada jumlah slot preset, berkas terakhir akan dipakai ulang untuk mengisi sisa slot yang ada.

### Daftar Opsi

- `--media`: Daftar path foto atau video yang dipisahkan koma.
- `--res`: Tinggi video keluaran dalam piksel (bawaan `320`, bisa diisi `480`, `720`, atau `1080`). Nilainya otomatis disesuaikan agar lebar dan tinggi tetap genap untuk codec h.264.
- `--fps`: Kecepatan frame per detik (bawaan `30`).
- `--engine`: Pilihan mesin render, yaitu `js` (bawaan webgl2/gles) atau `native` (eksperimental `amcore`).
- `--keepwm`: Pertahankan layer watermark jika ada (bawaannya disembunyikan otomatis).
- `--out`: Lokasi berkas video keluaran (bawaan `/tmp/amrender_out.mp4`).

## Kredit

- Pembuat skill dan cli: [@adamnurs_](https://github.com/adamnursetyawan3)
- Mesin render dan am web: [am.zervida.my.id](https://am.zervida.my.id/) oleh kukuh
