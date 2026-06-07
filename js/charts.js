// ============================================================
// CHARTS MODULE - Chart.js Visualizations
// ============================================================

let charts = {};

const CHART_COLORS = {
  blue: 'rgba(59,130,246,0.8)',
  green: 'rgba(16,185,129,0.8)',
  amber: 'rgba(245,158,11,0.8)',
  purple: 'rgba(139,92,246,0.8)',
  red: 'rgba(239,68,68,0.8)',
  blueLight: 'rgba(59,130,246,0.15)',
  greenLight: 'rgba(16,185,129,0.15)',
};

Chart.defaults.color = '#8b949e';
Chart.defaults.font.family = 'Inter, sans-serif';

function getChartBg() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? '#ffffff' : '#161b27';
}

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

// Bar chart: perbandingan buffer 500m vs 950m per jenis
function initBufferCompareChart() {
  destroyChart('bufferCompare');
  const ctx = document.getElementById('chartBufferCompare');
  if (!ctx) return;
  charts.bufferCompare = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['SD', 'SMP', 'SMA', 'Universitas'],
      datasets: [
        {
          label: 'Total',
          data: [STATISTIK.breakdown_jenis.SD, STATISTIK.breakdown_jenis.SMP, STATISTIK.breakdown_jenis.SMA, STATISTIK.breakdown_jenis.Universitas],
          backgroundColor: 'rgba(107,114,128,0.4)', borderColor: 'rgba(107,114,128,0.8)',
          borderWidth: 1, borderRadius: 6,
        },
        {
          label: 'Buffer 500m',
          data: [STATISTIK.breakdown_500.SD, STATISTIK.breakdown_500.SMP, STATISTIK.breakdown_500.SMA, STATISTIK.breakdown_500.Universitas],
          backgroundColor: CHART_COLORS.blue, borderColor: '#3b82f6',
          borderWidth: 1, borderRadius: 6,
        },
        {
          label: 'Buffer 950m',
          data: [STATISTIK.breakdown_950.SD, STATISTIK.breakdown_950.SMP, STATISTIK.breakdown_950.SMA, STATISTIK.breakdown_950.Universitas],
          backgroundColor: CHART_COLORS.green, borderColor: '#10b981',
          borderWidth: 1, borderRadius: 6,
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, pointStyle: 'rectRounded' } },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true, ticks: { stepSize: 5 } }
      }
    }
  });
}

// Pie chart: keterjangkauan 500m
function initPie500Chart() {
  destroyChart('pie500');
  const ctx = document.getElementById('chartPie500');
  if (!ctx) return;
  const inRange = STATISTIK.buffer_500.terjangkau;
  const outRange = STATISTIK.total_pendidikan - inRange;
  charts.pie500 = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Terjangkau (≤500m)', 'Di Luar Jangkauan'],
      datasets: [{
        data: [inRange, outRange],
        backgroundColor: [CHART_COLORS.blue, 'rgba(107,114,128,0.3)'],
        borderColor: ['#3b82f6', '#6b7280'],
        borderWidth: 2, hoverOffset: 8
      }]
    },
    options: {
      responsive: true, cutout: '68%',
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed} (${((ctx.parsed/STATISTIK.total_pendidikan)*100).toFixed(1)}%)`
          }
        }
      }
    }
  });
}

// Pie chart: keterjangkauan 950m
function initPie950Chart() {
  destroyChart('pie950');
  const ctx = document.getElementById('chartPie950');
  if (!ctx) return;
  const inRange = STATISTIK.buffer_950.terjangkau;
  const outRange = STATISTIK.total_pendidikan - inRange;
  charts.pie950 = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Terjangkau (≤950m)', 'Di Luar Jangkauan'],
      datasets: [{
        data: [inRange, outRange],
        backgroundColor: [CHART_COLORS.green, 'rgba(107,114,128,0.3)'],
        borderColor: ['#10b981', '#6b7280'],
        borderWidth: 2, hoverOffset: 8
      }]
    },
    options: {
      responsive: true, cutout: '68%',
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed} (${((ctx.parsed/STATISTIK.total_pendidikan)*100).toFixed(1)}%)`
          }
        }
      }
    }
  });
}

// Bar chart: distribusi jarak ke halte (binned)
function initDistanceChart() {
  destroyChart('distance');
  const ctx = document.getElementById('chartDistance');
  if (!ctx) return;
  const tableData = buildTableData();
  const bins = { '0–200m':0, '201–400m':0, '401–600m':0, '601–800m':0, '801–1000m':0, '>1000m':0 };
  tableData.forEach(r => {
    if (r.jarak <= 200) bins['0–200m']++;
    else if (r.jarak <= 400) bins['201–400m']++;
    else if (r.jarak <= 600) bins['401–600m']++;
    else if (r.jarak <= 800) bins['601–800m']++;
    else if (r.jarak <= 1000) bins['801–1000m']++;
    else bins['>1000m']++;
  });
  const colors = ['#10b981','#3b82f6','#60a5fa','#f59e0b','#f97316','#ef4444'];
  charts.distance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(bins),
      datasets: [{
        label: 'Jumlah Sekolah',
        data: Object.values(bins),
        backgroundColor: colors, borderColor: colors,
        borderWidth: 1, borderRadius: 8
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true, ticks: { stepSize: 2 } }
      }
    }
  });
}

// Bar chart: sekolah per halte (coverage)
function initHalteCoverageChart() {
  destroyChart('halteCoverage');
  const ctx = document.getElementById('chartHalteCoverage');
  if (!ctx) return;
  const ranking = buildHalteRanking();
  charts.halteCoverage = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ranking.map(h => h.nama.replace('Halte ', '')),
      datasets: [{
        label: 'Sekolah dalam Jangkauan (950m)',
        data: ranking.map(h => h.count),
        backgroundColor: 'rgba(16,185,129,0.7)', borderColor: '#10b981',
        borderWidth: 1, borderRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

function initAllCharts() {
  initBufferCompareChart();
  initPie500Chart();
  initPie950Chart();
  initDistanceChart();
  initHalteCoverageChart();
}
