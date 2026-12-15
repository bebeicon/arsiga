# 📱 Arsip Keluarga — Versi Google Apps Script

Versi ini bisa dibuka di **browser apa pun** (Chrome, Edge, Firefox, Safari, di HP maupun laptop)
lewat satu URL Web App. Datanya disimpan di **Google Drive pemilik proyek**
(folder `Arsip Keluarga — Apps Script Data` → file `arsip-state-v2.json`),
jadi dibuka dari perangkat/browser lain pun isinya sama — tidak lagi terbatas
di `localStorage` satu browser.

## Isi folder ini

| File | Fungsi |
|---|---|
| `Code.gs` | Server Apps Script: menyajikan halaman + menyimpan/memuuat data JSON di Drive |
| `index.html` | Tampilan aplikasi (sama persis dengan versi browser biasa, ditambah jembatan `google.script.run`). Di luar Apps Script file ini tetap berfungsi dengan `localStorage`. |
| `README-GAS.md` | Panduan ini |

## Cara deploy (±3 menit)

1. Buka [script.google.com](https://script.google.com) dengan akun Google
   calon pemilik proyek (mis. kepala keluarga) → **New project**.
2. Hapus isi `Code.gs` bawaan, lalu tempel seluruh isi file `Code.gs` dari folder ini.
3. Di panel kiri **Files → + → HTML**, buat file bernama persis `index`.
   Hapus isinya, lalu tempel seluruh isi `index.html` dari folder ini.
4. Klik **Deploy → New deployment → Web app**:
   - *Description*: `Arsip Keluarga`
   - *Execute as*: **Me** (data tersimpan di Drive akun deployer)
   - *Who has access*: **Anyone** (keluarga membuka dari akun masing-masing)
5. Klik **Deploy** → izinkan akses Drive saat diminta → salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. URL itu yang dibagikan ke keluarga / disimpan di layar utama HP
   (*Add to Home Screen* di menu browser).

> Pertama kali dibuka dari URL baru, aplikasi tampil **kosong** (tanpa
> anggota/dokumen). Tambahkan anggota keluarga lewat menu **Keluarga** —
> data pertama akan membuat file `arsip-state-v2.json` di Drive deployer
> dan tersimpan di sana.

## URL pendek sendiri (mis. `/arsipkeluarga`)

URL `script.google.com/macros/s/.../exec` dari Google tidak bisa diganti
namanya. Untuk alamat pendek pilihanmu, pakai file redirector di folder
`../redirect/` — panduan lengkapnya di `../redirect/README.md`. Intinya:
isi `GAS_URL` dengan URL `/exec` di atas, upload file itu ke hosting statis
apa pun, dan pengunjung akan dialihkan dari alamat pendekmu ke Web App ini.

## Memperbarui setelah ada perubahan kode

1. Tempel ulang `Code.gs` / `index.html` yang berubah di editor Apps Script.
2. **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.**
   (Tanpa *New version*, URL lama tetap menjalankan kode lama.)

## Catatan penting

- ⚠️ **Keamanan**: dengan *Execute as: Me* + *Anyone*, **siapa pun yang punya
  URL bisa melihat dan mengubah seluruh arsip** (termasuk foto). Jaga URL-nya
  seperti kata sandi — bagikan hanya ke keluarga. Alternatif yang lebih aman:
  deploy dengan *Who has access* terbatas, atau domain Google Workspace.
- 💾 Data tersimpan sebagai satu file `arsip-state.json`. Untuk cadangan,
  unduh file itu dari Drive, atau pakai **Export JSON** di menu Atur aplikasi.
- ☁️ Koneksi **Google Drive khusus Ayah & Ibu** di dalam aplikasi tetap
  berfungsi seperti versi browser (mode demo bila Google Client ID belum
  diisi); login OAuth Google asli lebih andal dijalankan dari hosting web
  biasa, karena sandbox Apps Script bisa memblokir popup pihak ketiga.
- 🧩 File ini **tidak butuh** `manifest.webmanifest` / `icon.svg` — semua
  aset sudah inline di `index.html`.
