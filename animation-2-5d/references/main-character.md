# Tokoh utama milik pemilik film

Tiap pengguna skill ini harus punya tokoh yang berbeda. Tokohnya berasal dari kata-kata pemilik film dan digambar sendiri di `main-character.js`, bukan dipilih dari pustaka. Pustaka (`characters.md`) hanya untuk pemeran pembantu dan sebagai contoh cara menggambar.

## Prompt isian
Kirim di balasan pertama, bersama daftar ide, dalam bahasa pemilik film. Salin utuh supaya ia tinggal mengisi, lalu BERHENTI. Jawabannya dicatat kata demi kata lewat `start.py --karakter "..."` atau `flow.py karakter "..."`, dan `PROFIL.prompt` harus sama dengan itu:

> **Buat karaktermu sendiri.** Salin, isi, lalu kirim. Yang kosong biar aku yang mengusulkan.
> ```
> Karakter: (siapa dia? orang, hewan, robot, atau benda hidup)
> Nama:
> Rambut / kepala:
> Baju:
> Ciri khas: (satu hal yang membuat orang langsung ingat)
> Warna utama:
> Sifat:
> ```
> Contoh: *Karakter: penjaga warnet umur 20-an. Nama: Rara. Rambut: cokelat kemerahan, kuncir dua beda tinggi. Baju: jaket kuning mustar penuh tambalan. Ciri khas: plester di pipi. Warna utama: mustar dan biru tua. Sifat: gampang panik.*
>
> Boleh juga ditulis bebas satu kalimat, melampirkan sketsa, atau menjawab "terserah". Punya `main-character.js` dari film sebelumnya? Lampirkan saja.

| Jawabannya | Yang dikerjakan |
|---|---|
| diisi, sebagian atau semua | gambar satu tokoh. Yang kosong kamu tentukan supaya cocok dengan yang diisi |
| sketsa | tiru ciri, baju, dan warnanya dengan gaya film ini |
| "terserah" | `python3 tools/character.py --acak`, sesuaikan tiga bahannya dengan ide filmnya, gambar ketiganya sebagai `PILIHAN` |
| melampirkan `main-character.js` | `start.py ... --tokoh berkas`. Tahap ini langsung lolos |
| melampirkan `main-character.txt` (versi lama) | pindahkan objek dan gambarnya ke bentuk `main-character.js`, jangan digambar ulang |
| menyebut artis, tokoh film, atau maskot | tolak dengan sopan, tanyakan sifat atau ciri apa yang ia suka darinya, lalu buat tokoh baru |

## Isi `main-character.js`
```js
export const PROFIL = { nama: 'Rara', prompt: 'kata-kata pemilik film, tidak diubah', sifat: 'Gampang panik.', ciri: ['kuncir beda tinggi', 'jaket bertambal', 'plester di pipi'] };
RB.RARA = {...};  HOOK.kuncirRara = ...;  HOOK.jaketRara = ...;  HOOK.plesterRara = ...;
export const UTAMA = { cloth: '#d99a26', pant: '#34506b', skin: '#e2a878', hair: '#7a3b2a', hat: 'none', h0: 'kuncirRara', h1: 'rambut', hb: 'rambutB', rb: 'RARA', bx: 'jaketRara', f0: 'plesterRara', mid: 'panjangKets', ks: ['#f4efe2', '#ffffff', '#c9503f'] };
```
Tiga contoh lengkap untuk dipelajari ada di `assets/characters/`: `human.js`, `animal.js`, `robot.js`. Jangan disalin; `character.py` menolak gambarnya. Beri nama baru untuk semua `HOOK` dan `RB` buatanmu, misalnya dengan nama tokohnya di belakang.

| Bagian | Tempatnya | Catatan |
|---|---|---|
| di balik kepala | `h0` | telinga hewan, kuncir, antena, tudung |
| tanda di muka | `f0` | digambar sebelum mata dan mulut: moncong, layar, plester, bintik |
| rambut | `h1: 'rambut', hb: 'rambutB', rb: 'NAMA'` + `RB.NAMA` | cara menggambarnya di `characters.md`, bagian Rambut baru |
| kepala lain | `h1` depan, `hb` belakang | topi, belang, pelat. Sisakan muka di sekitar x 430-570, hc-20 sampai hc+90 |
| baju | `bx` | depan dan belakang (`o.back`). Badan tampak di x 402-598, y 490-768 |
| motif lengan | `LENGAN.namaBaju = (p, Q) => ...` | opsional, contohnya di `library/08-hair.js` |
| celana dan sepatu | `pant`, `mid: 'panjangKets'`, `ks: [sepatu, sol, aksen]` | dengan ini sepatunya sama waktu berdiri dan berjalan |
| tangan | `glove` | warna sarung tangan atau telapak hewan |
| bukan manusia | `kuping: 0` | mematikan telinga manusia. `skin` = warna bulu atau badan |

## Supaya tokohnya diingat
1. **Satu ciri besar, dua ciri kecil.** Ciri besarnya mengubah siluet: rambut, telinga, topi, antena. Lihat kotak "Siluet" di lembar tokoh; kalau tampak seperti orang biasa, besarkan cirinya.
2. **Dua warna utama dan satu aksen.** Bajunya tidak boleh sewarna dengan kulit atau dengan jalan abu-abu.
3. **Baju punya cerita.** Tambalan, noda, saku yang isinya kelihatan. Bukan kaos polos yang diganti warnanya.
4. **Alis, mata, dan mulut tetap terbaca** di semua ekspresi. Rambut atau topi berhenti di atas alis.
5. **Semua yang diminta kelihatan.** Cocokkan gambarnya dengan kotak "Permintaanmu" satu per satu.

Yang tidak bisa diubah: tinggi, bentuk badan, dan kepala bulat (gayanya memang begitu). Badan gemuk (`belly`) hanya jalan di `m()`, tidak di `rig()`, jadi jangan dipakai untuk tokoh utama. Kalau pemilik film meminta salah satunya, katakan terus terang dan tawarkan ciri lain: baju kebesaran, tas besar, topi tinggi.

## Memilih dari beberapa versi
Tambahkan `export const PILIHAN = [{ ...UTAMA }, { ...UTAMA, rb: 'RARA2' }, {...}];`, jalankan `python3 tools/character.py`, kirim lembarnya, lalu BERHENTI. Sesudah dipilih, jadikan pilihannya `UTAMA`, hapus `PILIHAN` dan gambar yang tidak terpakai, lalu buat lembar akhirnya.

## Memeriksa dan mengirim
```bash
python3 tools/character.py        # output/character/<nama>.jpg
python3 tools/flow.py lanjut      # lalu BERHENTI, kirim lembarnya
```
Buka lembarnya sendiri dulu. Lihat depan, belakang, berjalan, keenam ekspresi, dan ukuran kecilnya. Yang sering salah: tanda di punggung tercermin ke sisi yang keliru, ciri di muka tertutup mata yang membesar, dan garis yang keluar dari baju.

Dua versi naskah boleh dikirim di pesan yang sama supaya pemilik film cukup menjawab sekali.

Di film, tokohnya selalu diambil dari berkas ini: `import { UTAMA } from './toon.js'`, lalu `{ ...UTAMA, expr: 'kepo' }`. Mengubah `main-character.js` sesudah disetujui membuka lagi tahap ini.
