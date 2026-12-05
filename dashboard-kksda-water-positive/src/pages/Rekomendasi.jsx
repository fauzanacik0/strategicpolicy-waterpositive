import { REKOMENDASI } from '../data/data.js';
import { Draft, SectionHead } from '../components/ui.jsx';

export default function Rekomendasi() {
  return (
    <>
      <SectionHead pill="Ruang Lingkup 4" tone="plum" icon="Gavel" title="Rekomendasi kebijakan untuk mendukung pelaksanaan strategi">
        Delapan rekomendasi yang menautkan temuan permasalahan, kerangka Water Positive, dan strategi S1–S5 ke instrumen kebijakan, penanggung jawab, dan horizon waktu.
      </SectionHead>
      <div><Draft label="Draf konsultan — untuk dibahas dalam FGD bersama Dit. KKSDA" /></div>
      <section className="grid g2">
        {REKOMENDASI.map((r) => (
          <div key={r.no} className="card rek">
            <span className="no">{r.no}</span>
            <div>
              <h3>{r.judul}</h3>
              <p>{r.isi}</p>
              <div className="meta">
                <span className="chip">Instrumen: {r.instrumen}</span>
                <span className="chip">PJ: {r.pj}</span>
                <span className="chip g">{r.horizon}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
