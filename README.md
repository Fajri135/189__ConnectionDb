# 189_ConnectionDb

Proyek ini adalah implementasi Express.js untuk melakukan koneksi ke database PostgreSQL dan mengambil data (GET method) dari tabel `biodata`. Proyek ini dibuat untuk memenuhi tugas Praktikum Pengembangan Web Service.

## Struktur Database
- **Database:** `mahasiswa`
- **Tabel:** `biodata`
- **Kolom:**
  - `id` (SERIAL PRIMARY KEY)
  - `nama` (VARCHAR)
  - `nim` (VARCHAR)
  - `kelas` (VARCHAR)

## Persiapan Instalasi
1. Pastikan Node.js dan PostgreSQL sudah terinstal.
2. Clone repository ini ke komputer lokal.
3. Buka terminal di dalam folder proyek dan jalankan perintah:
   ```bash
   npm install
   ```
4. Sesuaikan kredensial database (password) di dalam file `index.js` agar sesuai dengan konfigurasi PostgreSQL lokal.

## Cara Menjalankan Server
Jalankan perintah berikut di terminal:
```bash
npm run dev
```
atau
```bash
node index.js
```

## Uji Coba (Testing)
Buka Postman atau Browser, lalu akses endpoint berikut:
**GET** `http://localhost:3000/api/biodata`

---
### Screenshot Hasil GET Data (Browser/Postman)
*(Silakan edit file ini dan tambahkan screenshot / gambar hasil dari Postman atau browser di sini setelah kode berhasil dijalankan)*
