# 🔗 URL Pendek Sendiri — Redirector `arsipkeluarga`

URL Web App Google Apps Script **tidak bisa diganti namanya** oleh Google —
bentuknya selalu panjang dan acak:

```
https://script.google.com/macros/s/AKfycb...panjang.../exec
```

Solusinya: taruh satu file kecil `arsipkeluarga.html` ini di hosting statis
apa pun, sehingga alamatnya menjadi pendek sesuai pilihanmu, misalnya:

```
https://domainkamu.com/arsipkeluarga
https://username.github.io/arsipkeluarga   (GitHub Pages: file di root repo / folder)
https://proyekkamu.netlify.app/arsipkeluarga.html
```

## Cara pakai

1. Deploy dulu aplikasinya di Google Apps Script (lihat
   `../google-apps-script/README-GAS.md`) dan salin **Web app URL**-nya.
2. Buka `arsipkeluarga.html`, ganti nilai `GAS_URL` di bagian atas `<script>`
   dengan URL `/exec` tersebut.
3. Upload file ini ke hosting statis pilihanmu, sesuaikan jalurnya:
   - **GitHub Pages**: commit file ini ke root repo (atau folder
     `arsipkeluarga/index.html`) → akses di `https://<user>.github.io/<repo>/arsipkeluarga`.
   - **Netlify / Vercel / Cloudflare Pages**: upload file ini apa adanya →
     akses di `<domain>/arsipkeluarga.html`.
   - **Hosting/domain sendiri** (cPanel dll): upload ke folder web root →
     `<domain>/arsipkeluarga.html`.
4. Pengunjung membuka alamat pendek itu → otomatis dialihkan ke URL
   Apps Script (query string & hash ikut diteruskan).

Alternatif tanpa hosting: buat redirect 301 di panel domain/Cloudflare
**Redirect Rules**:

```
arsipkeluarga → https://script.google.com/macros/s/<ID_KAMU>/exec
```

atau pakai pemendek URL (Bitly, dll) dengan nama bebas `arsipkeluarga`.
Cukup ganti `GAS_URL` di file ini kapan pun URL deploy Apps Script berubah
atas versi baru — alamat pendeknya tidak ikut berubah.
