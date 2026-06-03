# Absensi Karyawan Sederhana

Halaman admin sederhana untuk absensi karyawan menggunakan **Backstrap** UI framework — dengan desain UI/UX premium yang dikustomisasi secara menyeluruh.

## 🚀 Fitur

### Halaman List (`list.html`)
- Tabel data absensi karyawan dengan kolom: No, Nama, Alamat, Jenis Kelamin, Tanggal Absen, Jam Masuk, Jam Keluar, Aksi
- **Search** — Pencarian nama karyawan secara real-time (live filtering)
- **Sort** ascending/descending pada kolom: Nama, Tanggal Absen, Jam Masuk, Jam Keluar (dilengkapi ikon interaktif Tabler Icons)
- **Pagination** — 5 data per halaman dengan navigasi prev/next/nomor halaman
- **Delete** dengan konfirmasi modal SweetAlert2
- **Toast notification** setelah berhasil menghapus data
- 15 data dummy otomatis di-seed saat pertama kali dibuka

### Halaman Form (`form.html`)
- Mode **Tambah** dan **Edit** (deteksi otomatis via query parameter `?id=`)
- Field: Nama, Alamat, Jenis Kelamin, Tanggal Absen, Jam Masuk, Jam Keluar
- **Validasi lengkap**:
  - Nama: wajib diisi, minimal 3 karakter
  - Alamat: wajib diisi
  - Jenis Kelamin: wajib dipilih
  - Tanggal Absen: wajib diisi, **harus tahun 2026**, tidak boleh masa depan
  - Jam Masuk: wajib diisi
  - Jam Keluar: wajib diisi, harus lebih dari Jam Masuk, **minimal 8 jam kerja**
- Pesan error validasi real-time di bawah setiap field
- Scroll otomatis ke error pertama saat submit gagal

### Desain UI/UX
- Font modern **Inter** (Google Fonts)
- Glassmorphism navbar (semi-transparan + backdrop blur)
- Card dengan rounded corners (16px) dan soft shadow
- Micro-animations: hover effects, focus glow, fade-in transitions
- Responsive layout untuk desktop & mobile
- **SweetAlert2** untuk konfirmasi & notifikasi (mengganti alert/confirm bawaan browser)

## 🛠️ Teknologi

| Teknologi | Keterangan |
|-----------|------------|
| **Backstrap** | Bootstrap 4 Admin Template ([backstrap.net](https://backstrap.net/)) |
| **HTML5, CSS3, Vanilla JS** | Tidak menggunakan framework JS |
| **localStorage** | Simulasi database di browser |
| **SweetAlert2** | Modal & toast notification |
| **Tabler Icons** | Ikon SVG modern untuk sort indicator |
| **Google Fonts (Inter)** | Tipografi premium |

## 📁 Struktur File

```
project/
├── index.html          ← Redirect ke halaman list
├── list.html           ← Halaman daftar absensi (Search, Sort, Pagination, Delete)
├── form.html           ← Halaman input / edit absensi (Validasi lengkap)
├── js/
│   ├── data.js         ← CRUD logic + localStorage + seed data
│   ├── list.js         ← Render tabel, search, sort, pagination, delete
│   └── form.js         ← Validasi form, mode tambah/edit
├── css/
│   └── custom.css      ← Custom design system (variables, components, responsive)
└── README.md
```

## 💻 Cara Menjalankan

1. Clone repository ini
2. Buka file `index.html` atau `list.html` langsung di browser
3. Tidak perlu instalasi apapun — langsung jalan!

> **Catatan:** Memerlukan koneksi internet untuk memuat CSS dan JS dari CDN (Backstrap, SweetAlert2, Tabler Icons, Google Fonts).

## 📝 Lisensi

Dibuat untuk keperluan Technical Test Frontend Web Developer.
