/**
 * data.js — CRUD Logic + localStorage
 * Mengelola data absensi karyawan menggunakan localStorage
 */

const STORAGE_KEY = 'absensi_karyawan';

/**
 * Generate UUID v4 sederhana
 * @returns {string} UUID string
 */
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

/**
 * Ambil semua data dari localStorage
 * @returns {Array} Array of absensi objects
 */
const getAllData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

/**
 * Simpan seluruh array data ke localStorage
 * @param {Array} data - Array data absensi
 */
const setAllData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

/**
 * Ambil satu data berdasarkan ID
 * @param {string} id - UUID record
 * @returns {Object|null} Object absensi atau null
 */
const getById = (id) => {
  const data = getAllData();
  return data.find((item) => item.id === id) || null;
};

/**
 * Tambah data baru (generate ID otomatis)
 * @param {Object} obj - Data absensi tanpa id
 * @returns {Object} Data yang baru disimpan
 */
const saveData = (obj) => {
  const data = getAllData();
  const newRecord = {
    id: generateId(),
    nama: obj.nama,
    alamat: obj.alamat,
    jenisKelamin: obj.jenisKelamin,
    tanggalAbsen: obj.tanggalAbsen,
    jamMasuk: obj.jamMasuk,
    jamKeluar: obj.jamKeluar,
    createdAt: Date.now(),
  };
  data.push(newRecord);
  setAllData(data);
  return newRecord;
};

/**
 * Update data berdasarkan ID
 * @param {Object} obj - Data absensi dengan id
 * @returns {Object|null} Data yang diupdate atau null jika tidak ditemukan
 */
const updateData = (obj) => {
  const data = getAllData();
  const index = data.findIndex((item) => item.id === obj.id);
  if (index === -1) return null;

  data[index] = {
    ...data[index],
    nama: obj.nama,
    alamat: obj.alamat,
    jenisKelamin: obj.jenisKelamin,
    tanggalAbsen: obj.tanggalAbsen,
    jamMasuk: obj.jamMasuk,
    jamKeluar: obj.jamKeluar,
  };
  setAllData(data);
  return data[index];
};

/**
 * Hapus data berdasarkan ID
 * @param {string} id - UUID record yang akan dihapus
 * @returns {boolean} true jika berhasil dihapus
 */
const deleteData = (id) => {
  const data = getAllData();
  const filtered = data.filter((item) => item.id !== id);
  if (filtered.length === data.length) return false;
  setAllData(filtered);
  return true;
};

/**
 * Isi 15 data dummy jika localStorage kosong
 */
const seedData = () => {
  if (getAllData().length > 0) return;

  const namaList = [
    { nama: 'Ahmad Fauzi', alamat: 'Jl. Merdeka No. 10, Jakarta Pusat', jk: 'Laki-laki' },
    { nama: 'Siti Nurhaliza', alamat: 'Jl. Sudirman No. 25, Bandung', jk: 'Perempuan' },
    { nama: 'Budi Santoso', alamat: 'Jl. Diponegoro No. 5, Semarang', jk: 'Laki-laki' },
    { nama: 'Dewi Lestari', alamat: 'Jl. Gatot Subroto No. 18, Surabaya', jk: 'Perempuan' },
    { nama: 'Rizky Pratama', alamat: 'Jl. Ahmad Yani No. 32, Yogyakarta', jk: 'Laki-laki' },
    { nama: 'Anisa Rahma', alamat: 'Jl. Pahlawan No. 7, Malang', jk: 'Perempuan' },
    { nama: 'Hendra Wijaya', alamat: 'Jl. Imam Bonjol No. 14, Medan', jk: 'Laki-laki' },
    { nama: 'Putri Ayu', alamat: 'Jl. Veteran No. 21, Denpasar', jk: 'Perempuan' },
    { nama: 'Fajar Nugroho', alamat: 'Jl. Kartini No. 9, Solo', jk: 'Laki-laki' },
    { nama: 'Maya Sari', alamat: 'Jl. Thamrin No. 30, Makassar', jk: 'Perempuan' },
    { nama: 'Eko Prasetyo', alamat: 'Jl. Hasanuddin No. 11, Palembang', jk: 'Laki-laki' },
    { nama: 'Rina Wulandari', alamat: 'Jl. Gajah Mada No. 8, Pontianak', jk: 'Perempuan' },
    { nama: 'Dimas Arya', alamat: 'Jl. Pemuda No. 16, Balikpapan', jk: 'Laki-laki' },
    { nama: 'Lina Marlina', alamat: 'Jl. Asia Afrika No. 22, Bandung', jk: 'Perempuan' },
    { nama: 'Yoga Aditya', alamat: 'Jl. Mangkubumi No. 3, Yogyakarta', jk: 'Laki-laki' },
  ];

  const dummyData = namaList.map((item, index) => {
    // Buat tanggal absen di bulan Mei 2026 (beragam)
    const day = (index % 28) + 1;
    const tanggal = `2026-05-${String(day).padStart(2, '0')}`;

    // Variasi jam masuk antara 07:00 - 09:00
    const jamMasukHour = 7 + (index % 3);
    const jamMasukMin = (index * 7) % 60;
    const jamMasuk = `${String(jamMasukHour).padStart(2, '0')}:${String(jamMasukMin).padStart(2, '0')}`;

    // Variasi jam keluar antara 16:00 - 18:00
    const jamKeluarHour = 16 + (index % 3);
    const jamKeluarMin = (index * 11) % 60;
    const jamKeluar = `${String(jamKeluarHour).padStart(2, '0')}:${String(jamKeluarMin).padStart(2, '0')}`;

    return {
      id: generateId(),
      nama: item.nama,
      alamat: item.alamat,
      jenisKelamin: item.jk,
      tanggalAbsen: tanggal,
      jamMasuk: jamMasuk,
      jamKeluar: jamKeluar,
      createdAt: Date.now() - (15 - index) * 86400000, // biar createdAt beda-beda
    };
  });

  setAllData(dummyData);
};

// Jalankan seed saat file dimuat
seedData();
