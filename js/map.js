// ============================================================
// MAP MODULE - Leaflet.js Map Logic
// ============================================================

let map, layers = {}, activeBufferRadius = 'all';

function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function findNearestHalte(schoolLat, schoolLon) {
  let min = Infinity, nearest = null;
  HALTE_BUSWAY.features.forEach(h => {
    const [lon, lat] = h.geometry.coordinates;
    const d = haversineDistance(schoolLat, schoolLon, lat, lon);
    if (d < min) { min = d; nearest = h.properties.nama; }
  });
  return { nama: nearest, jarak: Math.round(min) };
}

function getJenisColor(jenis) {
  return { SD: '#10b981', SMP: '#3b82f6', SMA: '#f59e0b', Universitas: '#8b5cf6' }[jenis] || '#6b7280';
}

function createHalteIcon() {
  return L.divIcon({
    className: '',
    html: `<div style="width:32px;height:32px;background:linear-gradient(135deg,#1a56db,#3b82f6);border-radius:50%;border:3px solid #fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(26,86,219,0.5);font-size:14px;color:#fff;">🚌</div>`,
    iconSize: [32, 32], iconAnchor: [16, 16]
  });
}

function createSchoolIcon(jenis) {
  const color = getJenisColor(jenis);
  const emojis = { SD: '🏫', SMP: '📚', SMA: '🎓', Universitas: '🏛️' };
  return L.divIcon({
    className: '',
    html: `<div style="width:28px;height:28px;background:${color};border-radius:8px;border:2px solid #fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.3);font-size:13px;">${emojis[jenis]||'🏫'}</div>`,
    iconSize: [28, 28], iconAnchor: [14, 14]
  });
}

function initMap() {
  map = L.map('main-map', {
    center: MAP_CENTER, zoom: MAP_ZOOM,
    zoomControl: false
  });

  // Tile Layers
  const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors', maxZoom: 19
  });
  const cartoLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© CartoDB', maxZoom: 19
  });
  const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri', maxZoom: 19
  });
  cartoLayer.addTo(map);

  // Zoom control
  L.control.zoom({ position: 'topright' }).addTo(map);

  // Scale
  L.control.scale({ metric: true, imperial: false }).addTo(map);

  // Boundary Layer
  layers.boundary = L.geoJSON(PULOGADUNG_BOUNDARY, {
    style: {
      color: '#60a5fa', weight: 2.5, fillColor: '#1a56db',
      fillOpacity: 0.06, dashArray: '6,4'
    }
  }).addTo(map).bindPopup('<div class="popup-header"><div class="popup-title">Kecamatan Pulogadung</div><div class="popup-type badge-blue">Batas Administrasi</div></div><div class="popup-body"><div class="popup-row"><span class="key">Kota</span><span class="val">Jakarta Timur</span></div><div class="popup-row"><span class="key">Jumlah Halte</span><span class="val">11 Halte</span></div><div class="popup-row"><span class="key">Fasilitas Pendidikan</span><span class="val">47 Institusi</span></div></div>');

  // Buffer Layers
  const halteCoords = HALTE_BUSWAY.features.map(f => f.geometry.coordinates);

  layers.buffer500 = L.layerGroup();
  layers.buffer950 = L.layerGroup();

  halteCoords.forEach(([lon, lat]) => {
    L.circle([lat, lon], {
      radius: 500, color: '#3b82f6', weight: 1.5,
      fillColor: '#3b82f6', fillOpacity: 0.08, dashArray: '4,4'
    }).addTo(layers.buffer500);
    L.circle([lat, lon], {
      radius: 950, color: '#10b981', weight: 1.5,
      fillColor: '#10b981', fillOpacity: 0.05, dashArray: '6,3'
    }).addTo(layers.buffer950);
  });

  layers.buffer500.addTo(map);
  layers.buffer950.addTo(map);

  // Halte Layer
  layers.halte = L.layerGroup();
  HALTE_BUSWAY.features.forEach(f => {
    const p = f.properties;
    const [lon, lat] = f.geometry.coordinates;
    // Count schools in range
    let cnt500 = 0, cnt950 = 0;
    FASILITAS_PENDIDIKAN.features.forEach(s => {
      const [slon, slat] = s.geometry.coordinates;
      const d = haversineDistance(lat, lon, slat, slon);
      if (d <= 500) cnt500++;
      if (d <= 950) cnt950++;
    });
    const marker = L.marker([lat, lon], { icon: createHalteIcon() });
    marker.bindPopup(`
      <div class="popup-header">
        <div class="popup-title">${p.nama}</div>
        <div class="popup-type badge-blue">🚌 Halte Busway</div>
      </div>
      <div class="popup-body">
        <div class="popup-row"><span class="key">Koridor</span><span class="val">${p.koridor}</span></div>
        <div class="popup-row"><span class="key">Rute</span><span class="val">${p.rute}</span></div>
        <div class="popup-row"><span class="key">Alamat</span><span class="val">${p.alamat}</span></div>
        <div class="popup-row"><span class="key">Sekolah ≤ 500m</span><span class="val" style="color:#60a5fa;font-weight:800;">${cnt500} Institusi</span></div>
        <div class="popup-row"><span class="key">Sekolah ≤ 950m</span><span class="val" style="color:#34d399;font-weight:800;">${cnt950} Institusi</span></div>
      </div>
    `, { maxWidth: 280 });
    marker.addTo(layers.halte);
  });
  layers.halte.addTo(map);

  // Pendidikan Layer
  layers.pendidikan = L.layerGroup();
  FASILITAS_PENDIDIKAN.features.forEach(f => {
    const p = f.properties;
    const [lon, lat] = f.geometry.coordinates;
    const nearest = findNearestHalte(lat, lon);
    const color = getJenisColor(p.jenis);
    const marker = L.marker([lat, lon], { icon: createSchoolIcon(p.jenis) });
    marker.bindPopup(`
      <div class="popup-header">
        <div class="popup-title">${p.nama}</div>
        <div class="popup-type" style="background:${color}20;color:${color};">${p.jenis} · ${p.status}</div>
      </div>
      <div class="popup-body">
        <div class="popup-row"><span class="key">Alamat</span><span class="val">${p.alamat}</span></div>
        <div class="popup-row"><span class="key">Akreditasi</span><span class="val">${p.akreditasi}</span></div>
        <div class="popup-row"><span class="key">Halte Terdekat</span><span class="val" style="color:#60a5fa;">${nearest.nama}</span></div>
        <div class="popup-row"><span class="key">Jarak ke Halte</span><span class="val" style="color:${nearest.jarak<=500?'#34d399':nearest.jarak<=950?'#fbbf24':'#f87171'};font-weight:800;">${nearest.jarak} m</span></div>
      </div>
    `, { maxWidth: 280 });
    marker.addTo(layers.pendidikan);
  });
  layers.pendidikan.addTo(map);

  // Connector lines (nearest neighbor)
  layers.connectors = L.layerGroup();
  FASILITAS_PENDIDIKAN.features.forEach(f => {
    const [slon, slat] = f.geometry.coordinates;
    let min = Infinity, nearestCoord = null;
    HALTE_BUSWAY.features.forEach(h => {
      const [hlon, hlat] = h.geometry.coordinates;
      const d = haversineDistance(slat, slon, hlat, hlon);
      if (d < min) { min = d; nearestCoord = [hlat, hlon]; }
    });
    if (nearestCoord) {
      const col = min<=500?'#3b82f6':min<=950?'#10b981':'#ef4444';
      L.polyline([[slat,slon], nearestCoord], {
        color: col, weight: 1, opacity: 0.35, dashArray: '3,5'
      }).addTo(layers.connectors);
    }
  });
  layers.connectors.addTo(map);

  // Layer Control
  const baseMaps = { 'Dark (CartoDB)': cartoLayer, 'Standard (OSM)': osmLayer, 'Satellite (Esri)': satelliteLayer };
  const overlayMaps = {
    '🗺️ Batas Kecamatan': layers.boundary,
    '🚌 Halte Busway': layers.halte,
    '🏫 Fasilitas Pendidikan': layers.pendidikan,
    '🔵 Buffer 500m': layers.buffer500,
    '🟢 Buffer 950m': layers.buffer950,
    '📏 Garis Koneksi': layers.connectors
  };
  L.control.layers(baseMaps, overlayMaps, { position: 'topright', collapsed: false }).addTo(map);
}

function toggleBuffer(radius) {
  if (radius === '500') {
    map.hasLayer(layers.buffer500) ? layers.buffer500.remove() : layers.buffer500.addTo(map);
  } else if (radius === '950') {
    map.hasLayer(layers.buffer950) ? layers.buffer950.remove() : layers.buffer950.addTo(map);
  } else if (radius === 'connectors') {
    map.hasLayer(layers.connectors) ? layers.connectors.remove() : layers.connectors.addTo(map);
  }
}

function filterMapByJenis(jenis) {
  layers.pendidikan.clearLayers();
  FASILITAS_PENDIDIKAN.features.forEach(f => {
    if (jenis === 'all' || f.properties.jenis === jenis) {
      const p = f.properties;
      const [lon, lat] = f.geometry.coordinates;
      const nearest = findNearestHalte(lat, lon);
      const color = getJenisColor(p.jenis);
      const marker = L.marker([lat, lon], { icon: createSchoolIcon(p.jenis) });
      marker.bindPopup(`<div class="popup-header"><div class="popup-title">${p.nama}</div><div class="popup-type" style="background:${color}20;color:${color};">${p.jenis} · ${p.status}</div></div><div class="popup-body"><div class="popup-row"><span class="key">Halte Terdekat</span><span class="val" style="color:#60a5fa;">${nearest.nama}</span></div><div class="popup-row"><span class="key">Jarak</span><span class="val" style="color:${nearest.jarak<=500?'#34d399':nearest.jarak<=950?'#fbbf24':'#f87171'};font-weight:800;">${nearest.jarak} m</span></div></div>`, { maxWidth: 280 });
      marker.addTo(layers.pendidikan);
    }
  });
}

// Build table data
function buildTableData() {
  return FASILITAS_PENDIDIKAN.features.map(f => {
    const p = f.properties;
    const [lon, lat] = f.geometry.coordinates;
    const nearest = findNearestHalte(lat, lon);
    return { ...p, lat, lon, halte_terdekat: nearest.nama, jarak: nearest.jarak };
  }).sort((a, b) => a.jarak - b.jarak);
}

// Build halte ranking
function buildHalteRanking() {
  return HALTE_BUSWAY.features.map(h => {
    const [hlon, hlat] = h.geometry.coordinates;
    let cnt = 0;
    FASILITAS_PENDIDIKAN.features.forEach(s => {
      const [slon, slat] = s.geometry.coordinates;
      if (haversineDistance(hlat, hlon, slat, slon) <= 950) cnt++;
    });
    return { ...h.properties, count: cnt };
  }).sort((a, b) => b.count - a.count);
}
