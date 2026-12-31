# Suara: musik, efek, campuran

VO adalah tulang punggungnya dan tidak pernah disentuh: tidak dipotong, tidak digeser, tidak dikompresi. Musik dan efek dibuat dari rumus di `tools/sounds.py`, jadi bebas dari urusan hak cipta sampel.

## Alur
1. Waktu gambar sudah dikunci. Mengubah waktu sesudahnya berarti mengulang semuanya.
2. Tulis `audio.py`: musik per bagian cerita, lalu efek per kejadian.
3. `python3 audio.py && python3 tools/mix.py` -> `final.wav`. Pastikan baris ukurannya menunjukkan musik -6,0 dB dan efek sekitar -6 dB terhadap VO, hasil akhir sekitar -14 LUFS.

Tanpa ducking (musik yang turun-naik tiap ada suara) karena terdengar murahan dan mengubah perbandingan. Kalau satu kata penting tertutup klakson, pakai `ruang([(mulai, selesai, 0.6)])` untuk mengecilkan efek di situ saja.

## Musik mengikuti cerita
- Tiap bagian cerita punya warna sendiri. Kail tegang, jalan santai bersiul, curiga dengan tuba, macet berpacu, sunyi hanya akor panjang, penutup kembali ke tema.
- Musik berhenti total 0,1-0,5 detik sebelum kejutan (`cut(a, b)`), lalu satu pukulan `sting(t)`.
- Musik jalan kaki seirama langkah: satu langkah `JL(s)` = `np.pi/6.4` = 0,491 detik.
- `simpan(batas, bobot)`: batas tiap bagian dan keras relatifnya. Bagian sunyi 0,4-0,65, bagian ramai 0,8-1.

## Efek mengikuti gambar
- Semua yang terlihat bergerak punya bunyi: langkah, kain, pintu, benda diletakkan. Bunyi jatuh tepat di frame kontaknya.
- `whip(frame/30)` di setiap `TR` 'W' dan 'Z', `snap(t)` di setiap crash zoom.
- Suasana tipis di bawahnya: `kota`, `crowd`, `angin`, `cricket`, `bird` (0,02-0,15).
- Lelucon berulang pakai bunyi yang sama persis (KLIK setiap tangan mengunci), supaya penonton menunggu yang ketiga.
- Mendadak sunyi lebih lucu daripada bunyi tambahan: `putus(t)` lalu hanya angin dan satu kucing.

## Daftar bunyi (`P(suara, detik, keras)`)
| Kelompok | Nama |
|---|---|
| Musik | `pizz bassn tuba cel piano pad brass siul kick snare hat` · pola langsung: `riff bas drum mars march bossa edu warm melody stab sting` · riff jadi `A_` jenaka, `B_` curiga, `G_` lincah |
| Kamera | `whoosh whip snap boom fly rewind zipp skid roll` |
| Badan | `step sandal langkah clap claps gasp hmm bla crowd ooh tangis gemeletuk snore munch slurp whisp` |
| Benda | `klik click tick tok tuk thunk ting bell bel beep buzz alarm besi es paper creak krek karet sekop crackle coin zzt dengung arrow pompa sq hidrolik` |
| Kartun | `pop poof poofd bup boing bub sparkle terompet pfft` |
| Cairan | `drop splat deras blub` |
| Kendaraan | `klak tin honk motor diesel decit desis kota` |
| Alam, hewan | `angin bird cicit kwak cricket lalat meow baa petok` |

`whip`, `snap`, `tin`, `langkah`, `claps`, dan semua pola musik langsung menaruh dirinya, jadi tidak dibungkus `P(...)`. Keterangan dan parameter tiap bunyi ada di komentar `tools/sounds.py`.

Keras yang lazim: langkah 0,3; klik penting 0,8-1; whip 0,4; klakson 0,25-0,35; suasana 0,03-0,1; guntur 0,9.

## Bunyi dari luar
Kalau pemilik film memberi berkas bunyi (misalnya meme), potong dengan ffmpeg, muat sebagai larik 48 kHz mono, lalu `P(larik, detik, keras)`. Catat asalnya, dan ingatkan bahwa hak pakainya urusan pemilik film.

## Film tanpa VO
`mix.py` mengukur keras VO, jadi tidak bisa dipakai tanpa VO. Gabungkan langsung: `ffmpeg -i music.wav -i sfx.wav -filter_complex amix=2 -ac 2 final.wav`.
