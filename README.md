# Rakit PC Tracker

Pelacakan multi-pembeli dan portofolio rakitan berbasis HTML/CSS/ES Modules, Firebase Authentication, dan Cloud Firestore. Frontend statis di-host pada subpath `/rakitpc/`; aplikasi tidak memakai Firebase Storage maupun API pelacakan berbayar.

## Pemilik

Proyek publik milik `wawancellcomp` (`wawancellcomp/rakitpc`). Admin aplikasi dibatasi ke UID yang didefinisikan di `firebase-config.js`.

## Fitur

- Pembeli membuka satu pesanan dengan URL `./index.html?order=<orderId>` atau mengisi kode pesanan pada form.
- Admin mengelola beberapa ringkasan pesanan dan komponen/status di subkoleksi setiap pesanan.
- Informasi modal, toko, link pembelian, digit verifikasi kurir, dan catatan internal tersimpan pada dokumen `orders_private` khusus Admin.
- Galeri hanya menampilkan kartu `published == true`; gambar ditautkan dari `./assets/gallery/` atau URL publik, bukan Firebase Storage.
- Status pengiriman menggunakan tautan kurir eksternal; aplikasi tidak mengambil data resi otomatis.

## Struktur

- `index.html` — lookup dan pelacakan satu pesanan untuk pembeli.
- `admin.html` — login Admin, selector pesanan, manajemen komponen/data privat, impor/ekspor privat per pesanan, dan pengelolaan galeri.
- `galeri.html` — grid portofolio publik.
- `shared.js` — status, kurir, formatter, dan template item Ryzen 5 5500.
- `styles.css` — gaya bersama responsif.
- `firebase-config.js` — konfigurasi publik Firebase Web App dan UID Admin.
- `firestore.rules` — kontrol akses Firestore.

## Skema Firestore

- `orders/{orderId}` — ringkasan publik: judul, subjudul, label pembeli, harga paket, DP, catatan, waktu pembaruan.
- `orders/{orderId}/items/{itemId}` — komponen, harga jual, status, kurir, resi, lokasi, ETA, serta riwayat yang boleh dilihat pembeli.
- `orders_private/{orderId}/items/{itemId}` — modal, nama/ID toko, tautan pembelian, 5 digit HP kurir, serta catatan internal; hanya Admin.
- `gallery/{buildId}` — kartu portofolio; pembaca publik hanya boleh membaca dokumen yang dipublikasikan.

Pembeli boleh `get` satu dokumen `orders/{orderId}` dan membaca daftar item hanya pada subkoleksi pesanan itu. Pembeli tidak diberi izin `list` pada koleksi induk `orders`.

## Setup dan penggunaan

1. Pada Firebase Console → **Project settings → Your apps**, gunakan konfigurasi Web App yang benar di `firebase-config.js`. `apiKey`, `authDomain`, dan `storageBucket` merupakan nilai khusus proyek; jangan menebaknya. `storageBucket` hanya metadata konfigurasi dan aplikasi ini tidak menggunakan Storage.
2. Aktifkan Cloud Firestore serta Firebase Authentication Email/Password. Tambahkan domain hosting Anda pada **Authentication → Settings → Authorized domains**.
3. Tempel seluruh isi `firestore.rules` di **Firestore Database → Rules**, lalu klik **Publish**. Aturan terbaru wajib dipublikasikan sebelum fitur multi-pesanan berjalan.
4. Host file di root situs atau subpath `/rakitpc/`. Semua aset internal memakai path relatif agar keduanya berfungsi.
5. Buka `admin.html`, masuk sebagai Admin, lalu pilih **+ Pesanan Baru** dan buat dari template Ryzen 5 5500 atau kosong. Gunakan **Salin Link Pembeli** untuk membagikan link berisi `orderId`.
6. Pilih tab **Kelola Galeri** untuk menambah kartu. Pakai URL gambar statis yang ringan (WebP/JPG maksimal 400 KB) dan centang **Publikasikan** agar kartu terlihat di `galeri.html`.
7. Cadangkan/imporkan JSON privat hanya dari panel Admin. File backup berisi data rahasia: simpan di lokasi lokal yang aman dan jangan unggah ke repo publik.

## Privasi

Jangan menyimpan harga modal, margin, tautan toko, nomor HP, kata sandi Admin, atau backup privat dalam file publik. Aturan Firestore adalah batas keamanan utama; UI tersembunyi bukan pengganti Security Rules.
