# 📱 Arsip Keluarga — APK Android

Aplikasi Android pembungkus WebView untuk web app yang sudah live di
**https://bebeicon.github.io/arsipkeluarga/** (redirector GitHub Pages →
Google Apps Script). Ikon lilac di launcher, tombol Back mengikuti riwayat
halaman web, pemilih file untuk upload foto/dokumen, dan unduhan tersimpan
ke folder **Download** HP.

## File APK yang sudah jadi

**`ArsipKeluarga-debug.apk`** (di folder ini) —± sudah ditandatangani
debug key, langsung bisa dipasang di HP Android (min. Android 7 / API 24).

### Cara memasang di HP

1. Salin `ArsipKeluarga-debug.apk` ke HP (kabel USB, Bluetooth, atau kirim
   lewat chat ke diri sendiri — jangan lewat WA ke orang lain dulu sebelum ukurannya utuh).
2. Di HP, ketuk file APK itu.
3. Bila muncul peringatan “install blocked / unknown source”, pilih
   **Settings/Allow** → aktifkan *Allow from this source* untuk aplikasi
   File Manager (atau browser) yang kamu pakai membuka file.
4. Ketuk **Install**, lalu **Open**. Aplikasi akan membuka
   `bebeicon.github.io/arsipkeluarga` dan langsung diarahkan ke
   Google Apps Script (halaman login).
5. Ikon **Arsip Keluarga** lilac muncul di launcher seperti aplikasi biasa.

## Membangun ulang dari sumber (di komputer ini)

Proyek ini standar Android Studio (Java murni, tanpa dependensi eksternal):

- Buka folder `apk-android/` di **Android Studio** → *Trust project* → tunggu *Gradle sync*.
  Di komputer ini SDK ada di `D:\Android\Sdk` (sudah tertulis di `local.properties`);
  di komputer lain arahkan ke folder SDK masing-masing.
- **Build → Build APK(s)**. Hasilnya di
  `app/build/outputs/apk/debug/app-debug.apk`.

Lewat terminal (PowerShell) juga bisa, contoh di komputer ini:

```powershell
$env:JAVA_HOME = "C:\Users\DIV 2\.jdks\jbr-21.0.11"
cd D:\myDocument\Default Project\apk-android
.\gradlew.bat assembleDebug
```

### Ganti alamat web / nama aplikasi

- Alamat tujuan: `APP_URL` di
  `app/src/main/java/com/arsipkeluarga/app/MainActivity.java`
- Nama di launcher: `app_name` di `res/values/strings.xml`
- Paket aplikasi: `applicationId`/`namespace` di `app/build.gradle.kts`

## Catatan jujur

- Ini APK **debug-signed** — untuk pasang langsung/sampingan (*sideload*) ke
  HP sendiri/keluarga. Untuk rilis Play Store perlu build **release AAB**
  dengan upload key sendiri (menu *Build → Generate Signed App Bundle*).
- Login Google asli (popup OAuth) kadang diblokir Google di dalam WebView
  (“browser may not be secure”). Di dalam APK, alur **Daftar/Masuk manual
  (demo)** tetap berfungsi penuh; tombol Google asli lebih andal dibuka
  langsung di browser Chrome.
- Aplikasi ini membungkus web yang sama, jadi data tetap tersimpan di
  Google Apps Script/Drive seperti versi browser — bukan data terpisah.
