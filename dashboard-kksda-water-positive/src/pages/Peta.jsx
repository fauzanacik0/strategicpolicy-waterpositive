import { useState } from 'react';
import { PETA_RUJUKAN } from '../data/data.js';
import { Card, SectionHead, Src } from '../components/ui.jsx';
import MapPanel from '../components/MapPanel.jsx';

export default function Peta() {
  const [zoom, setZoom] = useState(null);
  return (
    <>
      <SectionHead pill="Analisis Spasial" icon="Map" title="Peta spasial konservasi SDA & Water Positive">
        Peta interaktif batas DAS KLHK (16.958 DAS, DAS prioritas, wilayah kerja BPDAS, DAS lokasi praktik baik) serta lapisan tematik tekanan neraca air dan air tanah, dilengkapi peta rujukan Kemenhut untuk lahan kritis dan prioritas RHL.
      </SectionHead>
      <MapPanel />
      <Card title="Peta rujukan dari bahan Kemenhut (PEPDAS)" sub="Klik gambar untuk memperbesar">
        <div className="gallery" style={{ marginTop: 12 }}>
          {PETA_RUJUKAN.map((p) => (
            <figure key={p.file}>
              <img src={p.file} alt={p.judul} loading="lazy" onClick={() => setZoom(p)} />
              <figcaption><b>{p.judul}</b><br /><span style={{ color: 'var(--muted)' }}>{p.ket}</span></figcaption>
            </figure>
          ))}
        </div>
        <Src k="KHT" />
      </Card>
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(null)} role="dialog" aria-label={zoom.judul}>
          <img src={zoom.file} alt={zoom.judul} />
        </div>
      )}
    </>
  );
}
