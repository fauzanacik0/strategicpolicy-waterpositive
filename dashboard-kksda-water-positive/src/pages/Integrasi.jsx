import { MATRIKS_INTEGRASI, PARAMETER_DAS, KTA, BEST_PRACTICE_NASIONAL, BEST_PRACTICE_GLOBAL } from '../data/data.js';
import { Card, Draft, Icon, SectionHead, Src } from '../components/ui.jsx';
import { CimanukChart, RurhlEkoChart, RurhlFungsiChart } from '../components/charts.jsx';

const Dot = ({ v }) => <span className={`dot d${v}`} title={['—', 'Pendukung', 'Utama'][v]} />;

export default function Integrasi() {
  return (
    <>
      <SectionHead pill="Ruang Lingkup 3" tone="teal" icon="GitMerge" title="Integrasi Water Positive dengan konservasi SDA di DTA/DAS dan praktik terbaik">
        Bagaimana intervensi pengelolaan DAS menghasilkan manfaat Water Positive yang terukur, beserta pembelajaran dari praktik nasional dan global.
      </SectionHead>

      <Card title="Matriks integrasi: intervensi DAS × manfaat Water Positive" sub="Lingkaran hijau tua = kontribusi utama · hijau muda = pendukung · abu-abu = tidak langsung" draft>
        <div className="tbl-wrap" style={{ marginTop: 12 }}>
          <table className="tbl">
            <thead><tr><th>Intervensi</th><th style={{ textAlign: 'center' }}>Protection</th><th style={{ textAlign: 'center' }}>Recharge</th><th style={{ textAlign: 'center' }}>Quality</th><th style={{ textAlign: 'center' }}>Flow</th><th>Indikator pembuktian</th></tr></thead>
            <tbody>
              {MATRIKS_INTEGRASI.map((m) => (
                <tr key={m.intervensi}>
                  <td><b>{m.intervensi}</b></td>
                  {['P', 'R', 'Q', 'F'].map((k) => <td key={k} style={{ textAlign: 'center' }}><Dot v={m[k]} /></td>)}
                  <td>{m.indikator}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Src k="KHT" />
      </Card>

      <section className="grid g4">
        {PARAMETER_DAS.map((p) => (
          <div key={p.k} className="card">
            <span className="chip">{p.k}</span>
            <h3 style={{ marginTop: 8 }}>{p.nama}</h3>
            <p style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12.5, marginTop: 6, color: 'var(--navy-2)' }}>{p.rumus}</p>
            <p style={{ fontSize: 20, fontWeight: 800, color: p.k === 'IPA' ? 'var(--red)' : 'var(--green-d)', marginTop: 6 }}>{p.target}</p>
            <p style={{ fontSize: 12.5, color: 'var(--muted)' }}>{p.makna}</p>
            <Src k="KHT" />
          </div>
        ))}
      </section>

      <section className="grid g2">
        <Card title="Sasaran RHL per ekosistem (RURHL-DAS)" sub="Total ±12,35 juta ha · SK Menteri LHK 10054/2022" src="KHT"><RurhlEkoChart /></Card>
        <Card title="Sasaran RHL per fungsi kawasan" sub="Juta ha · RHL dalam kawasan hutan ±6,5 juta ha" src="KHT"><RurhlFungsiChart /></Card>
      </section>

      <Card title="Teknik konservasi tanah dan air (KTA) sebagai satuan intervensi Water Positive" sub="Standar teknis Permen LHK 23/2021" src="KHT">
        <div className="grid g3" style={{ marginTop: 12 }}>
          {KTA.map((k) => (
            <div key={k.nama} style={{ border: '1px solid var(--line)', borderRadius: 12, padding: 12 }}>
              <b style={{ color: 'var(--navy)', fontSize: 13.5 }}>{k.nama}</b>
              <p style={{ fontSize: 12, color: 'var(--blue)', fontWeight: 600, marginTop: 4 }}>{k.spes}</p>
              <p style={{ fontSize: 12.5, marginTop: 4 }}>{k.fungsi}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12.5, marginTop: 12 }}>Pola vegetatif: reboisasi intensif <b>625–1.100 btg/ha</b> di kawasan hutan; agroforestri <b>≥400 btg/ha</b> kayu/HHBK + tanaman sela ≥25%.</p>
      </Card>

      <SectionHead pill="Praktik Terbaik" tone="gold" icon="Award" title="Pembelajaran nasional dan global" />

      <section className="grid g3">
        {BEST_PRACTICE_NASIONAL.map((b) => (
          <div key={b.lokasi} className="card bp">
            <span className="loc"><Icon name="MapPin" size={14} /> {b.lokasi}</span>
            <span className="chip g" style={{ alignSelf: 'flex-start' }}>{b.tema}</span>
            <span className="big">{b.angka}</span>
            <p style={{ fontSize: 13 }}>{b.uraian}</p>
            <Src k={b.src} />
          </div>
        ))}
      </section>

      <section className="grid g2">
        <Card title="DAS Cimanuk: RHL 249 ha menurunkan debit puncak 24,3%" sub="Debit puncak (m³/detik) dibanding kapasitas pengaliran sungai" src="KHT">
          <CimanukChart />
          <p style={{ fontSize: 12.5 }}>Implikasi kebijakan: <b>RHL perlu dikunci dalam arahan pola ruang DAS.</b></p>
        </Card>
        <Card title="Praktik global & standar metode" sub="Pembanding komitmen korporasi dan akuntansi manfaat air">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
            {BEST_PRACTICE_GLOBAL.map((g) => (
              <div key={g.entitas} style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: 10 }}>
                <span style={{ width: 36, height: 36, borderRadius: 10, background: '#e3ecf7', display: 'grid', placeItems: 'center', color: 'var(--navy-2)' }}><Icon name="Globe2" size={18} /></span>
                <div>
                  <b style={{ fontSize: 13.5 }}>{g.entitas}</b>
                  <p style={{ fontSize: 13 }}>{g.komitmen}</p>
                  <p style={{ fontSize: 12, color: 'var(--muted)' }}>{g.cara}</p>
                </div>
              </div>
            ))}
          </div>
          <Src k={['CORP', 'WRI']} />
          <p style={{ fontSize: 12, marginTop: 8, color: 'var(--muted)' }}>Catatan untuk policy brief: komitmen korporasi bersifat sukarela dan berbasis entitas; kerangka nasional perlu menautkannya ke DAS/CAT prioritas agar manfaatnya terjadi di DAS yang sama.</p>
        </Card>
      </section>

      <Card title="Skema operasional PJLH untuk Water Positive" sub="Beneficiaries pay principle · landasan UU 37/2014 Pasal 31–33 & PP 37/2012" src={['KHT', 'BAP3']}>
        <div className="flow" style={{ marginTop: 12 }}>
          <div style={{ background: '#e3ecf7' }}>Pengguna hilir<br /><small>PDAM · industri & komersial · PLTA/PLTU · pariwisata</small></div>
          <div className="arrow"><Icon name="ArrowRight" /></div>
          <div style={{ background: '#fff4d6' }}>Water Stewardship Fund<br /><small>dana konservasi DAS, transparan & akuntabel</small></div>
          <div className="arrow"><Icon name="ArrowRight" /></div>
          <div style={{ background: '#eaf6dd' }}>Komunitas hulu<br /><small>KTH, masyarakat adat, kelompok peduli DAS</small></div>
          <div className="arrow"><Icon name="ArrowRight" /></div>
          <div style={{ background: '#e0f2f1' }}>Aksi & MRV<br /><small>agroforestri, pemeliharaan KTA, monitoring partisipatif</small></div>
        </div>
        <div className="grid g3" style={{ marginTop: 14 }}>
          <div className="def"><b>Insentif pajak</b>Pengurangan pajak penghasilan bagi korporasi yang berinvestasi pada konservasi DAS di wilayah kritis.</div>
          <div className="def"><b>Kemudahan perizinan</b>Prioritas perizinan berusaha bagi perusahaan yang berkontribusi nyata pada KTA.</div>
          <div className="def"><b>Pengakuan & sertifikasi</b>Pengakuan publik "Water Positive Partner" sebagai komitmen keberlanjutan.</div>
        </div>
      </Card>
    </>
  );
}
