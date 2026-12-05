import { ARAH_KEBIJAKAN, STRATEGI, TAHAPAN, SWASEMBADA_AIR, RENJA_PDASRH_2027 } from '../data/data.js';
import { Card, Draft, Icon, SectionHead, Src } from '../components/ui.jsx';

export default function Strategi() {
  return (
    <>
      <SectionHead pill="Ruang Lingkup 2" tone="green" icon="Target" title="Kerangka strategi kebijakan konservasi SDA untuk mendukung Swasembada Air">
        Arah kebijakan, sasaran, prioritas, rencana aksi, dan tahapan pelaksanaan. Matriks ini adalah draf konsultan yang dirangkai dari RPJMN 2025–2029, roadmap Kemenhut, dan Peta Jalan WEF Nexus.
      </SectionHead>

      <div className="card" style={{ background: 'linear-gradient(100deg, #0a2c5a, #1565c0)', color: '#fff', border: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.8, fontWeight: 700 }}>Tujuan kebijakan</span>
          <Draft />
        </div>
        <p style={{ fontSize: 17, fontWeight: 600, marginTop: 8, lineHeight: 1.5 }}>{ARAH_KEBIJAKAN.tujuan}</p>
        <p style={{ fontSize: 12, opacity: 0.8, marginTop: 10 }}>Rujukan: RPJMN 2025–2029 PN 2 → PP 12 Swasembada Air → KP 04 Konservasi SDA; game changer RPJPN pendekatan terpadu FEW Nexus.</p>
      </div>

      <section className="grid g3">
        {STRATEGI.map((s) => (
          <div key={s.kode} className="card strat" style={{ borderTopColor: s.warna }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="kode" style={{ background: s.warna }}>{s.kode}</span>
              <Draft />
            </div>
            <h3>{s.judul}</h3>
            <dl>
              <div><dt>Arah kebijakan</dt><dd>{s.arah}</dd></div>
              <div><dt>Sasaran</dt><dd><ul>{s.sasaran.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
              <div><dt>Prioritas</dt><dd>{s.prioritas}</dd></div>
              <div><dt>Rencana aksi</dt><dd><ul>{s.aksi.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
              <div><dt>Penanggung jawab</dt><dd>{s.pj}</dd></div>
            </dl>
          </div>
        ))}
        <Card title="Sasaran yang sudah terkunci di RPJMN" sub="Indikator yang langsung disumbang strategi S1–S3" src="BAP1">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            {SWASEMBADA_AIR.slice(0, 4).map((s) => (
              <div key={s.indikator} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13, borderBottom: '1px dashed var(--line)', paddingBottom: 6 }}>
                <span>{s.indikator}</span><b style={{ whiteSpace: 'nowrap', color: 'var(--navy)' }}>{s.b} → {s.t}</b>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card title="Matriks rencana aksi" sub="Ringkasan lintas strategi untuk pembahasan FGD" draft>
        <div className="tbl-wrap" style={{ marginTop: 12 }}>
          <table className="tbl">
            <thead><tr><th>Kode</th><th>Strategi</th><th>Rencana aksi utama</th><th>Lokasi prioritas</th><th>Penanggung jawab</th></tr></thead>
            <tbody>
              {STRATEGI.map((s) => (
                <tr key={s.kode}>
                  <td><b style={{ color: s.warna }}>{s.kode}</b></td>
                  <td><b>{s.judul}</b></td>
                  <td>{s.aksi.join('; ')}</td>
                  <td>{s.prioritas}</td>
                  <td>{s.pj}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Tahapan pelaksanaan 2025–2045" sub="Selaras dengan pentahapan Peta Jalan WEF Nexus Indonesia dan horizon RPJMN" src="WEF" draft>
        <div className="timeline" style={{ marginTop: 22 }}>
          {TAHAPAN.map((t) => (
            <div key={t.periode} className={`tl ${t.aktif ? 'on' : ''}`}>
              <b>{t.periode}{t.aktif ? ' · saat ini' : ''}</b>
              <h4>{t.judul}</h4>
              <p>{t.fokus}</p>
            </div>
          ))}
        </div>
      </Card>

      <section className="grid g2">
        <Card title="Lima pilar roadmap Kemenhut menuju Indonesia Water Positive 2045" src="KHT">
          <ol style={{ margin: '10px 0 0', paddingLeft: 18, fontSize: 13, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li><b>Standardisasi metrik nasional:</b> KRA, KAT, dan sedimentasi sebagai tolok ukur resmi.</li>
            <li><b>Penguatan sinergi perencanaan:</b> RPDAS dan Neraca Air Nasional ke RPJPN/RPJMN.</li>
            <li><b>Akselerasi pemulihan 250 DAS dipulihkan:</b> RHL vegetatif, agroforestri, dan KTA sipil teknis.</li>
            <li><b>Interoperabilitas data:</b> SIPDAS Kemenhut dengan sistem SDA KemenPU dan BMKG.</li>
            <li><b>Pelembagaan PJLH & Forum DAS:</b> replikasi imbal jasa lingkungan di DAS kritis.</li>
          </ol>
        </Card>
        <Card title="Target Renja Ditjen PDASRH 2027 yang menopang strategi" sub="Pagu Ditjen PDASRH 2027 Rp1,339 T dari total Kemenhut Rp8,69 T" src="BAP3">
          <div className="tbl-wrap" style={{ marginTop: 10 }}>
            <table className="tbl">
              <tbody>
                {RENJA_PDASRH_2027.map((r) => (
                  <tr key={r.kegiatan}><td>{r.kegiatan}</td><td style={{ textAlign: 'right', fontWeight: 700, whiteSpace: 'nowrap' }}>{r.target}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </>
  );
}
