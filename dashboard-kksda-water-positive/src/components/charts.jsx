import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList,
  LineChart, Line, ReferenceLine, Cell, ComposedChart, Scatter,
} from 'recharts';
import { ChartTip, nf } from './ui.jsx';
import {
  LAHAN_KRITIS, LAJU_KEKRITISAN, DEFORESTASI, IKA, ALOKASI_AIR, WEF_INDEX,
  RURHL_EKOSISTEM, RURHL_FUNGSI, CIMANUK, SUBSIDENCE_POINTS, STATUS_DAS,
} from '../data/data.js';

const C = { navy: '#0a2c5a', blue: '#1565c0', teal: '#00897b', green: '#8cc63f', greenD: '#4c8c2b', gold: '#f2a900', orange: '#ef6c00', red: '#c62828', muted: '#b8c4d4', grid: '#e8edf3' };
const axis = { tickLine: false, axisLine: { stroke: C.grid } };

export function LahanKritisChart() {
  const data = LAHAN_KRITIS.map((d) => ({ ...d, juta: d.luas / 1e6 }));
  return (
    <div className="chart">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 24, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="tahun" {...axis} />
          <YAxis domain={[11.5, 14.5]} tickFormatter={(v) => nf(v, 1)} width={40} {...axis} />
          <Tooltip content={<ChartTip unit="juta ha" digits={2} />} />
          <Line isAnimationActive={false} type="linear" dataKey="juta" name="Lahan kritis" stroke={C.orange} strokeWidth={3} dot={{ r: 5, fill: C.orange }}>
            <LabelList dataKey="juta" position="top" formatter={(v) => nf(v, 2)} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LajuKekritisanChart() {
  const col = (v) => (v < 15 ? C.greenD : v < 30 ? C.green : v < 50 ? C.orange : C.red);
  return (
    <div className="chart">
      <ResponsiveContainer>
        <BarChart data={LAJU_KEKRITISAN} margin={{ top: 24, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="tahun" {...axis} />
          <YAxis unit="%" width={44} {...axis} />
          <Tooltip content={<ChartTip unit="%" />} />
          <Bar isAnimationActive={false} dataKey="persen" name="Laju kekritisan" radius={[6, 6, 0, 0]}>
            {LAJU_KEKRITISAN.map((d) => <Cell key={d.tahun} fill={col(d.persen)} />)}
            <LabelList dataKey="persen" position="top" formatter={(v) => (v >= 50 ? '>50%' : `${nf(v, 1)}%`)} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DeforestasiChart() {
  return (
    <div className="chart">
      <ResponsiveContainer>
        <BarChart data={DEFORESTASI} margin={{ top: 24, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="tahun" {...axis} />
          <YAxis width={40} {...axis} />
          <Tooltip content={<ChartTip unit="ribu ha" />} />
          <Bar isAnimationActive={false} dataKey="netto" name="Deforestasi netto" radius={[6, 6, 0, 0]}>
            {DEFORESTASI.map((d, i) => <Cell key={d.tahun} fill={i === DEFORESTASI.length - 1 ? C.red : C.muted} />)}
            <LabelList dataKey="netto" position="top" formatter={(v) => nf(v, 1)} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IkaChart() {
  return (
    <div className="chart">
      <ResponsiveContainer>
        <ComposedChart data={IKA} margin={{ top: 24, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="tahun" {...axis} />
          <YAxis domain={[50, 57]} width={36} {...axis} />
          <Tooltip content={<ChartTip digits={2} />} />
          <Line isAnimationActive={false} type="linear" dataKey="nilai" name="IKA" stroke={C.blue} strokeWidth={3} dot={{ r: 5, fill: C.blue }}>
            <LabelList dataKey="nilai" position="bottom" offset={10} formatter={(v) => nf(v, 2)} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Line>
          <Scatter isAnimationActive={false} dataKey="target" name="Target" fill={C.red} shape="diamond" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function HBar({ data, cat, val, unit, digits = 0, max, colorFn, height = 240, labelFmt }) {
  return (
    <div className="chart" style={{ height }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 90, left: 8, bottom: 4 }}>
          <XAxis type="number" hide domain={[0, max || Math.max(...data.map((d) => +d[val])) * 1.2]} />
          <YAxis type="category" dataKey={cat} width={150} tickLine={false} axisLine={false} />
          <Tooltip content={<ChartTip unit={unit} digits={digits} />} cursor={{ fill: '#f3f6fa' }} />
          <Bar isAnimationActive={false} dataKey={val} name={unit} radius={[0, 6, 6, 0]} barSize={20}>
            {data.map((d, i) => <Cell key={i} fill={colorFn ? colorFn(d, i) : C.teal} />)}
            <LabelList dataKey={val} position="right" width={120} formatter={labelFmt || ((v) => `${nf(v, digits)} ${unit}`)} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export const AlokasiChart = () => (
  <HBar data={ALOKASI_AIR} cat="sektor" val="persen" unit="%" max={100} labelFmt={(v) => `${v}%`} colorFn={(d, i) => (i === 0 ? C.blue : C.muted)} />
);

export const WefChart = () => (
  <HBar data={WEF_INDEX} cat="pilar" val="skor" unit="skor" digits={1} max={100} height={170}
    labelFmt={(v) => nf(v, 1)} colorFn={(d) => ({ Air: C.blue, Energi: C.gold, Pangan: C.greenD }[d.pilar])} />
);

export const RurhlEkoChart = () => (
  <HBar data={RURHL_EKOSISTEM.map((d) => ({ ...d, juta: d.luas / 1e6 }))} cat="ekosistem" val="juta" unit="juta ha" digits={2} height={200}
    colorFn={(d, i) => [C.greenD, '#795548', C.teal, C.blue][i]} />
);

export const RurhlFungsiChart = () => (
  <HBar data={RURHL_FUNGSI.map((d) => ({ ...d, juta: d.luas / 1e6 }))} cat="fungsi" val="juta" unit="juta ha" digits={2} height={230}
    colorFn={() => C.green} />
);

export const StatusDasChart = () => (
  <HBar data={STATUS_DAS.map((d) => ({ s: d.status.replace(' daya dukungnya', ''), jumlah: d.jumlah }))} cat="s" val="jumlah" unit="DAS" height={130}
    colorFn={(d, i) => (i === 0 ? C.orange : C.teal)} labelFmt={(v) => `${nf(v)} DAS`} />
);

export function SubsidenceChart() {
  const data = SUBSIDENCE_POINTS.map((d) => ({ nama: d.nama, range: [d.min, d.max] }));
  return (
    <div className="chart" style={{ height: 250 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 60, left: 8, bottom: 4 }}>
          <XAxis type="number" domain={[0, 12]} unit=" cm" tickLine={false} axisLine={{ stroke: C.grid }} />
          <YAxis type="category" dataKey="nama" width={100} tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: '#f3f6fa' }} formatter={(v) => `${nf(v[0], 1)}–${nf(v[1], 1)} cm/tahun`} />
          <Bar isAnimationActive={false} dataKey="range" name="Laju" fill={C.blue} radius={6} barSize={16}>
            <LabelList dataKey="range" position="right" formatter={(v) => `${nf(v[0], 1)}–${nf(v[1], 1)}`} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CimanukChart() {
  return (
    <div className="chart" style={{ height: 240 }}>
      <ResponsiveContainer>
        <LineChart data={CIMANUK} margin={{ top: 24, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={C.grid} vertical={false} />
          <XAxis dataKey="skenario" padding={{ left: 60, right: 60 }} {...axis} />
          <YAxis domain={[100, 450]} width={40} {...axis} />
          <Tooltip content={<ChartTip unit="m³/detik" digits={2} />} />
          <ReferenceLine y={172.39} stroke={C.greenD} strokeDasharray="6 4" label={{ value: 'Kapasitas sungai 172,39', position: 'insideBottomRight', fontSize: 11, fill: C.greenD }} />
          <Line isAnimationActive={false} type="linear" dataKey="debit" name="Debit puncak" stroke={C.orange} strokeWidth={3} dot={{ r: 5, fill: C.orange }}>
            <LabelList dataKey="debit" position="top" formatter={(v) => nf(v, 2)} style={{ fontSize: 11, fontWeight: 700, fill: C.navy }} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
