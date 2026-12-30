# Tracker Rakit PC (GitHub Pages + Firebase Spark)

Dashboard pelacakan komponen & nomor resi semi-otomatis (tanpa API cek resi, 100% gratis di Firebase Spark Plan + GitHub Pages).

## Struktur File
- `index.html` — Halaman publik untuk **pembeli** (*read-only*, tanpa data modal/margin/link pembelian).
- `admin.html` — Panel **Admin** (login Email/Password Firebase Auth, terkunci ke `ADMIN_UID`).
- `firebase-config.js` — Konfigurasi publik Web App Firebase.
- `shared.js` — Tahapan status, daftar kurir, utilitas format, dan data awal publik.
- `styles.css` — Desain responsif (HP & PC).
- `firestore.rules` — Aturan keamanan Cloud Firestore (tempel ke Firebase Console → Firestore → Rules → **Publish**).

## Langkah Menjalankan (Pertama Kali)
1. **Lengkapi `firebase-config.js`:** Ganti `ISI_AUTH_DOMAIN` dan `ISI_STORAGE_BUCKET` sesuai tab **Project Settings → Your apps** di Firebase Console, dan pastikan `apiKey` cocok karakter demi karakter.
2. **Pasang `firestore.rules`:** Buka Firebase Console → **Firestore Database → Rules**, ganti seluruh isinya dengan isi `firestore.rules`, lalu klik **Publish**.
3. **Tambahkan Authorized Domain:** Di Firebase Console → **Authentication → Settings → Authorized domains → Add domain**, tambahkan domain GitHub Pages Anda (tanpa protokol).
4. **Push ke GitHub & aktifkan GitHub Pages:**
   - Push folder ini ke repo publik `wawancellcomp/rakitpc`.
   - Buka **Settings → Pages → Build and deployment**: *Source* = `Deploy from a branch`, *Branch* = `main`, folder = `/ (root)`, lalu **Save**.
5. **Inisialisasi Data:**
   - Buka `admin.html` di alamat GitHub Pages Anda → login dengan akun Admin.
   - Klik **Inisialisasi Data Awal (Publik)** untuk mengisi seluruh komponen Ryzen 5 5500 + slot opsional.
   - Klik **Impor Data Privat (JSON)** dan pilih file `rakitpc_data_privat_JANGAN_UPLOAD.json` dari folder `Downloads` agar harga modal & tautan toko Shopee masuk ke koleksi privat `orders_private`.

## Keamanan
- Jangan pernah menaruh harga modal, margin, link supplier rahasia, kata sandi Admin, atau file JSON privat di dalam repository publik ini.
