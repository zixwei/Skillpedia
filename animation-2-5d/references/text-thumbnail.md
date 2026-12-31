# Subtitle, thumbnail, judul, caption

## Subtitle
Ditulis di `subs.txt`, ditanam langsung ke video (satu video saja, supaya render sekali).
```
0.00-1.45 | GARA-GARA / *KAMU*
51.68-53.20 | INI PROYEK / *APAAN SIH?* | y=0.535
```
- 1-3 kata per baris, paling banyak dua baris, kapital. Kata yang membawa arti atau lelucon diberi bintang (kuning), satu per tampilan.
- Muncul tepat saat kata pertamanya diucapkan, hilang saat frasanya selesai. Jeda dibiarkan kosong. Lama minimal 0,45 detik.
- Pecah di tempat orang mengambil napas, bukan di tengah kelompok kata.
- Letak bawaan 75% dari atas. Pindahkan (`y=`) kalau menutupi muka, balon, atau lelucon di baris itu.
- Huruf 104 px, putih `#ffffff` / kuning `#FFD92E`, garis 27 px `#14101c`, bayangan turun 9 px, muncul memantul 0,14 detik. Semua sudah diatur di `render.html`.

## Thumbnail
Adegan khusus `THUMB` di `lain`, bukan potongan frame film. Render `--adegan THUMB --ukuran tajam`, atur judul di `thumb.json`, jalankan `thumb.py`, lalu lihat `check/thumb-crops.jpg`.
- Satu situasi yang bikin bertanya, bukan rangkuman. Muka tokoh utama besar dengan emosi kuat, dan satu keanehan yang jelas.
- Semua yang penting di kotak tengah 1080 x 1080 (y 420-1500). Instagram di laptop memotong atas dan bawah; judul yang terlalu tinggi pernah terpotong. Di atasnya cukup langit atau bangunan.
- Judul 2 baris, 2-3 kata per baris: baris pertama putih, baris kedua kuning. Lilita, garis tebal gelap, miring 2 derajat.
- Ejaannya dibaca ulang huruf demi huruf: "di" kata depan dipisah (di rumah), "di-" kata kerja disambung (direstui).
- Uji dengan mengecilkannya ke 110 px: masih terbaca?
- Tidak ada panah, lingkaran merah, atau emoji.

## Judul Shorts
Beri 2-3 pilihan, maksimal 60 huruf. Mengundang rasa penasaran tapi menepati janjinya. Kapital di awal tiap kata, tanpa emoji, tanpa tagar.
- "Naluri Laki-Laki: Lihat Galian Langsung Berhenti"
- "Satu Kota Macet Gara-Gara Nontonin Galian"

## Caption Instagram
Satu atau dua kalimat, tanpa emoji, nadanya sama dengan narator, diakhiri pertanyaan yang gampang dijawab.
- "Niatnya cuma jalan santai, ujung-ujungnya satu kota ikut nontonin galian. Kalau kamu yang lewat, bakal berhenti juga nggak?"
