// Konfigurasi publik Firebase Web App (aman ditaruh di GitHub Pages publik;
// akses tulis & data privat dikunci sepenuhnya oleh firestore.rules & Auth UID).
// Ganti ISI_AUTH_DOMAIN dan ISI_STORAGE_BUCKET dengan nilai dari Project Settings -> Your apps.

export const firebaseConfig = {
  apiKey: "AIzaSyCA1L3_zjkR2CR-z7BLjHPAJwJhVuKMAQ0",
  authDomain: "ISI_AUTH_DOMAIN",
  projectId: "rakitpc-61f5c",
  storageBucket: "ISI_STORAGE_BUCKET",
  messagingSenderId: "94542057192",
  appId: "1:94542057192:web:2ef4b6b207182a286c035d"
};

export const ADMIN_UID = "CqJzUspZYBcL2NnkCKx6ZN9rwHr2";
