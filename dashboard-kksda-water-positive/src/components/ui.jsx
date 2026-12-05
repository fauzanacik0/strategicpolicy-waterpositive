import {
  TriangleAlert,
  PencilLine,
  Gauge,
  Info,
  Droplets,
  Waves,
  GlassWater,
  Sprout,
  Recycle,
  ShieldCheck,
  ArrowDownToLine,
  Sparkles,
  TrendingUp,
  Users,
  Sun,
  FlaskConical,
  Trees,
  ArrowRight,
  ListChecks,
  ClipboardCheck,
  Search,
  HeartPulse,
  Wheat,
  Scale,
  Building2,
  Landmark,
  CircleAlert,
  Droplet,
  Target,
  GitMerge,
  Award,
  MapPin,
  Globe2,
  Gavel,
  Presentation,
  MessagesSquare,
  PackageCheck,
  LayoutDashboard,
  Map as MapIcon,
  Circle,
} from 'lucide-react';

const Icons = { TriangleAlert, PencilLine, Gauge, Info, Droplets, Waves, GlassWater, Sprout, Recycle, ShieldCheck, ArrowDownToLine, Sparkles, TrendingUp, Users, Sun, FlaskConical, Trees, ArrowRight, ListChecks, ClipboardCheck, Search, HeartPulse, Wheat, Scale, Building2, Landmark, CircleAlert, Droplet, Target, GitMerge, Award, MapPin, Globe2, Gavel, Presentation, MessagesSquare, PackageCheck, LayoutDashboard, Map: MapIcon, Circle };
import { SOURCES } from '../data/data.js';

export const nf = (v, d = 0) =>
  typeof v === 'number'
    ? new Intl.NumberFormat('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d }).format(v)
    : v;

export function Icon({ name, size = 20, ...rest }) {
  const C = Icons[name] || Icons.Circle;
  return <C size={size} strokeWidth={2} {...rest} />;
}

export function SectionHead({ pill, tone = '', icon, title, children }) {
  return (
    <div className="sec-head">
      <span className={`pill-title ${tone}`}>
        {icon && <Icon name={icon} size={15} />} {pill}
      </span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Card({ title, sub, children, className = '', src, draft, style }) {
  return (
    <div className={`card ${className}`} style={style}>
      {(title || draft) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
          <div>
            {title && <h3>{title}</h3>}
            {sub && <p className="sub">{sub}</p>}
          </div>
          {draft && <Draft />}
        </div>
      )}
      {children}
      {src && <Src k={src} />}
    </div>
  );
}

export function Src({ k }) {
  const keys = Array.isArray(k) ? k : [k];
  return <p className="src">{keys.map((x) => SOURCES[x] || x).join(' · ')}</p>;
}

export function Draft({ label = 'Draf konsultan' }) {
  return (
    <span className="draft">
      <Icon name="PencilLine" size={12} /> {label}
    </span>
  );
}

export function Kpi({ k }) {
  const icon = { bad: 'TriangleAlert', warn: 'TrendingUp', ok: 'Gauge' }[k.tone] || 'Info';
  return (
    <div className={`card kpi tone-${k.tone}`}>
      <div className="ico"><Icon name={icon} size={19} /></div>
      <p className="lbl">{k.label}{k.year ? ` · ${k.year}` : ''}</p>
      <p className="val">{nf(k.value, typeof k.value === 'number' && !Number.isInteger(k.value) ? 2 : 0)}<small>{k.unit}</small></p>
      <p className="note">{k.note}</p>
      <Src k={k.src} />
    </div>
  );
}

export function ChartTip({ active, payload, label, unit = '', digits = 1 }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="tt">
      <b>{label}</b>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {nf(p.value, digits)} {unit}
        </div>
      ))}
    </div>
  );
}
