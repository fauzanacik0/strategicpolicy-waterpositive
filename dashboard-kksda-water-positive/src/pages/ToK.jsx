import { JEJAK_KEGIATAN, RENCANA_TOK } from '../data/data.js';
import { Card, Draft, Icon, SectionHead } from '../components/ui.jsx';
import Progress from '../components/Progress.jsx';

export default function ToK() {
  return (
    <>
      <SectionHead pill="Ruang Lingkup 5" tone="gold" icon="Presentation" title="Transfer of knowledge kepada Dit. KKSDA dan PPK Program PPN VII">
        Rekam jejak forum yang menjadi bahan kajian, rencana sesi FGD/diskusi, dan status pekerjaan.
      </SectionHead>

      <Card title="Jejak forum & masukan kebijakan 2026">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 12 }}>
          {JEJAK_KEGIATAN.map((j) => (
            <div key={j.tanggal} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 14 }}>
              <span style={{ background: 'var(--navy)', color: '#fff', borderRadius: 10, padding: '8px 10px', fontWeight: 700, fontSize: 13, textAlign: 'center', height: 'fit-content' }}>{j.tanggal}</span>
              <div>
                <b style={{ fontSize: 14 }}>{j.kegiatan}</b>
                <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{j.hasil}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="src">Bahan paparan Direktur KKSDA Bappenas (Juli, September, November 2026)</p>
      </Card>

      <Card title="Rencana sesi transfer of knowledge" draft>
        <div className="grid g4" style={{ marginTop: 12 }}>
          {RENCANA_TOK.map((r, i) => (
            <div key={r.sesi} style={{ border: '1px solid var(--line)', borderRadius: 12, padding: 14, borderTop: '4px solid var(--green)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: 'var(--green-d)' }}><Icon name={['Users', 'Users', 'MessagesSquare', 'PackageCheck'][i]} size={15} />{r.sesi}</span>
              <b style={{ display: 'block', marginTop: 6, fontSize: 13.5 }}>{r.topik}</b>
              <p style={{ fontSize: 12.5, marginTop: 6 }}><span style={{ color: 'var(--muted)' }}>Peserta:</span> {r.peserta}</p>
              <p style={{ fontSize: 12.5 }}><span style={{ color: 'var(--muted)' }}>Luaran:</span> {r.luaran}</p>
            </div>
          ))}
        </div>
      </Card>

      <Progress />
    </>
  );
}
