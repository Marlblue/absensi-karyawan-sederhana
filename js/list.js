/**
 * list.js — Logic untuk halaman list absensi
 * Menangani render tabel, sort, pagination, delete
 */

// ============ STATE ============
let currentPage = 1;
const perPage = 5;
let sortColumn = 'createdAt';
let sortDirection = 'desc'; // 'asc' | 'desc'
let filteredData = [];

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  loadAndRender();

  // Pasang event listener sort pada header kolom
  document.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const column = th.getAttribute('data-sort');
      handleSort(column);
    });
  });
});

/**
 * Load data dan render tabel + pagination
 */
const loadAndRender = () => {
  filteredData = getAllData();
  sortData();
  renderTable();
  renderPagination();
  updateSortIcons();
};

// ============ SORT ============

/**
 * Handle klik sort pada kolom
 * @param {string} column - Nama kolom yang diklik
 */
const handleSort = (column) => {
  if (sortColumn === column) {
    sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    sortColumn = column;
    sortDirection = 'asc';
  }
  currentPage = 1;
  loadAndRender();
};

/**
 * Sort data berdasarkan kolom dan arah aktif
 */
const sortData = () => {
  filteredData.sort((a, b) => {
    let valA = a[sortColumn];
    let valB = b[sortColumn];

    // Untuk string, bandingkan lowercase
    if (typeof valA === 'string') {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }

    if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
    if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });
};

/**
 * Update ikon sort (▲▼) pada header kolom
 */
const updateSortIcons = () => {
  document.querySelectorAll('th[data-sort]').forEach((th) => {
    const column = th.getAttribute('data-sort');
    const icon = th.querySelector('.sort-icon');
    if (!icon) return;

    if (column === sortColumn) {
      icon.textContent = sortDirection === 'asc' ? ' ▲' : ' ▼';
      th.classList.add('active-sort');
    } else {
      icon.textContent = ' ▲▼';
      th.classList.remove('active-sort');
    }
  });
};

// ============ RENDER TABLE ============

/**
 * Render baris-baris tabel berdasarkan data + pagination
 */
const renderTable = () => {
  const tbody = document.getElementById('tableBody');
  const totalData = filteredData.length;
  const start = (currentPage - 1) * perPage;
  const end = Math.min(start + perPage, totalData);
  const pageData = filteredData.slice(start, end);

  // Update info jumlah data
  const infoEl = document.getElementById('dataInfo');
  if (infoEl) {
    infoEl.textContent = `Menampilkan ${totalData === 0 ? 0 : start + 1}–${end} dari ${totalData} data`;
  }

  if (pageData.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center py-4" style="color: #6c757d;">
          <i class="fa fa-inbox" style="font-size: 2rem; display:block; margin-bottom: 8px;"></i>
          Belum ada data absensi. Klik <strong>"Tambah Absensi"</strong> untuk menambahkan.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = pageData
    .map((item, index) => {
      const no = start + index + 1;
      const badgeClass = item.jenisKelamin === 'Laki-laki' ? 'badge-primary' : 'badge-pink';
      const badgeIcon = item.jenisKelamin === 'Laki-laki' ? 'fa-mars' : 'fa-venus';

      // Format tanggal ke format Indonesia
      const tglParts = item.tanggalAbsen.split('-');
      const bulanNama = [
        '', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
        'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
      ];
      const tglFormatted = `${parseInt(tglParts[2])} ${bulanNama[parseInt(tglParts[1])]} ${tglParts[0]}`;

      return `
        <tr>
          <td class="text-center">${no}</td>
          <td><strong>${escapeHtml(item.nama)}</strong></td>
          <td>${escapeHtml(item.alamat)}</td>
          <td class="text-center">
            <span class="badge ${badgeClass}">
              <i class="fa ${badgeIcon}"></i> ${item.jenisKelamin}
            </span>
          </td>
          <td class="text-center">${tglFormatted}</td>
          <td class="text-center"><span class="time-badge time-masuk">${item.jamMasuk}</span></td>
          <td class="text-center"><span class="time-badge time-keluar">${item.jamKeluar}</span></td>
          <td class="text-center action-buttons">
            <a href="form.html?id=${item.id}" class="btn btn-sm btn-warning" title="Edit">
              <i class="fa fa-pencil"></i> Edit
            </a>
            <button class="btn btn-sm btn-danger" onclick="handleDelete('${item.id}')" title="Hapus">
              <i class="fa fa-trash"></i> Hapus
            </button>
          </td>
        </tr>
      `;
    })
    .join('');
};

// ============ PAGINATION ============

/**
 * Render tombol pagination
 */
const renderPagination = () => {
  const totalData = filteredData.length;
  const totalPages = Math.ceil(totalData / perPage);
  const pagination = document.getElementById('pagination');

  if (totalPages <= 1) {
    pagination.innerHTML = '';
    return;
  }

  let html = '';

  // Tombol Previous
  html += `
    <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
      <a class="page-link" href="#" onclick="goToPage(${currentPage - 1}); return false;" aria-label="Previous">
        <span aria-hidden="true">&laquo;</span>
      </a>
    </li>
  `;

  // Nomor halaman (tampilkan max 5 tombol di sekitar halaman aktif)
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  if (startPage > 1) {
    html += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(1); return false;">1</a></li>`;
    if (startPage > 2) {
      html += `<li class="page-item disabled"><span class="page-link">…</span></li>`;
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    html += `
      <li class="page-item ${i === currentPage ? 'active' : ''}">
        <a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a>
      </li>
    `;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      html += `<li class="page-item disabled"><span class="page-link">…</span></li>`;
    }
    html += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(${totalPages}); return false;">${totalPages}</a></li>`;
  }

  // Tombol Next
  html += `
    <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
      <a class="page-link" href="#" onclick="goToPage(${currentPage + 1}); return false;" aria-label="Next">
        <span aria-hidden="true">&raquo;</span>
      </a>
    </li>
  `;

  pagination.innerHTML = html;
};

/**
 * Pindah ke halaman tertentu
 * @param {number} page - Nomor halaman tujuan
 */
const goToPage = (page) => {
  const totalPages = Math.ceil(filteredData.length / perPage);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderTable();
  renderPagination();

  // Scroll ke atas tabel
  document.getElementById('tableCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ============ DELETE ============

/**
 * Handle klik tombol hapus
 * @param {string} id - UUID record yang akan dihapus
 */
const handleDelete = (id) => {
  const record = getById(id);
  if (!record) return;

  const confirmed = confirm(`Apakah Anda yakin ingin menghapus data absensi atas nama "${record.nama}"?`);
  if (!confirmed) return;

  deleteData(id);

  // Jika halaman sekarang kosong setelah delete, mundur 1 halaman
  const totalPages = Math.ceil(getAllData().length / perPage);
  if (currentPage > totalPages && totalPages > 0) {
    currentPage = totalPages;
  }

  loadAndRender();

  // Tampilkan notifikasi sukses
  showToast(`Data absensi "${record.nama}" berhasil dihapus.`);
};

// ============ UTILS ============

/**
 * Escape HTML untuk mencegah XSS
 * @param {string} str - String yang akan di-escape
 * @returns {string} String yang sudah di-escape
 */
const escapeHtml = (str) => {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
};

/**
 * Tampilkan toast notification
 * @param {string} message - Pesan yang ditampilkan
 */
const showToast = (message) => {
  // Hapus toast lama jika ada
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `<i class="fa fa-check-circle"></i> ${message}`;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto-remove setelah 3 detik
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};
