import { useEffect, useState } from 'react';
import { Icon } from './components/ui.jsx';
import { SOURCES } from './data/data.js';
import Ringkasan from './pages/Ringkasan.jsx';
import Permasalahan from './pages/Permasalahan.jsx';
import Strategi from './pages/Strategi.jsx';
import Integrasi from './pages/Integrasi.jsx';
import Rekomendasi from './pages/Rekomendasi.jsx';
import ToK from './pages/ToK.jsx';
import Peta from './pages/Peta.jsx';

const TABS = [
  { id: 'ringkasan', label: 'Ringkasan', icon: 'LayoutDashboard', C: Ringkasan },
  { id: 'masalah', num: 1, label: 'Permasalahan & Kerangka WP', C: Permasalahan },
  { id: 'strategi', num: 2, label: 'Kerangka Strategi', C: Strategi },
  { id: 'integrasi', num: 3, label: 'Integrasi DAS & Best Practice', C: Integrasi },
  { id: 'rekomendasi', num: 4, label: 'Rekomendasi Kebijakan', C: Rekomendasi },
  { id: 'tok', num: 5, label: 'Transfer of Knowledge', C: ToK },
  { id: 'peta', label: 'Peta Spasial', icon: 'Map', C: Peta },
];

const fromHash = () => {
  const h = window.location.hash.replace('#', '');
  return TABS.some((t) => t.id === h) ? h : 'ringkasan';
};

export default function App() {
  const [tab, setTab] = useState(fromHash);
  useEffect(() => {
    const on = () => setTab(fromHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = (id) => {
    window.location.hash = id;
    setTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const Active = TABS.find((t) => t.id === tab).C;

  return (
    <>
      <header className="hdr">
        <div className="hdr-inner">
          <div className="hdr-top">
            <div className="brand">
              <span className="brand-mark"><Icon name="Droplets" size={22} /></span>
              <div>
                <small>KEMENTERIAN PPN/BAPPENAS</small>
                <b>Direktorat Kehutanan dan Konservasi Sumber Daya Air</b>
              </div>
            </div>
            <span className="hdr-badge">Jasa Konsultan Individual · TA 2026</span>
          </div>
          <h1>Strategi Kebijakan Konservasi Sumber Daya Air dalam Mendukung <em>Water Positive</em> dan Swasembada Air</h1>
          <p className="lead">Dashboard analitik untuk perumusan rekomendasi kebijakan: permasalahan, kerangka Water Positive, strategi, integrasi DAS, dan peta spasial.</p>
        </div>
        <div className="ribbon" />
      </header>

      <nav className="tabs-wrap" aria-label="Bagian dashboard">
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={`tab ${tab === t.id ? 'on' : ''}`} onClick={() => go(t.id)}>
              {t.num ? <span className="num">{t.num}</span> : <Icon name={t.icon} size={16} />}
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main>
        <Active go={go} />
      </main>

      <footer>
        <div className="in">
          <b style={{ color: '#fff' }}>Sumber data</b>
          <ol>{Object.values(SOURCES).map((s) => <li key={s}>{s}</li>)}</ol>
          <p>Item berlabel "Draf konsultan" adalah usulan untuk dibahas dan belum menjadi sikap resmi Kementerian PPN/Bappenas. Peta dasar © Esri dan © OpenStreetMap contributors; batas DAS: KLHK; batas provinsi: BAKOSURTANAL 1:250.000.</p>
        </div>
      </footer>
    </>
  );
}
