# Absensi Karyawan Sederhana

Halaman admin sederhana untuk absensi karyawan menggunakan **Backstrap** UI framework.

## 🚀 Fitur

### Halaman List (`list.html`)
- Tabel data absensi karyawan dengan kolom: No, Nama, Alamat, Jenis Kelamin, Tanggal Absen, Jam Masuk, Jam Keluar, Aksi
- **Sort** ascending/descending pada kolom: Nama, Tanggal Absen, Jam Masuk, Jam Keluar (dilengkapi animasi ikon interaktif Tabler Icons)
- **Pagination** — 5 data per halaman dengan navigasi prev/next/nomor halaman
- Tombol **Edit** dan **Delete** di setiap baris
- Desain antarmuka (UI/UX) premium yang bersih dan modern dengan font Inter
- 15 data dummy otomatis di-seed saat pertama kali dibuka

### Halaman Form (`form.html`)
- Mode **Tambah** dan **Edit** (deteksi otomatis via query parameter `?id=`)
- Field: Nama, Alamat, Jenis Kelamin, Tanggal Absen, Jam Masuk, Jam Keluar
- **Validasi lengkap**:
  - Nama: wajib diisi, minimal 3 karakter
  - Alamat: wajib diisi
  - Jenis Kelamin: wajib dipilih
  - Tanggal Absen: wajib diisi, tidak boleh masa depan
  - Jam Masuk: wajib diisi
  - Jam Keluar: wajib diisi, harus lebih dari Jam Masuk
- Pesan error validasi di bawah field yang salah

## 🛠️ Teknologi

- **Backstrap** (https://backstrap.net/) — Bootstrap 4 Admin Template
- **HTML5, CSS3, Vanilla JavaScript**
- **localStorage** — Simulasi database di browser
- Tidak memerlukan backend

## 📁 Struktur File

```
project/
├── index.html          ← Redirect ke halaman list
├── list.html           ← Halaman daftar absensi
├── form.html           ← Halaman input / edit absensi
├── js/
│   ├── data.js         ← CRUD logic + localStorage
│   ├── list.js         ← Logic untuk halaman list
│   └── form.js         ← Logic untuk halaman form
├── css/
│   └── custom.css      ← Override style
└── README.md
```

## 💻 Cara Menjalankan

1. Clone repository ini
2. Buka file `index.html` atau `list.html` langsung di browser
3. Tidak perlu instalasi apapun — langsung jalan!

> **Catatan:** Memerlukan koneksi internet untuk memuat CSS dan JS dari CDN Backstrap.

## 📸 Preview

- Halaman list menampilkan tabel absensi karyawan yang bisa di-sort dan di-paginasi
- Halaman form untuk input/edit data absensi dengan validasi lengkap
- Data tersimpan di **localStorage** browser

## 📝 Lisensi

Dibuat untuk keperluan Technical Test Frontend Web Developer.
