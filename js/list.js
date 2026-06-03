/**
 * list.js — Logic untuk halaman list absensi
 * Menangani render tabel, sort, pagination, delete
 */

// ============ STATE ============
let currentPage = 1;
const perPage = 5;
let sortColumn = 'createdAt';
let sortDirection = 'desc'; // 'asc' | 'desc'
let searchQuery = '';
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

  // Event listener untuk search input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      currentPage = 1; // reset ke halaman pertama tiap kali search
      loadAndRender();
    });
  }
});

/**
 * Load data dan render tabel + pagination
 */
const loadAndRender = () => {
  filteredData = getAllData().filter(item => 
    item.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );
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
 * Update ikon sort pada header kolom
 */
const updateSortIcons = () => {
  document.querySelectorAll('th[data-sort]').forEach((th) => {
    const column = th.getAttribute('data-sort');
    const icon = th.querySelector('.sort-icon');
    if (!icon) return;

    if (column === sortColumn) {
      icon.className = sortDirection === 'asc' ? 'ti ti-chevron-up sort-icon' : 'ti ti-chevron-down sort-icon';
      icon.style.opacity = '1';
      icon.style.color = 'var(--primary)';
      th.classList.add('active-sort');
    } else {
      icon.className = 'ti ti-selector sort-icon';
      icon.style.opacity = '.4';
      icon.style.color = '';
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
          Belum ada data absensi. Klik <strong>"Tambah Absensi"</strong> untuk menambahkan.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = pageData
    .map((item, index) => {
      const no = start + index + 1;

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
          <td class="hide-mobile">${escapeHtml(item.alamat)}</td>
          <td class="text-center">${item.jenisKelamin}</td>
          <td class="text-center">${tglFormatted}</td>
          <td class="text-center">${item.jamMasuk}</td>
          <td class="text-center">${item.jamKeluar}</td>
          <td class="text-center action-buttons">
            <a href="form.html?id=${item.id}" class="btn btn-sm btn-warning" title="Edit">
              Edit
            </a>
            <button class="btn btn-sm btn-danger" onclick="handleDelete('${item.id}')" title="Hapus">
              Hapus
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

  Swal.fire({
    title: 'Hapus Data?',
    text: `Anda yakin ingin menghapus data absensi atas nama "${record.nama}"?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#64748b',
    confirmButtonText: 'Ya, Hapus!',
    cancelButtonText: 'Batal'
  }).then((result) => {
    if (result.isConfirmed) {
      deleteData(id);

      // Jika halaman sekarang kosong setelah delete, mundur 1 halaman
      const totalPages = Math.ceil(getAllData().length / perPage);
      if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
      }

      loadAndRender();

      // Tampilkan notifikasi sukses
      showToast(`Data absensi "${record.nama}" berhasil dihapus.`);
    }
  });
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
  Swal.fire({
    toast: true,
    position: 'bottom-end',
    icon: 'success',
    title: message,
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    }
  });
};
