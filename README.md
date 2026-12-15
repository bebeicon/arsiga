# 🗂️ Arsip Keluarga

Aplikasi arsip dokumen administrasi keluarga (KTP, KK, Akta, Ijazah, Transkrip,
Akreditasi, Piagam, Sertifikat, Paspor, SIM, STNK, BPJS, Lainnya) — **fresh dari nol, tanpa data contoh**.
Form tambah dokumen mengikuti kategorinya: field utama khusus per kategori,
aturan masa berlaku per kategori, dan STNK dengan dua pengingat terpisah
(pajak tahunan 1 thn & ganti kaleng 5 thn).
Pengguna pertama langsung menambahkan anggota keluarganya sendiri lewat
menu **Keluarga**, lalu dokumennya lewat tombol **＋**.

## Tampilan aplikasi

![Halaman login](docs/screenshots/01-halaman-login.png)

![Beranda](docs/screenshots/03-beranda.png)

![Form tambah dokumen](docs/screenshots/04-form-tambah-dokumen.png)

> Screenshot memakai nama keluarga Popinuts, Macha, Kikik & Kokik sebagai contoh tampilan — aplikasi aslinya
> mulai dari kosong. Screenshot lainnya (daftar, halaman keluarga, detail
> dokumen) ada di folder [`docs/screenshots/`](docs/screenshots/).

## Cara mengisi (ringkas)

Panduan lengkap dengan screenshot tiap langkah ada di
**[`docs/PANDUAN-PENGGUNA.md`](docs/PANDUAN-PENGGUNA.md)**. Ringkasannya:

1. **Daftar dulu sebagai kepala keluarga** — di gerbang login, tab *Daftar*,
   isi nama/email/peran, jawab **Ya** pada “Apakah Anda kepala keluarga?”
   (tombol Daftar nonaktif sebelum itu), lalu klik Daftar. Kamu otomatis
   menjadi anggota pertama.
2. **Tambah anggota** — menu *Keluarga → ＋ Tambah Anggota*: nama, peran
   (`Ayah`, `Ibu`, `Anak Pertama`, …), foto profil opsional.
3. **Pasang foto profil** — ketuk 📷 di pojok avatar anggota; huruf inisial
   diganti foto.
4. **Tambah dokumen** — tombol **＋**: judul berpola `Kategori – Nama Anggota`
   (cth. `KTP – Ayah`), kategori, pemilik, nomor dokumen, jumlah halaman,
   tanggal terbit, tanggal kedaluwarsa (*khusus Paspor/Sertifikat*; yang
   seumur hidup dikosongkan), keterangan, dan lampiran file pindaian.
5. **Kelola** — ketuk kartu dokumen untuk *Unduh / Edit / Hapus*; saring &
   cari dokumen lewat menu *Dokumen*. Hubungkan Google Drive hanya untuk
   anggota berperan Ayah/Ibu (menu Keluarga), dan export cadangan JSON
   berkala lewat menu *Atur*.

## 📱 Unduh APK Android

APK Android (debug-signed, untuk pasang langsung di HP) tersedia di halaman
**Releases** GitHub repository ini:

👉 **https://github.com/bebeicon/arsipkeluarga/releases/latest**

Unduh `ArsipKeluarga-v1.1.0.apk` dari aset rilis terbaru, salin ke HP, ketuk
untuk memasang (izinkan *install from unknown source* bila diminta). Detail
proyek Android & cara build ulang ada di [`apk-android/`](apk-android/README-APK.md).

## Versi statis (folder ini)

`index.html` adalah aplikasi satu file — cukup dibuka di browser apa pun,
atau di-hosting statis (GitHub Pages, Netlify, dll). Data tersimpan di
`localStorage` browser tersebut.

## Versi Google Apps Script (bisa dibuka di browser apa pun)

Folder [`google-apps-script/`](google-apps-script/README-GAS.md) berisi
`Code.gs` + `index.html` siap deploy sebagai **Web App**: satu URL bisa
dibuka dari Chrome/Edge/Firefox/Safari di HP atau laptop mana pun, dan
datanya tersimpan di Google Drive pemilik proyek (bukan hanya satu browser).

## URL pendek sendiri (`/arsipkeluarga`)

URL Apps Script dari Google selalu panjang dan tidak bisa diganti namanya.
Solusinya file redirector di [`redirect/`](redirect/README.md):
taruh `redirect/arsipkeluarga.html` di hosting statis apa pun (isi `GAS_URL`
dengan URL `/exec`), sehingga alamatnya bisa menjadi
`domainkamu.com/arsipkeluarga` sesuai pilihanmu.

## Cara membuka versi statis

Cukup buka `index.html` di browser, atau jalankan server lokal:

```powershell
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Fitur

- **Login & Daftar (gerbang awal)** — halaman depan dengan tombol
  **Masuk dengan Google** dan tab Masuk/Daftar. Di form Daftar ada konfirmasi
  *“Apakah Anda kepala keluarga?”*: tombol **Daftar** nonaktif sampai
  jawabannya **Ya** (jawaban “Bukan” menampilkan penjelasan bahwa pendaftaran
  hanya untuk kepala keluarga). Pendaftar otomatis tercatat sebagai pengguna
  dan menjadi anggota pertama; pengguna lain masuk lewat tab Masuk.
  Tanpa Google Client ID, tombol Google berjalan sebagai simulasi demo yang
  dilabeli jelas — isi konstanta `GOOGLE_CLIENT_ID` di kode (atau Google
  Client ID di menu Atur) untuk tombol Google asli. Sesi tersimpan per
  perangkat/browser; keluar lewat **Atur → Akun Saya → Keluar**.

- **Tema warna fleksibel** (menu *Atur → 🎨 Tema Warna*) — 6 palet lembut
  siap pakai (Lilac Soft sebagai bawaan, Rose, Ocean, Mint, Peach, Slate)
  plus **warna bebas**: geser pemilih warna dan seluruh palet (latar, kartu,
  aksen) dihitung otomatis. Pilihan tersimpan dan langsung diterapkan.
- **Beranda** — total dokumen, anggota, halaman, & yang perlu diperbarui;
  grid 8 kategori; pengingat “segera kedaluwarsa”; dokumen terbaru.
  Di desktop Beranda pas satu layar tanpa scroll vertikal.
- **Dokumen** — cari judul/nomor/keterangan, filter kategori & anggota,
  ketuk kartu untuk detail dokumen (di sana ada **⬇ Unduh**, **✎ Edit**, **🗑 Hapus**).
- **＋ Tambah / Edit / Hapus dokumen** — judul, kategori, pemilik, nomor,
  tanggal terbit & kedaluwarsa, jumlah halaman, keterangan, dan lampiran file
  (pratinjau gambar disimpan lokal).
- **Keluarga** — kartu anggota dengan foto profil (tombol 📷 di avatar,
  huruf inisial diganti foto) + jumlah dokumen masing-masing.
- **Google Drive — khusus Ayah & Ibu**: connection option hanya untuk
  anggota berperan Ayah/Ibu (menu Keluarga & Atur); anggota lain tidak bisa
  menghubungkan Drive. Tanpa Client ID berjalan sebagai simulasi demo yang
  dilabeli jelas; dengan Client ID di menu Atur, login memakai Google
  Identity Services (izin `drive.file`, token hanya di memori sesi).
- **Atur** — ganti nama aplikasi, Export/Import cadangan JSON,
  reset ke keadaan kosong.
- Popup tidak tertutup saat drag seleksi teks dari dalam form dilepas di luar.

## Publikasi untuk orang lain

Setiap orang cukup mengambil folder ini (atau deploy `google-apps-script/`
dengan akun Google-nya sendiri) — aplikasi mulai dari kosong dan data
keluarga mereka tersimpan di akun/perangkat mereka sendiri.
