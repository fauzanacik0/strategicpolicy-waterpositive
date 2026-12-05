import { KPI, RUANG_LINGKUP, SWASEMBADA_AIR } from '../data/data.js';
import { Card, Icon, Kpi, SectionHead } from '../components/ui.jsx';
import { WefChart } from '../components/charts.jsx';
import Progress from '../components/Progress.jsx';

export default function Ringkasan({ go }) {
  return (
    <>
      <section className="grid g6">
        {KPI.map((k) => <Kpi key={k.label} k={k} />)}
      </section>

      <section>
        <SectionHead pill="Ruang Lingkup Pekerjaan" icon="ListChecks" title="Lima butir ruang lingkup konsultan individual">
          Dashboard disusun mengikuti ruang lingkup KAK. Klik kartu untuk membuka bagiannya.
        </SectionHead>
        <div className="grid g5" style={{ marginTop: 14 }}>
          {RUANG_LINGKUP.map((r) => (
            <div key={r.no} className="card scope-card" onClick={() => go(r.tab)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && go(r.tab)}>
              <span className="n">0{r.no}</span>
              <h3 style={{ marginTop: 8 }}>{r.judul}</h3>
              <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 6 }}>{r.uraian}</p>
              <p style={{ marginTop: 10, fontSize: 12.5, fontWeight: 700, color: 'var(--blue)', display: 'flex', gap: 4, alignItems: 'center' }}>Buka bagian <Icon name="ArrowRight" size={14} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid g2">
        <Card title="Indikator Swasembada Air RPJMN 2025–2029" sub="Baseline 2025 → target 2029 · Program Prioritas 12, KP 04 Konservasi SDA" src="BAP1">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
            {SWASEMBADA_AIR.map((s) => (
              <div key={s.indikator} className={`target ${s.fokus ? 'fokus' : ''}`}>
                <Icon name={s.icon} className="ic" />
                <span className="nm">{s.indikator}</span>
                <span className="b">{s.b}<small>2025</small></span>
                <span className="t">{s.t}<small>2029</small></span>
              </div>
            ))}
          </div>
        </Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Posisi Indonesia dalam WEF Nexus Index 2023" sub="Skor total 65 · peringkat ke-33 (naik dari ke-38 pada 2022)" src="WEF">
            <WefChart />
            <p style={{ fontSize: 12.5, marginTop: 4 }}>Pilar air paling kuat (peringkat 11 dunia, turun dari 7), tetapi pengambilan air tawar sudah 11% dari sumber internal dan tekanan terpusat di Jawa, Bali, dan Nusa Tenggara.</p>
          </Card>
          <Card title="Pesan kunci" className="accent-l">
            <p style={{ fontSize: 14, marginTop: 8, lineHeight: 1.55 }}>
              <b>Swasembada Air tidak akan tercapai jika hanya menggunakan air lebih sedikit tanpa memulihkan ekosistem.</b> Water Positive menggeser paradigma dari <i>less water use</i> menjadi <i>net positive impact</i> pada sistem air di tingkat DAS, dengan PJLH sebagai instrumen pembiayaan konservasi.
            </p>
            <p className="src">Direktur KKSDA Bappenas, Lokakarya Water Positive (Juli & September 2026)</p>
          </Card>
        </div>
      </section>

      <section>
        <SectionHead pill="Progres Pekerjaan" tone="green" icon="ClipboardCheck" title="Status per butir ruang lingkup">
          Status disimpan di peramban (localStorage) masing-masing pengguna.
        </SectionHead>
        <div style={{ marginTop: 14 }}><Progress /></div>
      </section>
    </>
  );
}
