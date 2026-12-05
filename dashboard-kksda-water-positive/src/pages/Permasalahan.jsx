import {
  KONDISI_AIR, DAMPAK, AKAR_MASALAH, RANTAI_DEGRADASI, TANTANGAN_KEBIJAKAN, DEFINISI_WP, DEFINISI_OPERASIONAL,
  PARADIGMA, MANFAAT_WP, PRINSIP_WP, PILAR_UN, PERTANYAAN_KUNCI, RELEVANSI_INDONESIA,
} from '../data/data.js';
import { Card, Draft, Icon, SectionHead, Src } from '../components/ui.jsx';
import {
  LahanKritisChart, LajuKekritisanChart, DeforestasiChart, IkaChart, AlokasiChart, SubsidenceChart, StatusDasChart,
} from '../components/charts.jsx';

const chainCol = ['#4c8c2b', '#f2a900', '#ef6c00', '#c62828'];
const paraCol = ['#5b7fa6', '#1565c0', '#0a2c5a'];

export default function Permasalahan() {
  return (
    <>
      <SectionHead pill="Ruang Lingkup 1 · Bagian A" icon="Search" title="Analisis permasalahan dan tantangan kebijakan konservasi SDA">
        Kondisi, dampak, dan akar masalah sumber daya air, dilengkapi tren degradasi DAS dan kualitas air sebagai dasar perumusan kebijakan.
      </SectionHead>

      <section className="grid g2" style={{ alignItems: 'start' }}>
        <div className="info-box green">
          <span className="tag">Kondisi Air</span>
          <div className="grid g3" style={{ gap: 18 }}>
            {KONDISI_AIR.map((k) => (
              <div key={k.text} className="tile">
                <span className="circle"><Icon name={k.icon} size={26} /></span>
                <span>{k.text}</span>
              </div>
            ))}
          </div>
          <Src k="BAP1" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div className="info-box gold">
            <span className="tag">Dampak</span>
            <div className="grid g3" style={{ gap: 14 }}>
              {DAMPAK.map((d, i) => (
                <div key={d} className="tile">
                  <span className="circle" style={{ background: '#fdf1dc', color: '#b7791f' }}><Icon name={['HeartPulse', 'Wheat', 'Scale'][i]} size={24} /></span>
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="info-box blue">
            <span className="tag">Permasalahan</span>
            <div className="grid g3" style={{ gap: 14 }}>
              {AKAR_MASALAH.map((d, i) => (
                <div key={d} className="tile">
                  <span className="circle" style={{ background: '#e3ecf7', color: 'var(--navy-2)' }}><Icon name={['Building2', 'Waves', 'Landmark'][i]} size={24} /></span>
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Card title="Rantai degradasi DAS: dari tutupan vegetasi ke bencana hidrometeorologi" src="KHT">
        <div className="chain" style={{ marginTop: 12 }}>
          {RANTAI_DEGRADASI.map((r, i) => (
            <div key={r.t} className="chain-step" style={{ borderTop: `4px solid ${chainCol[i]}` }}>
              <span className="n" style={{ color: chainCol[i] }}>{i + 1} · {r.t}</span>
              <p>{r.d}</p>
            </div>
          ))}
        </div>
      </Card>

      <section className="grid g2">
        <Card title="Lahan kritis turun 1,7 juta ha sejak 2018, tetapi masih 12,29 juta ha" sub="Luas lahan kritis nasional, juta ha" src="KHT"><LahanKritisChart /></Card>
        <Card title="Laju kekritisan lahan naik ke kategori sangat tinggi" sub="% terhadap total luas daratan menurut paparan PEPDAS (diolah dari KLHK, BIG, BPS)" src="KHT">
          <LajuKekritisanChart />
          <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>Catatan: definisi penyebut indikator ini perlu dikonfirmasi ke PEPDAS karena berbeda dengan rasio luas lahan kritis terhadap daratan.</p>
        </Card>
        <Card title="Deforestasi netto melonjak pada 2024" sub="Ribu ha per tahun · bruto 2024 216,2 ribu ha dikurangi reforestasi 40,8 ribu ha" src="KLHK"><DeforestasiChart /></Card>
        <Card title="Indeks Kualitas Air naik tetapi selalu di bawah target" sub="IKA nasional (garis) vs target RPJMN (◆) · target 2023 tidak tersedia" src="KLHK"><IkaChart /></Card>
        <Card title="Penurunan muka tanah kota Pantura hingga 11 cm/tahun" sub="Rentang laju minimum–maksimum, cm/tahun" src="BG"><SubsidenceChart /></Card>
        <Card title="Tiga perempat pemanfaatan air untuk irigasi" sub="Porsi pemanfaatan sumber daya air per sektor" src="MIPK"><AlokasiChart /></Card>
      </section>

      <section className="grid g2">
        <Card title="Status daya dukung DAS" sub="4.489 DAS (95,1 juta ha; 50% luas tangkapan) perlu dipulihkan" src="KHT"><StatusDasChart /></Card>
        <Card title="Tantangan kebijakan" sub="Sintesis dari bahan lokakarya dan rakor">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
            {TANTANGAN_KEBIJAKAN.map((t) => (
              <div key={t.t} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 10 }}>
                <Icon name="CircleAlert" size={22} style={{ color: 'var(--orange)' }} />
                <div><b style={{ fontSize: 13.5 }}>{t.t}</b><p style={{ fontSize: 12.5, color: 'var(--muted)' }}>{t.d}</p></div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <SectionHead pill="Ruang Lingkup 1 · Bagian B" tone="teal" icon="Droplet" title="Kerangka awal Water Positive">
        Pendekatan, prinsip, definisi operasional, dan relevansi bagi Indonesia, dirangkum dari lokakarya Juli dan September 2026 serta paparan Kemenhut.
      </SectionHead>

      <section className="grid g2" style={{ alignItems: 'start' }}>
        <Card title="Definisi rujukan">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
            {DEFINISI_WP.map((d) => <div key={d.sumber} className="def"><b>{d.sumber}</b>{d.teks}</div>)}
            <div className="def op"><b style={{ display: 'flex', justifyContent: 'space-between' }}>Usulan definisi operasional Indonesia <Draft /></b>{DEFINISI_OPERASIONAL.teks}</div>
          </div>
          <Src k={['BAP1', 'BAP2', 'KHT']} />
        </Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Pendekatan: dari batas tapak ke bentang DAS" src="KHT">
            <div className="para" style={{ marginTop: 10 }}>
              {PARADIGMA.map((p, i) => (
                <div key={p.t} className="para-step" style={{ background: paraCol[i] }}>
                  <span>{i + 1} · {p.s}</span><h4>{p.t}</h4><p>{p.d}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 10, fontSize: 13, fontStyle: 'italic', color: 'var(--green-d)' }}>"Water Positive sejati tidak tercapai tanpa pemulihan spons hidrologis di kawasan hulu DAS."</p>
          </Card>
          <Card title="Manfaat terhadap sumber air dinilai melalui" src="BAP2">
            <div className="grid g2" style={{ marginTop: 10, gap: 12 }}>
              {MANFAAT_WP.map((m) => (
                <div key={m.k} className="benefit">
                  <span className="bi"><Icon name={m.icon} /></span>
                  <div><b>{m.k} · {m.id}</b><p>{m.d}</p></div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="grid g3">
        <Card title="Prinsip" src="BAP2">
          <ol style={{ margin: '10px 0 0', paddingLeft: 18, fontSize: 13, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PRINSIP_WP.map((p) => <li key={p.t}><b>{p.t}.</b> {p.d}</li>)}
          </ol>
        </Card>
        <Card title="Pilar implementasi (UN Water Conference 2023)" src="BAP1">
          <div className="grid g2" style={{ marginTop: 10, gap: 8 }}>
            {PILAR_UN.map((p) => <span key={p} className="chip" style={{ padding: '8px 10px', borderRadius: 10 }}>{p}</span>)}
          </div>
        </Card>
        <Card title="Relevansi bagi Indonesia" src={['BAP1', 'BAP3']}>
          <ul style={{ margin: '10px 0 0', paddingLeft: 18, fontSize: 13, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {RELEVANSI_INDONESIA.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </Card>
      </section>

      <Card title="Dari 'Water Positive' ke dampak air yang terukur: enam pertanyaan kunci" sub="Tantangannya bukan pada definisi, tetapi menerjemahkan aksi menjadi dampak yang terukur dan terbukti." src="BAP2">
        <div className="q6" style={{ marginTop: 12 }}>
          {PERTANYAAN_KUNCI.map((q) => <div key={q.k}><b>{q.k}</b><p>{q.q}</p></div>)}
        </div>
        <div className="flow" style={{ marginTop: 16 }}>
          <div style={{ background: '#e3ecf7' }}>Penerima manfaat<br /><small>PLTA · PDAM · perkebunan · industri</small></div>
          <div className="arrow"><Icon name="ArrowRight" /></div>
          <div style={{ background: '#fff4d6' }}>Insentif / pembayaran<br /><small>PJLH</small></div>
          <div className="arrow"><Icon name="ArrowRight" /></div>
          <div style={{ background: '#eaf6dd' }}>Aksi konservasi<br /><small>RHL · mata air · erosi & sedimen</small></div>
          <div className="arrow"><Icon name="ArrowRight" /></div>
          <div style={{ background: '#e0f2f1' }}>Manfaat hidrologis<br /><small>diukur & diverifikasi (MRV)</small></div>
        </div>
      </Card>
    </>
  );
}
