import { useEffect, useMemo, useState } from 'react';
import {
  MapContainer, TileLayer, GeoJSON, CircleMarker, Popup, Tooltip as LTooltip, LayersControl, Pane, useMap,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { SUBSIDENCE_POINTS, CAT_RAWAN, LOKASI_PRAKTIK, SOURCES } from '../data/data.js';
import { nf } from './ui.jsx';

// ---------------------------------------------------------------
// Peta dasar tanpa API key. CARTO kini mewajibkan API key, sehingga
// muncul watermark "API KEY REQUIRED"; diganti dengan Esri & OSM.
// ---------------------------------------------------------------
const BASEMAPS = [
  {
    name: 'Esri Abu-abu Terang', checked: true,
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri — Esri, DeLorme, NAVTEQ', maxZoom: 16,
  },
  {
    name: 'OpenStreetMap',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors', maxZoom: 19,
  },
  {
    name: 'Esri Topografi',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri — Esri, HERE, Garmin, USGS, NGA, EPA, USDA, NPS', maxZoom: 19,
  },
  {
    name: 'Esri Citra Satelit',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri — Esri, Maxar, Earthstar Geographics', maxZoom: 19,
  },
];

const LAYERS = [
  { id: 'das', grup: 'DAS', judul: 'Batas DAS se-Indonesia', ket: '16.958 DAS; DAS prioritas ditandai merah', src: 'DAS', files: ['das_kecil', 'das_utama', 'das_prioritas', 'das_prioritas_titik'] },
  { id: 'prioritas', grup: 'DAS', judul: 'DAS prioritas', ket: '108 DAS prioritas (±78,3 juta ha)', src: 'DAS', files: ['das_utama', 'das_prioritas', 'das_prioritas_titik'] },
  { id: 'bpdas', grup: 'DAS', judul: 'Wilayah kerja BPDAS', ket: '36 wilayah kerja Balai Pengelolaan DAS', src: 'DAS', files: ['bpdas'] },
  { id: 'praktik', grup: 'DAS', judul: 'DAS lokasi praktik baik', ket: 'Cidanau, Cimanuk, Serayu, Tuntang (Senjoyo), Bengawan Solo', src: ['DAS', 'BAP3', 'KHT'], files: ['bpdas', 'das_praktik'] },
  { id: 'airtanah', grup: 'Tematik', judul: 'Air tanah & penurunan muka tanah', ket: 'Laju amblesan kota & CAT rawan', src: ['BG', 'ESDM'], files: ['provinsi'] },
  { id: 'neraca', grup: 'Tematik', judul: 'Tekanan neraca air', ket: 'Provinsi dengan rasio ketersediaan rendah/menengah', src: 'MIPK', files: ['provinsi'] },
  { id: 'defisit', grup: 'Tematik', judul: 'Defisit air per pulau', ket: 'Jawa, Bali & Nusa Tenggara berstatus defisit', src: ['BAP19', 'MIPK'], files: ['provinsi'] },
  { id: 'rhl', grup: 'Tematik', judul: 'Provinsi proyek RHL berbasis karbon', ket: 'Proyek strategis rehabilitasi lahan kritis', src: 'KLHK', files: ['provinsi'] },
];

const KELAS_LUAS = [
  { min: 1000000, label: '≥ 1 juta ha', col: '#0a2c5a' },
  { min: 250000, label: '250 ribu – 1 juta ha', col: '#1565c0' },
  { min: 50000, label: '50 – 250 ribu ha', col: '#42a5f5' },
  { min: 10000, label: '10 – 50 ribu ha', col: '#9ecae1' },
];
const kelas = (ha) => KELAS_LUAS.find((k) => ha >= k.min) || KELAS_LUAS[KELAS_LUAS.length - 1];

const TEKANAN_COL = {
  'Rasio ketersediaan rendah': '#c62828',
  'Rasio ketersediaan menengah': '#f2a900',
  'Tidak disebut dalam paparan': '#dfe6ee',
};
const JENIS_COL = { PJLH: '#ef6c00', 'Konservasi air tanah': '#0277bd', 'RHL & pola ruang': '#2e7d32', 'Kebijakan DAS': '#6a1b9a', 'Usulan PSN': '#00838f' };
const PRAKTIK_KET = {
  CIDANO: 'DAS Cidanau (tercatat "CIDANO") — PJLH PT KTI–FKDC ±20 tahun',
  CIMANUK: 'DAS Cimanuk — RHL 249 ha menurunkan debit puncak 24,3%',
  SERAYU: 'DAS Serayu — usulan PSN DAS Serayu & Waduk Mrica',
  TUNTANG: 'DAS Tuntang — lokasi Mata Air Senjoyo, 1.885 sumur resapan',
  'BENGAWAN SOLO': 'DAS Bengawan Solo — RPerpres Percepatan Penanganan DAS Solo',
};
const BPDAS_PAL = ['#1b9e77', '#d95f02', '#7570b3', '#e7298a', '#66a61e', '#e6ab02', '#a6761d', '#1f78b4', '#b2df8a', '#fb9a99', '#cab2d6', '#fdbf6f'];
const hashCol = (s) => BPDAS_PAL[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % BPDAS_PAL.length];

// Arahkan tampilan peta sesuai lapisan yang dipilih.
const VIEWS = {
  praktik: [[-8.3, 105.3], [-5.7, 112.0]],
  airtanah: [[-8.2, 104.5], [-2.3, 115.0]],
};
function FitView({ layer }) {
  const map = useMap();
  useEffect(() => {
    if (VIEWS[layer]) map.flyToBounds(VIEWS[layer], { duration: 0.8 });
    else map.flyTo([-2.4, 117.5], 5, { duration: 0.8 });
  }, [layer, map]);
  return null;
}

// Cache unduhan GeoJSON agar tiap berkas hanya dimuat sekali.
const cache = {};
function useGeo(names) {
  const [data, setData] = useState({});
  const key = names.join(',');
  useEffect(() => {
    let alive = true;
    Promise.all(names.map((n) => (cache[n] ||= fetch(`/geo/${n}.geojson`).then((r) => r.json()))))
      .then((arr) => { if (alive) setData(Object.fromEntries(names.map((n, i) => [n, arr[i]]))); })
      .catch(() => alive && setData({}));
    return () => { alive = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return data;
}

const dasTip = (p) => `<b>DAS ${p.nama}</b><br/>${nf(p.ha)} ha · BPDAS ${p.bpdas}${p.prio ? '<br/><b style="color:#c62828">DAS prioritas</b>' : ''}`;

export default function MapPanel() {
  const [layer, setLayer] = useState('das');
  const [penanda, setPenanda] = useState(true);
  const active = LAYERS.find((l) => l.id === layer);
  const geo = useGeo(active.files);
  const loading = active.files.some((f) => !geo[f]);

  const provStyle = useMemo(() => (f) => {
    const p = f.properties;
    const base = { weight: 0.8, color: '#ffffff', fillOpacity: 0.75 };
    if (layer === 'neraca') return { ...base, fillColor: TEKANAN_COL[p.tekanan] };
    if (layer === 'defisit') return { ...base, fillColor: p.defisit_pulau ? '#e65100' : '#4caf50', fillOpacity: 0.6 };
    if (layer === 'rhl') return { ...base, fillColor: p.rhl_karbon ? '#2e7d32' : '#dfe6ee' };
    return { ...base, fillColor: '#dfe6ee', fillOpacity: 0.35 };
  }, [layer]);

  const provEach = (f, l) => {
    const p = f.properties;
    const txt = layer === 'neraca' ? p.tekanan
      : layer === 'defisit' ? (p.defisit_pulau ? `Pulau ${p.pulau}: neraca air defisit` : `Pulau ${p.pulau}: tidak defisit`)
      : layer === 'rhl' ? (p.rhl_karbon ? 'Lokasi proyek RHL berbasis karbon' : '—') : p.pulau;
    l.bindTooltip(`<b>${p.nama}</b><br/>${txt}`, { sticky: true });
  };

  return (
    <div className="map-shell">
      <aside className="map-side">
        {['DAS', 'Tematik'].map((g) => (
          <div key={g} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <b style={{ color: 'var(--navy)', fontSize: 13 }}>{g === 'DAS' ? 'Lapisan DAS (KLHK)' : 'Lapisan tematik'}</b>
            {LAYERS.filter((l) => l.grup === g).map((l) => (
              <button key={l.id} className={`layer-btn ${layer === l.id ? 'on' : ''}`} onClick={() => setLayer(l.id)}>
                <b>{l.judul}</b>
                <span>{l.ket}</span>
              </button>
            ))}
          </div>
        ))}

        {(layer === 'das' || layer === 'prioritas') && (
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={penanda} onChange={(e) => setPenanda(e.target.checked)} />
            Tampilkan penanda bulat DAS prioritas
          </label>
        )}
        <div className="legend">
          <b style={{ color: 'var(--navy)' }}>Legenda</b>
          {layer === 'das' && (<>
            {KELAS_LUAS.map((k) => <span key={k.label}><i style={{ background: k.col }} />{k.label}</span>)}
            <span><i style={{ background: '#cfd8dc' }} />DAS &lt; 10 ribu ha (digabung per BPDAS)</span>
            <span><i style={{ background: '#e53935', border: '2px solid #7f0000' }} />DAS prioritas</span>
            {penanda && <span><i className="c" style={{ background: '#ffeb3b', border: '2px solid #b71c1c' }} />Penanda DAS prioritas</span>}
          </>)}
          {layer === 'prioritas' && (<><span><i style={{ background: '#e53935', border: '2px solid #7f0000' }} />DAS prioritas</span>{penanda && <span><i className="c" style={{ background: '#ffeb3b', border: '2px solid #b71c1c' }} />Penanda DAS prioritas</span>}<span><i style={{ background: '#fff', border: '1px solid #90a4ae' }} />DAS lainnya (≥ 10 ribu ha)</span></>)}
          {layer === 'bpdas' && <span>Warna membedakan 36 wilayah kerja BPDAS; arahkan kursor untuk melihat nama & jumlah DAS.</span>}
          {layer === 'praktik' && (<>
            <span><i style={{ background: '#ffcc80', border: '2px solid #ef6c00' }} />DAS lokasi praktik baik</span>
            {Object.entries(JENIS_COL).map(([k, c]) => <span key={k}><i className="c" style={{ background: c }} />{k}</span>)}
          </>)}
          {layer === 'neraca' && Object.entries(TEKANAN_COL).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}
          {layer === 'defisit' && (<><span><i style={{ background: '#e65100' }} />Neraca air defisit (Jawa, Bali & NT)</span><span><i style={{ background: '#4caf50' }} />Tidak defisit</span></>)}
          {layer === 'rhl' && <span><i style={{ background: '#2e7d32' }} />Sumut, Riau, Kaltim & Kaltara</span>}
          {layer === 'airtanah' && (<><span><i className="c" style={{ background: '#1565c0' }} />Laju penurunan muka tanah (ukuran = laju maks.)</span><span><i className="c" style={{ background: '#fff', border: '2px dashed #c62828' }} />Cekungan air tanah rawan</span></>)}
        </div>
        <p className="src" style={{ marginTop: 0 }}>{[].concat(active.src).map((s) => SOURCES[s]).join(' · ')}</p>
        {active.grup === 'DAS' && <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>Geometri disederhanakan untuk tampilan web; untuk analisis gunakan shapefile asli. Atribut "prioritas" mengikuti data KLHK (edisi 2019); 4 serpihan poligon prioritas &lt; 1.000 ha tidak ditampilkan.</p>}
        {layer === 'neraca' && <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>Klasifikasi indikatif berdasarkan uraian wilayah dalam paparan; bukan hasil neraca air resmi per provinsi.</p>}
        <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>Ganti peta dasar melalui ikon lapisan di pojok kanan atas peta.</p>
      </aside>

      <div className="map" style={{ position: 'relative' }}>
        {loading && <div className="map-loading">Memuat lapisan…</div>}
        <MapContainer center={[-2.4, 117.5]} zoom={5} minZoom={4} preferCanvas style={{ height: '100%', width: '100%' }} scrollWheelZoom>
          <LayersControl position="topright">
            {BASEMAPS.map((b) => (
              <LayersControl.BaseLayer key={b.name} name={b.name} checked={!!b.checked}>
                <TileLayer url={b.url} attribution={b.attribution} maxZoom={b.maxZoom} />
              </LayersControl.BaseLayer>
            ))}
          </LayersControl>

          <FitView layer={layer} />

          {/* ----- Lapisan DAS ----- */}
          {layer === 'das' && geo.das_kecil && (
            <GeoJSON key="das-kecil" data={geo.das_kecil}
              style={{ weight: 0.3, color: '#90a4ae', fillColor: '#cfd8dc', fillOpacity: 0.55 }}
              onEachFeature={(f, l) => l.bindTooltip(`<b>DAS kecil &lt; 10 ribu ha</b><br/>BPDAS ${f.properties.bpdas}: ${nf(f.properties.n_das)} DAS`, { sticky: true })} />
          )}
          {layer === 'das' && geo.das_utama && (
            <GeoJSON key="das-utama" data={geo.das_utama}
              style={(f) => ({ weight: 0.5, color: '#ffffff', fillColor: kelas(f.properties.ha).col, fillOpacity: 0.72 })}
              onEachFeature={(f, l) => l.bindTooltip(dasTip(f.properties), { sticky: true })} />
          )}

          {layer === 'das' && geo.das_prioritas && (
            <GeoJSON key="das-prio-overlay" data={geo.das_prioritas} filter={(f) => f.properties.ha >= 1000}
              style={{ weight: 1.6, color: '#7f0000', fillColor: '#e53935', fillOpacity: 0.78 }}
              onEachFeature={(f, l) => l.bindTooltip(dasTip(f.properties), { sticky: true })} />
          )}

          {layer === 'prioritas' && geo.das_utama && (
            <GeoJSON key="prio-base" data={geo.das_utama}
              style={{ weight: 0.4, color: '#90a4ae', fillColor: '#ffffff', fillOpacity: 0.35 }}
              onEachFeature={(f, l) => l.bindTooltip(dasTip(f.properties), { sticky: true })} />
          )}
          {layer === 'prioritas' && geo.das_prioritas && (
            <GeoJSON key="prio" data={geo.das_prioritas} filter={(f) => f.properties.ha >= 1000}
              style={{ weight: 1.6, color: '#7f0000', fillColor: '#e53935', fillOpacity: 0.7 }}
              onEachFeature={(f, l) => l.bindTooltip(dasTip(f.properties), { sticky: true })} />
          )}

          {(layer === 'bpdas' || layer === 'praktik') && geo.bpdas && (
            <GeoJSON key={`bpdas-${layer}`} data={geo.bpdas}
              style={(f) => (layer === 'bpdas'
                ? { weight: 1, color: '#ffffff', fillColor: hashCol(f.properties.bpdas), fillOpacity: 0.6 }
                : { weight: 0.6, color: '#90a4ae', fillColor: '#eceff1', fillOpacity: 0.4 })}
              onEachFeature={(f, l) => l.bindTooltip(`<b>BPDAS ${f.properties.bpdas}</b><br/>${nf(f.properties.n_das)} DAS · ${nf(f.properties.ha / 1e6, 2)} juta ha`, { sticky: true })} />
          )}
          {layer === 'praktik' && geo.das_praktik && (
            <GeoJSON key="das-praktik" data={geo.das_praktik}
              style={{ weight: 2, color: '#ef6c00', fillColor: '#ffcc80', fillOpacity: 0.65 }}
              onEachFeature={(f, l) => l.bindTooltip(`<b>${PRAKTIK_KET[f.properties.praktik] || f.properties.nama}</b><br/>${nf(f.properties.ha)} ha · BPDAS ${f.properties.bpdas}`, { sticky: true })} />
          )}

          {/* ----- Lapisan tematik provinsi ----- */}
          {active.grup === 'Tematik' && geo.provinsi && (
            <GeoJSON key={`prov-${layer}`} data={geo.provinsi} style={provStyle} onEachFeature={provEach} />
          )}

          <Pane name="titik" style={{ zIndex: 650 }}>
            {(layer === 'das' || layer === 'prioritas') && penanda && geo.das_prioritas_titik && geo.das_prioritas_titik.features.map((f) => (
              <CircleMarker key={`pt-${f.properties.kd_das}-${f.geometry.coordinates.join()}`}
                center={[f.geometry.coordinates[1], f.geometry.coordinates[0]]}
                radius={f.properties.ha >= 1000000 ? 8 : f.properties.ha >= 250000 ? 6.5 : 5}
                pathOptions={{ color: '#b71c1c', weight: 2, fillColor: '#ffeb3b', fillOpacity: 1 }}>
                <LTooltip direction="top" offset={[0, -6]}>
                  <b>DAS {f.properties.nama}</b> (prioritas)<br />{nf(f.properties.ha)} ha · BPDAS {f.properties.bpdas}
                </LTooltip>
              </CircleMarker>
            ))}
            {layer === 'airtanah' && CAT_RAWAN.map((c) => (
              <CircleMarker key={c.nama} center={[c.lat, c.lng]} radius={16} pathOptions={{ color: '#c62828', weight: 2, dashArray: '4 4', fillOpacity: 0.05 }}>
                <LTooltip>{c.nama} (rawan)</LTooltip>
              </CircleMarker>
            ))}
            {layer === 'airtanah' && SUBSIDENCE_POINTS.map((s) => (
              <CircleMarker key={s.nama} center={[s.lat, s.lng]} radius={4 + s.max * 1.3} pathOptions={{ color: '#0a2c5a', weight: 1.5, fillColor: '#1565c0', fillOpacity: 0.7 }}>
                <Popup><b>{s.nama}</b><br />Penurunan muka tanah {nf(s.min, 1)}–{nf(s.max, 1)} cm/tahun</Popup>
                <LTooltip>{s.nama}: hingga {nf(s.max, 1)} cm/th</LTooltip>
              </CircleMarker>
            ))}
            {layer === 'praktik' && LOKASI_PRAKTIK.map((p) => (
              <CircleMarker key={p.nama} center={[p.lat, p.lng]} radius={9} pathOptions={{ color: '#fff', weight: 2, fillColor: JENIS_COL[p.jenis], fillOpacity: 0.95 }}>
                <Popup><b>{p.nama}</b><br /><i>{p.jenis}</i><br />{p.ket}</Popup>
                <LTooltip>{p.nama}</LTooltip>
              </CircleMarker>
            ))}
          </Pane>
        </MapContainer>
      </div>
    </div>
  );
}
