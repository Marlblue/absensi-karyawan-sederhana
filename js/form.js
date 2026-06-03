/**
 * form.js — Logic untuk halaman form absensi
 * Menangani input baru dan edit data yang sudah ada
 */

let editId = null;

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  // Cek apakah mode edit
  const params = new URLSearchParams(window.location.search);
  editId = params.get('id');

  if (editId) {
    setupEditMode(editId);
  } else {
    setupAddMode();
  }

  // Set min & max tanggal di elemen HTML
  const dateInput = document.getElementById('tanggalAbsen');
  const todayStr = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('max', todayStr); // Max hari ini
  dateInput.setAttribute('min', '2026-01-01'); // Min awal tahun 2026

  // Pasang event listener
  document.getElementById('absensiForm').addEventListener('submit', handleSubmit);
  document.getElementById('btnBatal').addEventListener('click', () => {
    window.location.href = 'list.html';
  });

  // Real-time validation: hapus error saat user mulai mengetik
  document.querySelectorAll('.form-control').forEach((input) => {
    input.addEventListener('input', () => clearFieldError(input));
    input.addEventListener('change', () => clearFieldError(input));
  });
});

// ============ MODE SETUP ============

/**
 * Setup form dalam mode Tambah
 */
const setupAddMode = () => {
  document.getElementById('formTitle').textContent = 'Tambah Absensi Baru';
  document.getElementById('formSubtitle').textContent = 'Isi data absensi karyawan di bawah ini';
  document.getElementById('btnSubmit').innerHTML = 'Simpan';
  document.getElementById('breadcrumbActive').textContent = 'Tambah Absensi';
  
  // Set default tanggal absen = hari ini (jika tahun 2026)
  const today = new Date();
  if (today.getFullYear() === 2026) {
    document.getElementById('tanggalAbsen').value = today.toISOString().split('T')[0];
  }
};

/**
 * Setup form dalam mode Edit, load data existing
 * @param {string} id - UUID record yang akan diedit
 */
const setupEditMode = (id) => {
  const data = getById(id);

  if (!data) {
    Swal.fire({
      title: 'Error!',
      text: 'Data tidak ditemukan!',
      icon: 'error',
      confirmButtonColor: '#4f46e5'
    }).then(() => {
      window.location.href = 'list.html';
    });
    return;
  }

  document.getElementById('formTitle').textContent = 'Edit Data Absensi';
  document.getElementById('formSubtitle').textContent = `Mengubah data absensi: ${data.nama}`;
  document.getElementById('btnSubmit').innerHTML = 'Update';
  document.getElementById('breadcrumbActive').textContent = 'Edit Absensi';

  // Isi form dengan data yang ada
  document.getElementById('nama').value = data.nama;
  document.getElementById('alamat').value = data.alamat;
  document.getElementById('jenisKelamin').value = data.jenisKelamin;
  document.getElementById('tanggalAbsen').value = data.tanggalAbsen;
  document.getElementById('jamMasuk').value = data.jamMasuk;
  document.getElementById('jamKeluar').value = data.jamKeluar;
};

// ============ VALIDATION ============

/**
 * Validasi semua field
 * @returns {boolean} true jika semua valid
 */
const validateForm = () => {
  let isValid = true;

  // Hapus semua error sebelumnya
  clearAllErrors();

  const nama = document.getElementById('nama').value.trim();
  const alamat = document.getElementById('alamat').value.trim();
  const jenisKelamin = document.getElementById('jenisKelamin').value;
  const tanggalAbsen = document.getElementById('tanggalAbsen').value;
  const jamMasuk = document.getElementById('jamMasuk').value;
  const jamKeluar = document.getElementById('jamKeluar').value;

  // Validasi Nama
  if (!nama) {
    showFieldError('nama', 'Nama wajib diisi');
    isValid = false;
  } else if (nama.length < 3) {
    showFieldError('nama', 'Nama minimal 3 karakter');
    isValid = false;
  }

  // Validasi Alamat
  if (!alamat) {
    showFieldError('alamat', 'Alamat wajib diisi');
    isValid = false;
  }

  // Validasi Jenis Kelamin
  if (!jenisKelamin) {
    showFieldError('jenisKelamin', 'Jenis kelamin wajib dipilih');
    isValid = false;
  }

  // Validasi Tanggal Absen
  if (!tanggalAbsen) {
    showFieldError('tanggalAbsen', 'Tanggal absen wajib diisi');
    isValid = false;
  } else {
    const selectedDate = new Date(tanggalAbsen);
    if (selectedDate.getFullYear() !== 2026) {
      showFieldError('tanggalAbsen', 'Tahun absen harus 2026');
      isValid = false;
    } else {
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (selectedDate > today) {
        showFieldError('tanggalAbsen', 'Tanggal absen tidak boleh di masa depan');
        isValid = false;
      } else if (selectedDate.getDay() === 0 || selectedDate.getDay() === 6) { // 0 = Minggu, 6 = Sabtu
        showFieldError('tanggalAbsen', 'Absen tidak berlaku pada hari libur (Sabtu/Minggu)');
        isValid = false;
      }
    }
  }

  // Validasi Jam Masuk
  if (!jamMasuk) {
    showFieldError('jamMasuk', 'Jam masuk wajib diisi');
    isValid = false;
  }

  // Validasi Jam Keluar
  if (!jamKeluar) {
    showFieldError('jamKeluar', 'Jam keluar wajib diisi');
    isValid = false;
  }

  // Validasi logika Jam Masuk & Keluar jika keduanya terisi
  if (jamMasuk && jamKeluar) {
    if (jamKeluar <= jamMasuk) {
      showFieldError('jamKeluar', 'Jam keluar harus lebih dari jam masuk');
      isValid = false;
    } else {
      // Cek selisih minimal 8 jam
      const masukParts = jamMasuk.split(':');
      const keluarParts = jamKeluar.split(':');
      const masukMins = parseInt(masukParts[0]) * 60 + parseInt(masukParts[1]);
      const keluarMins = parseInt(keluarParts[0]) * 60 + parseInt(keluarParts[1]);

      const diffMins = keluarMins - masukMins;
      if (diffMins < 8 * 60) {
        showFieldError('jamKeluar', 'Total jam kerja minimal 8 jam');
        isValid = false;
      }
    }
  }

  return isValid;
};

/**
 * Tampilkan error pada field tertentu
 * @param {string} fieldId - ID elemen input
 * @param {string} message - Pesan error
 */
const showFieldError = (fieldId, message) => {
  const field = document.getElementById(fieldId);
  field.classList.add('is-invalid');

  // Buat elemen error jika belum ada
  let errorEl = field.parentElement.querySelector('.invalid-feedback');
  if (!errorEl) {
    errorEl = document.createElement('div');
    errorEl.className = 'invalid-feedback';
    field.parentElement.appendChild(errorEl);
  }
  errorEl.textContent = message;
  errorEl.style.display = 'block';
};

/**
 * Hapus error dari satu field
 * @param {HTMLElement} field - Elemen input
 */
const clearFieldError = (field) => {
  field.classList.remove('is-invalid');
  const errorEl = field.parentElement.querySelector('.invalid-feedback');
  if (errorEl) {
    errorEl.style.display = 'none';
  }
};

/**
 * Hapus semua error di form
 */
const clearAllErrors = () => {
  document.querySelectorAll('.is-invalid').forEach((el) => {
    el.classList.remove('is-invalid');
  });
  document.querySelectorAll('.invalid-feedback').forEach((el) => {
    el.style.display = 'none';
  });
};

// ============ SUBMIT ============

/**
 * Handle form submit
 * @param {Event} e - Submit event
 */
const handleSubmit = (e) => {
  e.preventDefault();

  if (!validateForm()) {
    // Scroll ke error pertama
    const firstError = document.querySelector('.is-invalid');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError.focus();
    }
    return;
  }

  const formData = {
    nama: document.getElementById('nama').value.trim(),
    alamat: document.getElementById('alamat').value.trim(),
    jenisKelamin: document.getElementById('jenisKelamin').value,
    tanggalAbsen: document.getElementById('tanggalAbsen').value,
    jamMasuk: document.getElementById('jamMasuk').value,
    jamKeluar: document.getElementById('jamKeluar').value,
  };

  if (editId) {
    formData.id = editId;
    updateData(formData);
  } else {
    saveData(formData);
  }

  // Redirect ke halaman list
  window.location.href = 'list.html';
};
