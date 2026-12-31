# Storyboard: disetujui dulu, baru dianimasikan

Tujuannya satu: pemilik film bisa membayangkan filmnya dan mengubah hal besar selagi murah. Panelnya dirender dari mesin yang sama dengan filmnya, jadi yang disetujui adalah yang akan jadi.

## Langkah
1. Dari tabel `timing.py`, bagi naskah jadi shot. Biasanya satu kalimat satu shot, minimal 2 detik (24-30 shot untuk 60 detik); kalimat puncak boleh dua sudut. Beri nomor per kalimat: 1A, 1B, 2A.
2. Tulis `ST` (frame mulai = waktu kata pertama x 30, mundur 0-3 frame) dan `TOTAL` (frame VO dari `timing.json`, tambah 1).
3. Rancang pemeran pembantu dan lokasi. Tokoh utamanya sudah ada di `main-character.js`. Tulis pemeran lain di `story.js`, benda baru di `cast.js` / `world.js`.
4. Tulis setiap adegan dengan kamera akhir dan pose puncaknya. Gerak boleh sederhana dulu (`K` dua kunci), tapi bingkai, cahaya, ekspresi, dan propertinya harus sudah benar.
5. Pilih 3-6 shot untuk lantai memantul dan cahaya istimewa (`style.md`, bagian "Shot istimewa"), dan tunjukkan sudah jadi di storyboard.
6. Isi `board.json`, lalu `python3 tools/storyboard.py`. Lihat semua lembarnya sendiri dan perbaiki sebelum dikirim.
7. Kirim lembar pemeran + storyboard, dengan 2-4 kalimat: jumlah shot, momen puncaknya, dan keputusan yang perlu dijawab. Lalu BERHENTI dan tunggu.

## Isi tiap panel
Nomor shot dan waktu, gambar, subtitle, narasi, satu kalimat apa yang terlihat, kamera, bunyi. Tulis singkat dan konkret: "Motornya nungging, matanya sudah ke galian", bukan "Adegan lucu pemotor mengerem".

## Periksa sebelum mengirim
- Tiap panel dibaca tanpa narasi: ceritanya masih nyambung?
- Ukuran dan sudut berselang-seling: dekat, lebar, atas, bawah, belakang, mata tokoh.
- `python3 tools/qc.py --cepat` bersih (temuan `diam` boleh menunggu tahap animasi), dan panelnya sudah dibandingkan dengan `assets/reference-images/wrong-vs-right.jpg`.
- Semua kaki napak, tangan memegang, skala benda benar, tulisan tidak terbalik.
- Tidak ada muka yang tertutup subtitle, benda depan, atau tepi layar.
- Benda yang diceritakan terlihat jelas. Kalau leluconnya bergantung pada satu benda (balon, plat, papan), beri satu gambar dekat yang tidak mungkin salah dibaca.
- Puncak cerita dapat ruang: minimal dua shot, dengan jumlah orang atau besar benda yang benar-benar berubah.
- Tokohnya sama di semua panel.
- Panel pertama: satu benda atau muka yang besar, langsung dimengerti tanpa suara.
- Tidak ada shot di bawah 2 detik selain satu deret cepat.

## Menanggapi masukan
Ubah hanya yang diminta. Kalau masukannya soal cacat (tangan, muka, tembus, melayang), cari cacat yang sama di semua panel, bukan hanya di panel yang disebut (`SKILL.md`, "Kalau pemilik film melaporkan cacat"). Lalu periksa shot tetangganya yang ikut terpengaruh. Untuk desain tokoh, kirim pratinjau pilihan (3-4 gaya rambut, motif 1-4) dalam satu lembar supaya tinggal ditunjuk. Kalau masukannya soal rasa ("kurang berkesan", "kaku"), cari penyebabnya di gambar (jarak terlalu longgar, semua orang diam, kamera tidak bereaksi) dan sebutkan apa yang diubah.
