// ============================================================
// MAIN APP MODULE
// ============================================================

let tableData = [], filteredData = [], sortCol = 'jarak', sortDir = 'asc';
let currentPage = 1; const PAGE_SIZE = 10;
let currentJenisFilter = 'all', currentBufferFilter = 'all', searchQuery = '';
let darkMode = true;

// ---- NAVIGATION ----
function navigate(section) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-item, .nav-link').forEach(l => l.classList.remove('active'));
  const el = document.getElementById('section-' + section);
  if (el) el.classList.add('active');
  document.querySelectorAll(`[data-section="${section}"]`).forEach(l => l.classList.add('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (section === 'peta' && !map) {
    setTimeout(initMap, 100);
  }
  if (section === 'statistik') {
    setTimeout(initAllCharts, 150);
  }
}

// ---- TABLE ----
function buildTable() {
  tableData = buildTableData();
  applyFilters();
}

function applyFilters() {
  filteredData = tableData.filter(r => {
    const matchJenis = currentJenisFilter === 'all' || r.jenis === currentJenisFilter;
    const matchBuf = currentBufferFilter === 'all' ||
      (currentBufferFilter === '500' && r.jarak <= 500) ||
      (currentBufferFilter === '950' && r.jarak <= 950) ||
      (currentBufferFilter === 'out' && r.jarak > 950);
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || r.nama.toLowerCase().includes(q) || r.halte_terdekat.toLowerCase().includes(q) || r.alamat.toLowerCase().includes(q);
    return matchJenis && matchBuf && matchSearch;
  });
  sortTable(sortCol, false);
  currentPage = 1;
  renderTable();
}

function sortTable(col, toggleDir = true) {
  if (toggleDir) {
    if (sortCol === col) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    else { sortCol = col; sortDir = 'asc'; }
  }
  filteredData.sort((a, b) => {
    const av = a[col], bv = b[col];
    if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av;
    return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
  });
  renderTable();
}

function renderTable() {
  const tbody = document.getElementById('tableBody');
  if (!tbody) return;
  const start = (currentPage - 1) * PAGE_SIZE;
  const rows = filteredData.slice(start, start + PAGE_SIZE);
  tbody.innerHTML = rows.length ? rows.map((r, i) => `
    <tr>
      <td style="color:var(--text-muted);font-size:0.75rem;">${start + i + 1}</td>
      <td>
        <div style="font-weight:600;">${r.nama}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);">${r.alamat}</div>
      </td>
      <td><span class="jenis-badge jenis-${r.jenis}">${r.jenis}</span></td>
      <td style="color:var(--text-secondary);font-size:0.82rem;">${r.halte_terdekat}</td>
      <td>
        <span style="font-weight:700;color:${r.jarak<=500?'#34d399':r.jarak<=950?'#fbbf24':'#f87171'};">
          ${r.jarak.toLocaleString()} m
        </span>
        ${r.jarak<=500?'<span style="margin-left:4px;font-size:0.65rem;padding:1px 6px;border-radius:999px;background:rgba(52,211,153,0.15);color:#34d399;">500m ✓</span>':
          r.jarak<=950?'<span style="margin-left:4px;font-size:0.65rem;padding:1px 6px;border-radius:999px;background:rgba(251,191,36,0.15);color:#fbbf24;">950m ✓</span>':
          '<span style="margin-left:4px;font-size:0.65rem;padding:1px 6px;border-radius:999px;background:rgba(248,113,113,0.15);color:#f87171;">Di Luar</span>'}
      </td>
      <td style="font-size:0.78rem;color:var(--text-muted);">${r.akreditasi} | ${r.status}</td>
    </tr>`).join('')
    : `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);">Tidak ada data yang sesuai filter</td></tr>`;
  renderPagination();
  updateTableInfo();
  updateSortIcons();
}

function renderPagination() {
  const total = Math.ceil(filteredData.length / PAGE_SIZE);
  const container = document.getElementById('paginationBtns');
  if (!container) return;
  let html = `<button class="page-btn" onclick="changePage(${currentPage-1})" ${currentPage===1?'disabled':''}>‹</button>`;
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - currentPage) <= 1) {
      html += `<button class="page-btn ${i===currentPage?'active':''}" onclick="changePage(${i})">${i}</button>`;
    } else if (Math.abs(i - currentPage) === 2) {
      html += `<span style="padding:0 4px;color:var(--text-muted);font-size:0.8rem;">…</span>`;
    }
  }
  html += `<button class="page-btn" onclick="changePage(${currentPage+1})" ${currentPage===total?'disabled':''}>›</button>`;
  container.innerHTML = html;
}

function changePage(p) {
  const total = Math.ceil(filteredData.length / PAGE_SIZE);
  if (p < 1 || p > total) return;
  currentPage = p;
  renderTable();
}

function updateTableInfo() {
  const el = document.getElementById('tableInfo');
  if (!el) return;
  const start = (currentPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(currentPage * PAGE_SIZE, filteredData.length);
  el.textContent = `Menampilkan ${start}–${end} dari ${filteredData.length} data`;
}

function updateSortIcons() {
  document.querySelectorAll('[data-sort]').forEach(th => {
    const icon = th.querySelector('.sort-icon');
    if (!icon) return;
    icon.textContent = th.dataset.sort === sortCol ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕';
  });
}

// ---- INSIGHTS ----
function renderInsights() {
  const data = buildTableData();
  const sorted = [...data].sort((a, b) => a.jarak - b.jarak);
  const ranking = buildHalteRanking();

  // Best access
  const best = sorted.slice(0, 3);
  const bestEl = document.getElementById('bestAccess');
  if (bestEl) bestEl.innerHTML = best.map((r, i) => `
    <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--bg-card2);border-radius:10px;border:1px solid var(--border);">
      <div style="width:24px;height:24px;background:var(--gradient-green);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;color:#000;flex-shrink:0;">${i+1}</div>
      <div style="flex:1;">
        <div style="font-size:0.82rem;font-weight:600;">${r.nama}</div>
        <div style="font-size:0.7rem;color:var(--text-muted);">${r.halte_terdekat}</div>
      </div>
      <div style="color:#34d399;font-weight:800;font-size:0.9rem;">${r.jarak}m</div>
    </div>`).join('');

  // Worst access
  const worst = sorted.slice(-3).reverse();
  const worstEl = document.getElementById('worstAccess');
  if (worstEl) worstEl.innerHTML = worst.map((r, i) => `
    <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--bg-card2);border-radius:10px;border:1px solid var(--border);">
      <div style="width:24px;height:24px;background:linear-gradient(135deg,#ef4444,#f87171);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;color:#fff;flex-shrink:0;">${i+1}</div>
      <div style="flex:1;">
        <div style="font-size:0.82rem;font-weight:600;">${r.nama}</div>
        <div style="font-size:0.7rem;color:var(--text-muted);">${r.halte_terdekat}</div>
      </div>
      <div style="color:#f87171;font-weight:800;font-size:0.9rem;">${r.jarak}m</div>
    </div>`).join('');

  // Halte ranking
  const rankEl = document.getElementById('halteRanking');
  if (rankEl) rankEl.innerHTML = ranking.map((h, i) => `
    <div class="halte-rank-item">
      <div class="rank-num rank-${i<3?i+1:'other'}">${i+1}</div>
      <div class="rank-info">
        <div class="rank-name">${h.nama}</div>
        <div class="rank-koridor">${h.koridor}</div>
      </div>
      <div class="rank-count">${h.count}</div>
    </div>`).join('');

  // Progress bars coverage
  const progEl = document.getElementById('jenisCoverage');
  if (progEl) {
    const jenisData = [
      { label: 'SD', total: STATISTIK.breakdown_jenis.SD, in950: STATISTIK.breakdown_950.SD, color: '#10b981' },
      { label: 'SMP', total: STATISTIK.breakdown_jenis.SMP, in950: STATISTIK.breakdown_950.SMP, color: '#3b82f6' },
      { label: 'SMA', total: STATISTIK.breakdown_jenis.SMA, in950: STATISTIK.breakdown_950.SMA, color: '#f59e0b' },
      { label: 'Universitas', total: STATISTIK.breakdown_jenis.Universitas, in950: STATISTIK.breakdown_950.Universitas, color: '#8b5cf6' },
    ];
    progEl.innerHTML = jenisData.map(j => {
      const pct = Math.round((j.in950 / j.total) * 100);
      return `<div class="progress-row">
        <div class="progress-label">
          <span class="name">${j.label} <span style="color:var(--text-muted);font-weight:400;">(${j.in950}/${j.total})</span></span>
          <span class="val">${pct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${j.color};"></div></div>
      </div>`;
    }).join('');
  }
}

// ---- DARK MODE ----
function toggleDarkMode() {
  darkMode = !darkMode;
  document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  const btn = document.getElementById('btnDarkMode');
  if (btn) btn.textContent = darkMode ? '☀️' : '🌙';
  localStorage.setItem('darkMode', darkMode);
}

// ---- EXPORT CSV ----
function exportCSV() {
  const headers = ['No','Nama Sekolah','Jenis','Alamat','Akreditasi','Status','Halte Terdekat','Jarak (m)','Dalam Buffer 500m','Dalam Buffer 950m'];
  const rows = buildTableData().map((r, i) => [
    i+1, `"${r.nama}"`, r.jenis, `"${r.alamat}"`, r.akreditasi, r.status,
    `"${r.halte_terdekat}"`, r.jarak, r.jarak<=500?'Ya':'Tidak', r.jarak<=950?'Ya':'Tidak'
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(csv);
  a.download = 'buffer_analisis_pulogadung.csv';
  a.click();
  showToast('✅ Data CSV berhasil diunduh!', 'success');
}

// ---- EXPORT PDF (print) ----
function exportPDF() {
  showToast('📄 Membuka dialog cetak/PDF...', 'info');
  setTimeout(() => window.print(), 500);
}

// ---- TOAST ----
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.4s'; setTimeout(() => toast.remove(), 400); }, 3000);
}

// ---- SIDEBAR TOGGLE (mobile) ----
function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('open');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  // Dark mode restore
  const saved = localStorage.getItem('darkMode');
  darkMode = saved !== 'false';
  document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  const btn = document.getElementById('btnDarkMode');
  if (btn) btn.textContent = darkMode ? '☀️' : '🌙';

  // Build table data
  buildTable();

  // Nav
  navigate('dashboard');

  // Search
  const searchInput = document.getElementById('tableSearch');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  // Filter selects
  const jenisFilter = document.getElementById('filterJenis');
  if (jenisFilter) jenisFilter.addEventListener('change', e => { currentJenisFilter = e.target.value; applyFilters(); });

  const bufFilter = document.getElementById('filterBuffer');
  if (bufFilter) bufFilter.addEventListener('change', e => { currentBufferFilter = e.target.value; applyFilters(); });

  // Sort headers
  document.querySelectorAll('[data-sort]').forEach(th => {
    th.addEventListener('click', () => sortTable(th.dataset.sort));
  });

  // Animate stat numbers
  document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const isFloat = el.dataset.count.includes('.');
    let current = 0;
    const step = target / 50;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = isFloat ? current.toFixed(1) : Math.round(current).toLocaleString();
      if (current >= target) clearInterval(interval);
    }, 20);
  });

  // Render insights after short delay
  setTimeout(renderInsights, 300);

  // Trigger progress bar animation
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(el => {
      el.style.width = el.style.width;
    });
  }, 600);

  // Loading screen
  setTimeout(() => {
    const loading = document.getElementById('loadingOverlay');
    if (loading) { loading.style.opacity = '0'; setTimeout(() => loading.remove(), 600); }
  }, 1200);
});
