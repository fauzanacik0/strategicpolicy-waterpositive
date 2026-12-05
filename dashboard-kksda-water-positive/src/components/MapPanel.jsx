import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, CircleMarker, Popup, Tooltip as LTooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { SUBSIDENCE_POINTS, CAT_RAWAN, LOKASI_PRAKTIK, SOURCES } from '../data/data.js';
import { nf } from './ui.jsx';

const LAYERS = [
  { id: 'neraca', judul: 'Tekanan neraca air', ket: 'Provinsi dengan rasio ketersediaan air rendah/menengah', src: 'MIPK' },
  { id: 'defisit', judul: 'Defisit air per pulau', ket: 'Jawa, Bali & Nusa Tenggara berstatus defisit', src: ['BAP19', 'MIPK'] },
  { id: 'airtanah', judul: 'Air tanah & penurunan muka tanah', ket: 'Laju amblesan kota & CAT rawan', src: ['BG', 'ESDM'] },
  { id: 'praktik', judul: 'Lokasi praktik & intervensi DAS', ket: 'PJLH, sumur resapan, RHL, kebijakan DAS', src: ['BAP3', 'KHT'] },
  { id: 'rhl', judul: 'Provinsi proyek RHL berbasis karbon', ket: 'Proyek strategis rehabilitasi lahan kritis', src: 'KLHK' },
];

const TEKANAN_COL = {
  'Rasio ketersediaan rendah': '#c62828',
  'Rasio ketersediaan menengah': '#f2a900',
  'Tidak disebut dalam paparan': '#dfe6ee',
};
const JENIS_COL = { PJLH: '#ef6c00', 'Konservasi air tanah': '#0277bd', 'RHL & pola ruang': '#2e7d32', 'Kebijakan DAS': '#6a1b9a', 'Usulan PSN': '#00838f' };

export default function MapPanel() {
  const [geo, setGeo] = useState(null);
  const [layer, setLayer] = useState('neraca');
  useEffect(() => {
    fetch('/geo/provinsi.geojson').then((r) => r.json()).then(setGeo).catch(() => setGeo(null));
  }, []);
  const active = LAYERS.find((l) => l.id === layer);

  const style = useMemo(() => (f) => {
    const p = f.properties;
    const base = { weight: 0.8, color: '#ffffff', fillOpacity: 0.78 };
    if (layer === 'neraca') return { ...base, fillColor: TEKANAN_COL[p.tekanan] };
    if (layer === 'defisit') return { ...base, fillColor: p.defisit_pulau ? '#e65100' : '#4caf50', fillOpacity: 0.6 };
    if (layer === 'rhl') return { ...base, fillColor: p.rhl_karbon ? '#2e7d32' : '#dfe6ee' };
    return { ...base, fillColor: '#dfe6ee', fillOpacity: 0.55 };
  }, [layer]);

  const onEach = (f, l) => {
    const p = f.properties;
    const txt = layer === 'neraca' ? p.tekanan
      : layer === 'defisit' ? (p.defisit_pulau ? `Pulau ${p.pulau}: neraca air defisit` : `Pulau ${p.pulau}: tidak defisit`)
      : layer === 'rhl' ? (p.rhl_karbon ? 'Lokasi proyek RHL berbasis karbon' : '—') : p.pulau;
    l.bindTooltip(`<b>${p.nama}</b><br/>${txt}`, { sticky: true });
  };

  return (
    <div className="map-shell">
      <aside className="map-side">
        <b style={{ color: 'var(--navy)', fontSize: 14 }}>Lapisan peta</b>
        {LAYERS.map((l) => (
          <button key={l.id} className={`layer-btn ${layer === l.id ? 'on' : ''}`} onClick={() => setLayer(l.id)}>
            <b>{l.judul}</b>
            <span>{l.ket}</span>
          </button>
        ))}
        <div className="legend">
          <b style={{ color: 'var(--navy)' }}>Legenda</b>
          {layer === 'neraca' && Object.entries(TEKANAN_COL).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}
          {layer === 'defisit' && (<><span><i style={{ background: '#e65100' }} />Neraca air defisit (Jawa, Bali & NT)</span><span><i style={{ background: '#4caf50' }} />Tidak defisit</span></>)}
          {layer === 'rhl' && (<><span><i style={{ background: '#2e7d32' }} />Sumut, Riau, Kaltim & Kaltara</span></>)}
          {layer === 'airtanah' && (<><span><i className="c" style={{ background: '#1565c0' }} />Laju penurunan muka tanah (ukuran = laju maks.)</span><span><i className="c" style={{ background: '#fff', border: '2px dashed #c62828' }} />Cekungan air tanah rawan</span></>)}
          {layer === 'praktik' && Object.entries(JENIS_COL).map(([k, c]) => <span key={k}><i className="c" style={{ background: c }} />{k}</span>)}
        </div>
        <p className="src" style={{ marginTop: 0 }}>{[].concat(active.src).map((s) => SOURCES[s]).join(' · ')}</p>
        {layer === 'neraca' && <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>Klasifikasi indikatif berdasarkan uraian wilayah dalam paparan; bukan hasil neraca air resmi per provinsi. Batas provinsi: peta dasar BAKOSURTANAL 1:250.000 (pembagian provinsi lama).</p>}
        {layer === 'rhl' && <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>Kalimantan Utara tergabung dalam poligon Kalimantan Timur pada peta dasar.</p>}
      </aside>
      <div className="map">
        <MapContainer center={[-2.4, 117.5]} zoom={5} minZoom={4} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors &copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          {geo && <GeoJSON key={layer} data={geo} style={style} onEachFeature={onEach} />}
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
            <CircleMarker key={p.nama} center={[p.lat, p.lng]} radius={11} pathOptions={{ color: '#fff', weight: 2, fillColor: JENIS_COL[p.jenis], fillOpacity: 0.95 }}>
              <Popup><b>{p.nama}</b><br /><i>{p.jenis}</i><br />{p.ket}</Popup>
              <LTooltip>{p.nama}</LTooltip>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
