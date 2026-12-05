import { useEffect, useState } from 'react';
import { RUANG_LINGKUP } from '../data/data.js';

const STATUS = ['Belum mulai', 'Sedang disusun', 'Draf siap dibahas', 'Selesai'];
const KEY = 'kksda-progres-v1';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export default function Progress() {
  const [st, setSt] = useState(load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage unavailable */ }
  }, [st]);
  const score = RUANG_LINGKUP.reduce((a, r) => a + STATUS.indexOf(st[r.no] || STATUS[0]), 0);
  const pct = Math.round((score / (RUANG_LINGKUP.length * (STATUS.length - 1))) * 100);
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
        <h3>Kemajuan keseluruhan</h3>
        <b style={{ fontSize: 26, color: 'var(--green-d)' }}>{pct}%</b>
      </div>
      <div className="bar" style={{ marginTop: 8 }}><span style={{ width: `${pct}%` }} /></div>
      <div style={{ marginTop: 8 }}>
        {RUANG_LINGKUP.map((r) => (
          <div key={r.no} className="prog-row">
            <span className="n">{r.no}</span>
            <div><b>{r.judul}</b><p>{r.uraian}</p></div>
            <select className="sel" value={st[r.no] || STATUS[0]} onChange={(e) => setSt({ ...st, [r.no]: e.target.value })} aria-label={`Status ruang lingkup ${r.no}`}>
              {STATUS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10 }}>Bobot: Belum mulai 0 · Sedang disusun 1 · Draf siap dibahas 2 · Selesai 3</p>
    </div>
  );
}
