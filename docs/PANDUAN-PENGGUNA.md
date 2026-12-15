# 📖 Panduan Pengguna — Arsiga (Arsip Keluarga)

> Screenshot di panduan ini memakai nama keluarga Popinuts, Macha,
> Kikik & Kokik sebagai contoh tampilan. Aplikasi aslinya **mulai dari
> kosong** — kamu mengisi keluarga dan dokumenmu sendiri lewat langkah di bawah.

## 1. Aplikasi ini untuk apa?

**Arsip Keluarga** adalah aplikasi web untuk merapikan dokumen administrasi
keluarga di satu tempat: KTP, Kartu Keluarga, Akta, Ijazah, Piagam,
Sertifikat, Paspor, dan Lainnya. Setiap dokumen dicatat pemiliknya, nomornya,
tanggal terbit dan kedaluwarsanya — aplikasi lalu mengingatkan dokumen yang
segera kedaluwarsa (misalnya Paspor atau Sertifikat yang habis masa berlaku).

Aplikasi bisa dipakai lewat:

- **Browser biasa** — cukup buka `index.html` (data tersimpan di browser itu).
- **Google Apps Script** — satu URL web dari Google, data tersimpan di Drive
  pemiliknya dan bisa dibuka dari browser/perangkat mana pun.
- **URL pendek GitHub Pages** — misalnya `username.github.io/arsipkeluarga/`
  yang mengarahkan ke Apps Script di atas.
- **APK Android** — aplikasi pembungkus berikon lilac (lihat `apk-android/`).

## 2. Tampilan aplikasi

### Halaman login

![Halaman login](screenshots/01-halaman-login.png)

Saat pertama dibuka, aplikasi menampilkan gerbang login: tombol
**Masuk dengan Google** di atas, lalu tab **Masuk** / **Daftar**.

### Halaman daftar — tombol Daftar aktif setelah konfirmasi

![Halaman daftar](screenshots/02-halaman-daftar.png)

Di form Daftar ada pertanyaan **“Apakah Anda kepala keluarga?”**.
Tombol **Daftar sebagai Kepala Keluarga** baru bisa diklik setelah memilih
**Ya**. Bila memilih *Bukan*, tombol tetap nonaktif disertai penjelasan —
pendaftaran akun memang hanya dibuka untuk kepala keluarga.

### Beranda

![Beranda](screenshots/03-beranda.png)

Beranda menampilkan total dokumen tersimpan, jumlah anggota, total halaman,
dan jumlah yang perlu diperbarui, disusul grid 8 kategori, daftar
**Segera kedaluwarsa**, dan **Dokumen terbaru**. Di desktop semua ini pas
satu layar tanpa scroll; di HP tampil menumpuk vertikal dengan navigasi bawah.

### Form tambah dokumen

![Form tambah dokumen](screenshots/04-form-tambah-dokumen.png)

Formulir timbul (popup) untuk menambah/edit dokumen. Popup ini **tidak
tertutup** saat kamu menyeret seleksi teks dari dalam form lalu melepasnya
di luar — hanya tertutup bila latar di luar kotak diklik murni.

### Halaman Keluarga

![Halaman Keluarga](screenshots/05-halaman-keluarga.png)

Kartu tiap anggota beserta jumlah dokumennya. Tombol 📷 di pojok avatar
mengganti huruf inisial dengan foto profil. Di bawahnya panel
**Penyimpanan Google Drive** — hanya untuk anggota berperan Ayah/Ibu.

### Detail dokumen

![Detail dokumen](screenshots/06-detail-dokumen.png)

Ketuk kartu dokumen untuk melihat semua datanya. Di bawahnya ada tombol
**Tutup · Hapus · ⬇ Unduh · ✎ Edit** — Unduh mengambil file aslinya bila
tersimpan di perangkat, atau ringkasan `.txt` bila file aslinya belum ada.

## 3. Cara mengisi — langkah demi langkah

### A. Daftar pertama kali (sebagai kepala keluarga)

1. Buka aplikasinya — langsung muncul halaman login.
2. Klik tab **Daftar**.
3. Isi **Nama lengkap**, **Email**, dan **Peran dalam keluarga**
   (Ayah / Ibu / Anak / Lainnya).
4. Pada pertanyaan *“Apakah Anda kepala keluarga?”* pilih **Ya**.
   Tombol Daftar akan aktif dan muncul centang hijau.
5. Klik **📝 Daftar sebagai Kepala Keluarga**.

Selesai — kamu langsung masuk ke aplikasi, dan namamu otomatis tercatat
sebagai **anggota pertama**. Berikutnya:

- **Masuk lagi**: pakai tab *Masuk* dengan email yang sama, atau tombol
  **Masuk dengan Google**.
- Belum ada Client ID Google? Tombol Google berjalan sebagai simulasi demo
  yang jelas dilabeli: cukup ketik email Google-mu, sistem memeriksa
  apakah email itu sudah terdaftar. Email baru akan diarahkan ke form Daftar.
- **Keluar akun**: menu **Atur → 👤 Akun Saya → 🚪 Keluar**.

### B. Menambah anggota keluarga

1. Buka menu **Keluarga** → klik **＋ Tambah Anggota**.
2. Isi:
   - **Nama** — nama lengkap anggota, misalnya `Macha Dewi`.
   - **Peran dalam keluarga** — tulis persis perannya, misalnya
     `Ibu`, `Anak Pertama`, `Anak Kedua`. Peran **Ayah** dan **Ibu**
     penting: hanya dua peran ini yang boleh menghubungkan Google Drive.
   - **Foto profil** *(opsional)* — boleh langsung dipilih di form ini,
     atau menyusul lewat tombol 📷 di kartu anggota.
3. Klik **👥 Simpan Anggota**.

Ulangi untuk setiap anggota keluarga. Ketuk kartu anggota kapan saja untuk
melihat dokumen-dokumen miliknya saja.

### C. Memasang foto profil

1. Di kartu anggota, ketuk **📷** kecil di pojok kanan bawah avatar.
2. Klik **📷 Pilih Foto Baru**, pilih gambar dari HP/komputer.
3. Foto otomatis dikecilkan agar ringan, lalu menggantikan huruf inisial —
   termasuk lingkaran kecil di kanan atas bila anggota itu kepala keluarga.
4. Untuk melepas foto: buka modal yang sama → **🗑 Hapus Foto Profil**.

### D. Menambah dokumen

1. Klik tombol **＋** besar di navigasi bawah (HP) / **＋ Tambah Dokumen**
   di sidebar (desktop).
2. Isi formnya:

   | Kolom | Cara mengisi |
   |---|---|
   | **Judul dokumen \*** | Pola yang sama untuk semua: `Kategori – Nama Anggota`, contoh: `KTP – Popinuts`, `Paspor – Macha`. Judul rapi = mudah dicari. |
   | **Kategori** | Pilih yang cocok: KTP, Kartu Keluarga (KK), Akta, Ijazah, Transkrip, Akreditasi, Piagam, Sertifikat, Paspor, SIM, STNK, BPJS, Lainnya. Field di bawahnya langsung berubah mengikuti kategori yang dipilih. |
   | **Pemilik** | Pilih anggota pemilik dokumen ini. Muncul catatan biru bila pemilik (Ayah/Ibu) sudah terhubung ke Google Drive. |
   | **Nomor dokumen** | Labelnya mengikuti kategori: **NIK** (KTP), **No. KK**, **No. Akta**, **No. Ijazah**, **No. Paspor**, **No. SIM**, **No. STNK**, **No. Kartu BPJS**. Boleh dikosongkan. |
   | **Field khusus kategori** | Muncul otomatis di bawah kolom tanggal, contoh: Tanggal Lahir (KTP) • Tanggal Cetak (KK) • Jenis Akta + Penerbit • Jenjang/Institusi/Jurusan/Tahun Lulus (Ijazah) • **Transkrip untuk Ijazah** (pilihan dari ijazah yang sudah tersimpan) • **Jenis Akreditasi (Program Studi/Perguruan Tinggi) + Akreditasi untuk Ijazah + Lembaga** (Akreditasi) • Nama Lomba/Penyelenggara/Tahun (Piagam) • Lembaga (Sertifikat) • Kantor Imigrasi (Paspor) • Golongan A/B/C (SIM) • No. Polisi + Merk/Tipe (STNK) • Jenis + Faskes Tk.1 (BPJS). |
   | **Jumlah halaman** | Berapa halaman isi dokumen itu (mis. ijazah + transkrip = 2). Dipakai untuk statistik total halaman. |
   | **Tanggal terbit** | Lihat di dokumennya. |
   | **Kedaluwarsa** | Aturan per kategori: **Paspor & SIM wajib diisi** (Paspor umumnya 5/10 thn, SIM 5 thn) • **Sertifikat, Akreditasi & Lainnya opsional** (isi bila bertenggat; akreditasi umumnya 5 thn) • **KTP/KK/Akta/Ijazah/Transkrip/Piagam/BPJS tanpa kedaluwarsa** — kolomnya disembunyikan. **STNK memakai dua kolom terpisah** (lihat catatan di bawah). |
   | **Keterangan** | Catatan bebas: di mana asli disimpan, untuk apa, status perpanjangan, dsb. |
   | **File dokumen** | Lampirkan hasil pindai/foto dokumennya (JPG/PNG/PDF). Tips: pindai dengan mode **Dokumen** di Google Drive/Google Lens agar tidak buram dan miring. |

   > 🛵 **Khusus STNK — dua pengingat terpisah:** karena di Indonesia STNK punya
   > siklus pajak tahunan (1 thn) dan ganti kaleng/plat 5 tahunan, form STNK
   > menampilkan dua kolom tanggal sendiri: **Pajak Tahunan (1 thn)** dan
   > **Masa Berlaku Kaleng (5 thn)**, lengkap dengan No. Polisi dan Merk/Tipe
   > kendaraan. Di Beranda dan detail dokumen, pengingat STNK memakai jadwal
   > yang **paling dekat** jatuhnya (mis. “Pajak Tahunan: Habis 20 hari lagi”),
   > sedangkan jadwal satunya tetap tampil di detail dokumen.

3. Klik **💾 Simpan Dokumen**. Dokumen langsung masuk hitungan kategori
   di Beranda dan daftar di menu Dokumen.

### E. Melihat, mencari, dan mengelola dokumen

- **Beranda**: ketuk kategori (mis. *Paspor*) untuk langsung membuka daftar
  berisi kategori itu. Bagian **⏰ Segera kedaluwarsa** menampilkan dokumen
  yang paling dekat jatuhnya (termasuk yang sudah lewat, ditandai merah).
- **Menu Dokumen**: ketik kata kunci di kotak pencarian (termasuk mencari
  nomor dokumen/keterangan), saring dengan chip kategori, atau pilih
  pemilik dari dropdown anggota.
- **Ketuk kartu dokumen** untuk membuka detailnya, lalu:
  - **⬇ Unduh** — mengunduh file asli bila tersimpan; bila belum ada,
    yang terunduh ringkasan dokumen `.txt`.
  - **✎ Edit** — membuka kembali form isian untuk diperbaiki.
  - **🗑 Hapus** — menghapus dokumen dari arsip (akan diminta konfirmasi).

### F. Menghubungkan Google Drive (khusus Ayah & Ibu)

1. Buka menu **Keluarga** → panel **☁️ Penyimpanan Google Drive**
   (hanya baris Ayah & Ibu yang muncul).
2. Klik **☁️ Hubungkan** pada nama yang bersangkutan.
3. Bila **Client ID Google** sudah terisi (konstanta `GOOGLE_CLIENT_ID`
   di kode, atau kolom Client ID di menu Atur), akan terbuka login Google
   asli dengan izin terbatas `drive.file`. Tanpa Client ID, yang tampil
   adalah simulasi demo yang jelas dilabeli — cukup isi email untuk mencoba alurnya.
4. Status berubah menjadi *✓ Terhubung*. Untuk melepas, klik **Putuskan**.
   Anak-anak tidak memiliki tombol ini dan tidak bisa menghubungkannya.

### G. Cadangan & pengaturan (menu Atur)

- **👤 Akun Saya** — melihat akun yang sedang masuk dan tombol Keluar.
- **🎨 Tema Warna** — memilih palet aplikasi: 6 preset lembut (Lilac Soft,
  Rose Soft, Ocean Soft, Mint Soft, Peach Soft, Slate) atau **warna bebas**
  lewat pemilih warna — latar, kartu, dan aksen dibuatkan otomatis dari
  warna pilihanmu. Perubahan langsung tampil dan tersimpan.
- **Profil Arsip** — mengganti nama aplikasi & subjudul yang tampil di atas.
- **☁️ Google Drive** — status koneksi Ayah/Ibu + kolom Client ID.
- **💾 Cadangan Data** — **Export** untuk mengunduh seluruh data (anggota,
  dokumen, pengguna) sebagai file JSON; **Import** untuk memulihkannya di
  perangkat lain. Lakukan export berkala sebagai cadangan.
- **🗑️ Kosongkan Data** — reset aplikasi kembali kosong, atau hapus semua
  dokumen saja. Hati-hati: tindakan ini permanen.

## 4. Tips agar arsip selalu rapi

1. **Satu pola nama untuk semua** — judul & nama file pindaian sama-sama
   memakai format `Kategori – Nama Anggota` (mis. `Paspor – Macha`).
2. **Isi tanggal kedaluwarsa Paspor/Sertifikat** — tanpa tanggal itu,
   pengingat “segera kedaluwarsa” tidak bisa bekerja untuk dokumen tersebut.
3. **Catat lokasi fisik aslinya** di kolom Keterangan (mis. “map biru,
   lemari arsip”) — arsip digital dan aslinya saling melengkapi.
4. **Export cadangan JSON berkala** bila memakai versi browser biasa,
   karena data browser bisa hilang bila data situs dibersihkan.

## 5. Pertanyaan umum

- **Tombol Daftar tidak bisa diklik?** Berarti jawaban konfirmasi kepala
  keluarga belum **Ya** — pilih *Ya* dulu.
- **“Email belum terdaftar” saat masuk?** Pakai tab *Daftar* dan daftar
  sebagai kepala keluarga, atau periksa lagi ejaan email-nya.
- **Foto profil tidak berubah?** Foto otomatis dikecilkan; bila gambar
  terlalu besar/gagal, coba pilih foto JPG lain yang lebih kecil.
- **Dokumen bertanda “Sudah kedaluwarsa”?** Artinya tanggal kedaluwarsa
  yang kamu isi sudah lewat hari ini — perbarui dokumennya, lalu perbarui
  tanggalnya lewat **Edit**.
