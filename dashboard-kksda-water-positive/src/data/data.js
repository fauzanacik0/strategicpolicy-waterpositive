// =====================================================================
// DATA DASHBOARD — Strategi Kebijakan Konservasi SDA & Water Positive
// Setiap angka menyertakan kode sumber (lihat SOURCES di bawah).
// Item berlabel draft: true adalah usulan konsultan untuk dibahas.
// =====================================================================

export const SOURCES = {
  BAP1: 'Direktur KKSDA Bappenas — Lokakarya Water Positive di Indonesia: Konseptualisasi & Penguatan PJLH (6 Juli 2026)',
  BAP2: 'Direktur KKSDA Bappenas — Lokakarya Perumusan Kerangka Water Positive Indonesia (1 September 2026)',
  BAP3: 'Direktur KKSDA Bappenas — Strategi Penyelarasan RPJMN 2025–2029 & RKP 2027 Bidang Pengelolaan DAS & RH (Surakarta, 30 November 2026)',
  KHT: 'Kemenhut (Dit. PEPDAS) — Water Positive dari Perspektif DAS (Lokakarya Bappenas, 2026)',
  WEF: 'Bappenas — Peta Jalan Water, Energy, Food Nexus Indonesia (2025)',
  KLHK: 'Kemenhut/KLHK — pemantauan hutan & indeks kualitas lingkungan (dikutip Kompas, Antara, GoodStats 2023–2026)',
  BG: 'Badan Geologi KESDM — pemetaan penurunan muka tanah (dikutip Kompas 2021, 2024)',
  ESDM: 'Kementerian ESDM — konferensi pers cekungan air tanah rawan (Bisnis.com, 13 Nov 2023)',
  MIPK: 'Menko Infrastruktur & Pembangunan Kewilayahan — paparan ketahanan air (IDX Channel/Detik, 2025)',
  WB: 'Bappenas–Bank Dunia — Indonesia Vision 2045: Towards Water Security (2021)',
  WRI: 'WRI dkk. — Volumetric Water Benefit Accounting 2.0 & WQBA (2025)',
  CORP: 'Rilis resmi Microsoft (2020) & Google (2021) tentang komitmen water positive',
  KAK: 'KAK Jasa Konsultan Individual Dit. KKSDA TA 2026',
  DAS: 'KLHK — Batas DAS se-Indonesia, shapefile 16.958 DAS (edisi 2019; distribusi indonesia-geospasial.com)',
  BAP19: 'Bappenas — status krisis air bersih Jawa, Bali & Nusa Tenggara (Katadata, 26 Maret 2019)',
};

// ---------------- RUANG LINGKUP (KAK) ----------------
export const RUANG_LINGKUP = [
  { no: 1, tab: 'masalah', judul: 'Analisis permasalahan & kerangka awal Water Positive', uraian: 'Menyusun analisis permasalahan dan tantangan kebijakan konservasi sumber daya air dan kerangka awal Water Positive.' },
  { no: 2, tab: 'strategi', judul: 'Kerangka strategi untuk Swasembada Air', uraian: 'Menyusun kerangka strategi kebijakan konservasi SDA yang memuat arah kebijakan, sasaran, prioritas, rencana aksi, dan tahapan pelaksanaan untuk mendukung Swasembada Air.' },
  { no: 3, tab: 'integrasi', judul: 'Integrasi Water Positive di DTA/DAS & praktik terbaik', uraian: 'Merumuskan substansi integrasi konsep Water Positive dengan strategi konservasi SDA pada daerah tangkapan air/DAS dan pengelolaan SDA berkelanjutan, serta best practices Water Positive di tingkat global dan nasional.' },
  { no: 4, tab: 'rekomendasi', judul: 'Rekomendasi kebijakan', uraian: 'Merumuskan rekomendasi kebijakan untuk mendukung pelaksanaan strategi kebijakan konservasi SDA dalam mendukung Water Positive.' },
  { no: 5, tab: 'tok', judul: 'Transfer of knowledge', uraian: 'Melaksanakan transfer of knowledge atas seluruh hasil pekerjaan kepada Direktorat Kehutanan dan Konservasi SDA dan PPK Program PPN VII.' },
];

// ---------------- KPI UTAMA ----------------
export const KPI = [
  { label: 'Lahan kritis nasional', value: 12.29, unit: 'juta ha', year: '2024', note: 'Turun dari 14,0 juta ha (2018)', src: 'KHT', tone: 'warn' },
  { label: 'Penduduk terdampak kekeringan & krisis air bersih', value: 11, unit: 'juta jiwa', year: '', note: '1.600 desa mengalami kelangkaan air bersih', src: 'BAP1', tone: 'bad' },
  { label: 'Penyusutan debit sungai utama', value: '>40', unit: '%', year: '', note: 'Kebutuhan air per kapita perkotaan naik hingga 22%', src: 'BAP1', tone: 'bad' },
  { label: 'Kenaikan kebutuhan air nasional', value: 31, unit: '%', year: '2015–2045', note: 'Kebutuhan industri naik ~4 kali', src: 'WB', tone: 'warn' },
  { label: 'Hutan di daerah resapan yang hilang', value: '>320', unit: 'ribu ha', year: '', note: 'Kapasitas alam menyerap & menyimpan air menurun', src: 'BAP1', tone: 'bad' },
  { label: 'WEF Nexus Index Indonesia', value: 65, unit: 'skor', year: '2023', note: 'Peringkat ke-33 dunia; pilar air skor 76 (peringkat 11)', src: 'WEF', tone: 'ok' },
];

export const KONDISI_AIR = [
  { icon: 'TrendingUp', text: 'Kebutuhan air per kapita perkotaan meningkat hingga 22%' },
  { icon: 'Waves', text: 'Debit sungai-sungai utama menyusut lebih dari 40%' },
  { icon: 'Users', text: '11 juta jiwa terdampak langsung kekeringan & krisis air bersih' },
  { icon: 'Sun', text: '1.600 desa mengalami kelangkaan air bersih' },
  { icon: 'FlaskConical', text: '68% sampel air tanah di daerah industri Jabodetabek tidak memenuhi baku mutu kesehatan' },
  { icon: 'Trees', text: 'Hutan di daerah resapan air berkurang lebih dari 320 ribu hektare' },
];
export const DAMPAK = [
  'Kasus diare dan penyakit kulit naik hingga 35% di daerah terdampak kekeringan',
  'Produksi padi di Jawa Timur turun hingga 15% akibat irigasi terbatas',
  'Sengketa penggunaan air antara petani dan perusahaan air minum',
];
export const AKAR_MASALAH = [
  'Pertumbuhan urbanisasi tak terkendali',
  'Ketergantungan pada air permukaan',
  'Minimnya investasi infrastruktur air',
];
export const RANTAI_DEGRADASI = [
  { t: 'Akar masalah', d: 'Rendahnya tutupan vegetasi memicu degradasi struktur tanah' },
  { t: 'Katalis', d: 'Tingginya laju erosi menurunkan kapasitas serapan air' },
  { t: 'Krisis hidrologis', d: 'Limpasan permukaan naik, cadangan air kemarau menipis, sedimentasi' },
  { t: 'Dampak puncak', d: 'Banjir, longsor, kekeringan: indikator matinya fungsi DAS' },
];

// ---------------- SERI WAKTU ----------------
export const LAHAN_KRITIS = [
  { tahun: '2018', luas: 14006450 },
  { tahun: '2020', luas: 13705711 },
  { tahun: '2022', luas: 12744925 },
  { tahun: '2024', luas: 12294321 },
]; // KHT

export const LAJU_KEKRITISAN = [
  { tahun: '2010', persen: 12.1 },
  { tahun: '2015', persen: 22.1 },
  { tahun: '2020', persen: 35.4 },
  { tahun: '2024', persen: 50, label: '>50' },
]; // KHT (PEPDAS diolah dari KLHK, BIG, BPS)

export const DEFORESTASI = [
  { tahun: '2021', netto: 113.5 },
  { tahun: '2022', netto: 104.0 },
  { tahun: '2023', netto: 121.1 },
  { tahun: '2024', netto: 175.4 },
]; // KLHK — ribu ha

export const IKA = [
  { tahun: '2021', nilai: 52.82, target: 55.2 },
  { tahun: '2022', nilai: 53.88, target: 55.03 },
  { tahun: '2023', nilai: 54.59, target: null },
  { tahun: '2024', nilai: 54.78, target: 55.5 },
]; // KLHK

export const ALOKASI_AIR = [
  { sektor: 'Irigasi', persen: 74 },
  { sektor: 'Rumah tangga', persen: 9 },
  { sektor: 'Lainnya', persen: 8 },
  { sektor: 'Industri', persen: 6 },
  { sektor: 'Komersial', persen: 3 },
]; // MIPK

export const STATUS_DAS = [
  { status: 'DAS dipulihkan daya dukungnya', jumlah: 4489, luas: 95098704 },
  { status: 'DAS dipertahankan daya dukungnya', jumlah: 37721, luas: 94932826 },
]; // KHT (KLHK 2018)

export const WEF_INDEX = [
  { pilar: 'Air', skor: 76, peringkat: 11 },
  { pilar: 'Energi', skor: 61.1, peringkat: 40 },
  { pilar: 'Pangan', skor: 57.7, peringkat: 86 },
]; // WEF

export const SWASEMBADA_AIR = [
  { indikator: 'Kapasitas tampungan air per kapita', b: '65,65 m³/kap', t: '70 m³/kap', icon: 'Droplets' },
  { indikator: 'Akses air minum jaringan perpipaan', b: '28,2%', t: '40,2%', icon: 'Waves' },
  { indikator: 'Rumah tangga terlayani air minum aman', b: '33,0%', t: '42,56%', icon: 'GlassWater' },
  { indikator: 'Penurunan luas lahan kritis', b: '250.000 ha', t: '1.250.000 ha', icon: 'Sprout', fokus: true },
  { indikator: 'Rumah tangga dengan sanitasi aman', b: '12,5%', t: '30%', icon: 'Recycle' },
  { indikator: 'Perilaku BABS di tempat terbuka', b: '2,5%', t: '0%', icon: 'ShieldCheck' },
]; // BAP1 (baseline 2025 → target 2029)

export const RURHL_EKOSISTEM = [
  { ekosistem: 'Daratan', luas: 10706264 },
  { ekosistem: 'Gambut', luas: 933211 },
  { ekosistem: 'Mangrove', luas: 597550 },
  { ekosistem: 'Sempadan pantai', luas: 116216 },
]; // KHT — sasaran RHL (ha)

export const RURHL_FUNGSI = [
  { fungsi: 'Kawasan budidaya (KB)', luas: 4661705 },
  { fungsi: 'Hutan produksi (HP)', luas: 3280625 },
  { fungsi: 'Hutan lindung (HL)', luas: 2078161 },
  { fungsi: 'Hutan konservasi (HK)', luas: 1181718 },
  { fungsi: 'Kawasan lindung (KL)', luas: 1153031 },
]; // KHT

export const RENJA_PDASRH_2027 = [
  { kegiatan: 'RHL secara vegetatif', target: '13.260 ha' },
  { kegiatan: 'RHL sipil teknis', target: '1.820 unit' },
  { kegiatan: 'RHL daerah imbuhan mata air', target: '1.000 ha' },
  { kegiatan: 'Rehabilitasi hutan mangrove', target: '500 ha' },
  { kegiatan: 'RHL vegetatif PRRP Sumatera', target: '1.380 ha' },
  { kegiatan: 'RHL sipil teknis PRRP Sumatera', target: '680 unit' },
  { kegiatan: 'Penyediaan benih', target: '33,08 juta unit' },
  { kegiatan: 'Penyediaan data & informasi kinerja DAS', target: '34 sistem informasi' },
  { kegiatan: 'Pemutakhiran NA Penanganan DAS Solo', target: '1 RPerpres' },
]; // BAP3 — total pagu Ditjen PDASRH 2027 Rp1,339 T

export const TANTANGAN_KEBIJAKAN = [
  { t: 'Metrik belum baku', d: 'Belum ada metrik nasional yang mengukur kontribusi Water Positive; tantangannya menerjemahkan aksi menjadi dampak terukur dan terbukti.', src: 'BAP2' },
  { t: 'Perencanaan belum terpadu', d: 'RPDAS dan Neraca Air Nasional belum terintegrasi penuh ke dalam RPJPN/RPJMN; data SIPDAS, SDA PU, dan BMKG belum interoperabel.', src: 'KHT' },
  { t: 'Keterbatasan data spasial', d: 'RURHL-DAS disusun pada skala 1:50.000, tetapi data pendukung (fungsi kawasan, tutupan lahan, tanah) tersedia pada skala 1:250.000; faktor sosial belum dipertimbangkan.', src: 'KHT' },
  { t: 'Pembiayaan konservasi belum berkelanjutan', d: 'PJLH belum terlembaga luas; di DAS Cidanau sempat terjadi tumpang tindih PJLH dengan kewajiban BJPSDA (akhir 2024) sebelum kesepakatan tripartit 22 Mei 2026.', src: 'BAP3' },
  { t: 'Paradigma efisiensi tapak', d: 'Praktik dominan masih efisiensi di tingkat tapak; belum bergeser ke kontribusi neto positif pada skala bentang DAS.', src: 'KHT' },
  { t: 'Tekanan multi-sektor', d: 'Kebutuhan air naik untuk swasembada pangan, hilirisasi industri, dan transisi energi, sementara kapasitas alam menurun.', src: 'BAP1' },
];

// ---------------- KERANGKA AWAL WATER POSITIVE ----------------
export const DEFINISI_WP = [
  { sumber: 'CEO Water Mandate (2021)', teks: 'Kondisi ketika suatu entitas mengembalikan lebih banyak air ke lingkungan dibandingkan yang dikonsumsi, baik kuantitas maupun kualitas, melalui efisiensi penggunaan, konservasi, dan proyek replenishment di daerah tangkapan air yang terdampak.' },
  { sumber: 'Water Stewardship Indonesia (2026)', teks: 'Suatu organisasi atau lanskap mengembalikan lebih banyak manfaat ke sistem airnya daripada yang diambil, dan melakukannya di DAS yang sama tempat ia beroperasi.' },
  { sumber: 'Kemenhut — redefinisi berbasis DAS', teks: 'Menghasilkan kontribusi neto positif terhadap ketersediaan, kualitas, dan kontinuitas aliran air di dalam sistem hidrologi DAS secara berkelanjutan.' },
];
export const DEFINISI_OPERASIONAL = {
  draft: true,
  teks: 'Water Positive Indonesia: kondisi ketika manfaat hidrologis terukur (perlindungan, imbuhan, kualitas, dan aliran) yang dihasilkan para pihak pada DAS/CAT tempat air diambil melebihi dampak pengambilan dan konsumsinya, dibuktikan dengan baseline, indikator, dan mekanisme MRV yang disepakati.',
};
export const PARADIGMA = [
  { t: 'Water Efficiency', s: 'Skala tapak', d: 'Fokus pada efisiensi penggunaan air di tingkat tapak.' },
  { t: 'Water Neutrality', s: 'Skala entitas', d: 'Menyeimbangkan penggunaan air dengan pengembalian ke sumber setara volume dan kualitas.' },
  { t: 'Landscape Net Water Positive', s: 'Skala bentang DAS', d: 'Kontribusi neto positif bagi ketersediaan, kualitas, dan kontinuitas air di bentang DAS.' },
];
export const MANFAAT_WP = [
  { k: 'Protection', id: 'Perlindungan', d: 'Melindungi sumber & ekosistem air', icon: 'ShieldCheck' },
  { k: 'Recharge', id: 'Imbuhan', d: 'Meningkatkan infiltrasi & imbuhan air tanah', icon: 'ArrowDownToLine' },
  { k: 'Quality', id: 'Kualitas', d: 'Mengurangi pencemaran & sedimentasi', icon: 'Sparkles' },
  { k: 'Flow', id: 'Aliran', d: 'Menjaga stabilitas aliran & baseflow', icon: 'Waves' },
];
export const PRINSIP_WP = [
  { t: 'Berbasis DAS/catchment', d: 'Manfaat dikaitkan dengan sistem hidrologis tempat air digunakan atau sumber air terdampak.' },
  { t: 'Berorientasi pada outcome', d: 'Keberhasilan diukur dari perubahan kondisi sumber daya air, bukan hanya input atau aktivitas.' },
  { t: 'Terukur & dapat diverifikasi', d: 'Klaim didukung data, indikator, dan mekanisme Monitoring, Reporting & Verification (MRV).' },
  { t: 'Multi-stakeholder', d: 'Kolaborasi pemerintah, dunia usaha, masyarakat, dan pemangku kepentingan terkait.' },
];
export const PILAR_UN = [
  'Reduksi & efisiensi konsumsi air', 'Mengimbangi jejak air residual', 'Investasi riset & teknologi',
  'Kolaborasi multi-stakeholder', 'Budaya konservasi air', 'Teknologi purifikasi berlapis',
]; // UN Water Conference 2023, via BAP1
export const PERTANYAAN_KUNCI = [
  { k: 'Intervention', q: 'Intervensi apa yang dapat dikategorikan kontribusi Water Positive?' },
  { k: 'Baseline', q: 'Kondisi awal apa yang menjadi acuan pembanding?' },
  { k: 'Impact', q: 'Perubahan apa pada kuantitas, kualitas, dan fungsi ekosistem air?' },
  { k: 'Indicators', q: 'Indikator apa yang tepat untuk mengukur perubahan?' },
  { k: 'Evidence', q: 'Data dan metode apa untuk membuktikan dampak secara kredibel?' },
  { k: 'Collaboration', q: 'Siapa yang perlu terlibat dan pada skala apa?' },
];
export const RELEVANSI_INDONESIA = [
  'RPJPN 2025–2045: game changer ketahanan energi, air, dan kemandirian pangan dengan pendekatan terpadu FEW Nexus.',
  'RPJMN 2025–2029: PN 2 → Program Prioritas 12 Swasembada Air → Kegiatan Prioritas 04 Konservasi Sumber Daya Air.',
  'Swasembada air tidak tercapai hanya dengan menggunakan air lebih sedikit tanpa memulihkan ekosistem.',
  'PJLH (landasan UU 37/2014 Pasal 31–33 dan PP 37/2012) menjadi instrumen insentif bagi pihak yang menjaga fungsi ekosistem penyedia jasa air.',
];

// ---------------- KERANGKA STRATEGI (DRAF) ----------------
export const ARAH_KEBIJAKAN = {
  draft: true,
  tujuan: 'Memantapkan fondasi keberlanjutan dan produktivitas sumber daya air terintegrasi hulu–hilir melalui pemulihan fungsi hidrologis DAS yang terukur dan dibiayai secara berkelanjutan, untuk mendukung Swasembada Air dan Indonesia Water Positive 2045.',
};

export const STRATEGI = [
  {
    kode: 'S1', judul: 'Pemulihan fungsi hidrologis DAS & daerah imbuhan', warna: '#2E7D32',
    arah: 'Mempercepat pemulihan 250 DAS prioritas melalui kombinasi RHL vegetatif, agroforestri, dan bangunan KTA sipil teknis, dengan prioritas daerah imbuhan mata air kritis.',
    sasaran: ['Penurunan luas lahan kritis 1,25 juta ha (2029)', 'KAT ≤ 0,20 dan KRA membaik di DAS prioritas', 'Debit mata air prioritas meningkat'],
    prioritas: 'DAS dipulihkan prioritas tinggi; RURHL "sangat prioritas"; DAS Solo, Serayu, Cimanuk',
    aksi: ['RHL vegetatif 625–1.100 btg/ha (reboisasi) & ≥400 btg/ha (agroforestri)', 'Bangunan KTA: DPi, DPn, gully plug, SRA, IPAH', 'Penyelamatan mata air kritis'],
    pj: 'Kemenhut (PDASRH), Pemda, KemenPU',
  },
  {
    kode: 'S2', judul: 'Konservasi air tanah & pengendalian penurunan muka tanah', warna: '#0277BD',
    arah: 'Mengendalikan pengambilan air tanah di CAT rawan dan menyubstitusi dengan air perpipaan, terpadu dengan Pengembangan Terpadu Pesisir Utara Jawa.',
    sasaran: ['Laju penurunan muka tanah melambat di kota pesisir prioritas', 'Cakupan air minum perpipaan 40,2% (2029)'],
    prioritas: 'CAT Jakarta, Semarang, Pekalongan–Pemalang, Karanganyar–Boyolali, Metro–Kotabumi, Palangkaraya–Banjarmasin',
    aksi: ['Perizinan & zona konservasi air tanah', 'Sumur resapan & imbuhan buatan', 'SPAM terintegrasi hulu–hilir'],
    pj: 'KESDM (Badan Geologi), KemenPU, Pemda',
  },
  {
    kode: 'S3', judul: 'Neraca air & efisiensi lintas sektor (WEF Nexus)', warna: '#00838F',
    arah: 'Menyusun neraca air per DAS/WS sebagai dasar alokasi dan efisiensi pemanfaatan air irigasi, industri, energi, dan domestik.',
    sasaran: ['Neraca air DAS/WS prioritas tersedia & dimutakhirkan', 'Indeks Penggunaan Air (IPA) < 0,75 di DAS prioritas'],
    prioritas: 'Wilayah dengan rasio ketersediaan rendah: Jawa, Bali, NTB, Sulsel',
    aksi: ['Modernisasi irigasi (74% pemanfaatan air)', 'Standar efisiensi air industri & pusat data', 'DSS Nexus untuk analisis neraca air tahunan'],
    pj: 'KemenPU, Kementan, Kemenperin, KESDM, BPS',
  },
  {
    kode: 'S4', judul: 'Standar metrik & MRV Water Positive', warna: '#6A1B9A',
    arah: 'Menetapkan metrik nasional (KRA, KAT, muatan sedimen, IPA, volumetric benefit) dan sistem MRV yang interoperabel.',
    sasaran: ['Pedoman nasional definisi, metrik & MRV Water Positive', 'Integrasi SIPDAS–SISDA PU–BMKG'],
    prioritas: 'Pilot pada DAS dengan PJLH berjalan dan perusahaan berkomitmen WP',
    aksi: ['Adopsi & adaptasi VWBA 2.0/WQBA', 'Registri proyek & klaim Water Positive', 'Dashboard kesehatan air DAS'],
    pj: 'Bappenas, Kemenhut, KemenPU, KLH, BMKG, BIG',
  },
  {
    kode: 'S5', judul: 'Pembiayaan & kelembagaan: PJLH & Forum DAS', warna: '#EF6C00',
    arah: 'Melembagakan PJLH berbasis prinsip beneficiaries pay, harmonis dengan BJPSDA, dengan Forum DAS sebagai wadah kolaborasi quadruple helix.',
    sasaran: ['Skema PJLH direplikasi di DAS kritis', 'Insentif (pajak, perizinan, sertifikasi) bagi kontributor'],
    prioritas: 'DAS dengan penerima manfaat besar: PLTA, PDAM, perkebunan, industri',
    aksi: ['Water Stewardship Fund/dana konservasi DAS', 'Harmonisasi PJLH–BJPSDA (belajar dari Cidanau)', 'Penguatan Forum DAS & prakondisi sosial'],
    pj: 'Bappenas, Kemenhut, KLH, Kemenkeu, Pemda, BPDLH',
  },
];

export const TAHAPAN = [
  { periode: '2025–2026', judul: 'Fondasi & persiapan', fokus: 'Konsep, definisi operasional, prinsip Water Positive; lokakarya multipihak; policy brief.', aktif: true },
  { periode: '2027–2029', judul: 'Kelembagaan & penataan sistem', fokus: 'Pedoman metrik & MRV, pilot PJLH di DAS prioritas, integrasi ke RKP & Renstra K/L.' },
  { periode: '2030–2034', judul: 'Integrasi & penguatan', fokus: 'Water Positive masuk RPJMN V; replikasi pilot; pelaporan sektor intensif air.' },
  { periode: '2035–2039', judul: 'Konsolidasi nasional & penerapan daerah', fokus: 'Penerapan di RPJMD/RTRW; neraca air DAS sebagai dasar perizinan.' },
  { periode: '2040–2045', judul: 'Penyempurnaan & Indonesia Water Positive', fokus: 'DAS prioritas mencapai neto positif; mendukung Indonesia Emas 2045.' },
]; // dirangkai dengan pentahapan Peta Jalan WEF Nexus (WEF)

// ---------------- INTEGRASI DAS ----------------
export const MATRIKS_INTEGRASI = [
  { intervensi: 'Rehabilitasi hutan & lahan (vegetatif)', P: 2, R: 2, Q: 1, F: 2, indikator: 'KAT, KRA, tutupan vegetasi' },
  { intervensi: 'Agroforestri', P: 1, R: 2, Q: 1, F: 1, indikator: 'Tutupan, erosi, pendapatan' },
  { intervensi: 'Perlindungan mata air', P: 2, R: 2, Q: 1, F: 2, indikator: 'Debit mata air' },
  { intervensi: 'Dam pengendali / penahan', P: 1, R: 1, Q: 2, F: 2, indikator: 'Muatan sedimen, muka air tanah lokal' },
  { intervensi: 'Gully plug / rorak', P: 1, R: 1, Q: 2, F: 1, indikator: 'Erosi, sedimen' },
  { intervensi: 'Sumur resapan (SRA)', P: 0, R: 2, Q: 0, F: 1, indikator: 'Volume imbuhan (m³/th)' },
  { intervensi: 'Pemanen air hujan (IPAH)', P: 0, R: 1, Q: 0, F: 1, indikator: 'Volume tertampung' },
  { intervensi: 'Penguat tebing ekohidraulika', P: 1, R: 0, Q: 2, F: 1, indikator: 'Erosi tebing, sedimen' },
  { intervensi: 'Efisiensi irigasi & industri', P: 0, R: 0, Q: 1, F: 2, indikator: 'Volume dihemat, IPA' },
]; // 2 = kontribusi utama, 1 = pendukung (sintesis konsultan dari KHT)

export const PARAMETER_DAS = [
  { k: 'KRA', nama: 'Koefisien Rezim Aliran', rumus: 'Qmaks / Qmin', target: '≤ 20 (basah) · ≤ 5 (kering)', makna: 'Stabilitas pasokan air antarmusim' },
  { k: 'KAT', nama: 'Koefisien Aliran Tahunan', rumus: 'Direct runoff / curah hujan', target: '≤ 0,20', makna: 'Hanya ≤20% hujan menjadi limpasan langsung' },
  { k: 'MS', nama: 'Muatan Sedimen', rumus: 'PE × SDR', target: '≤ 5 ton/ha/th', makna: 'Besaran tanah terangkut aliran' },
  { k: 'IPA', nama: 'Indeks Penggunaan Air', rumus: 'Kebutuhan / debit andalan', target: 'Kritis > 0,75–1,00', makna: 'Tekanan pemanfaatan air' },
]; // KHT (Permenhut P.60/2014 & P.61/2014)

export const KTA = [
  { nama: 'Dam Pengendali (DPi)', spes: 'DTA 50–250 ha · tinggi ≤ 8 m', fungsi: 'Menaikkan muka air tanah lokal & menampung air permukaan' },
  { nama: 'Dam Penahan (DPn)', spes: 'DTA 10–30 ha · tinggi ≤ 4 m', fungsi: 'Mengendalikan sedimen & limpasan alur hulu' },
  { nama: 'Gully Plug', spes: 'DTA 1–5 ha · kemiringan alur ≤ 10%', fungsi: 'Stabilisasi parit erosi aktif' },
  { nama: 'Rorak / Silt Pit', spes: 'Panjang 1–5 m · dalam 30–60 cm', fungsi: 'Meresapkan limpasan ke perakaran' },
  { nama: 'Sumur Resapan Air', spes: 'Permeabilitas ≥ 2,0 cm/jam', fungsi: 'Injeksi air hujan ke akuifer dangkal' },
  { nama: 'Instalasi Pemanen Air Hujan', spes: 'First-flush 10–15 menit', fungsi: 'Solusi defisit air di karst, pulau kecil, gambut' },
]; // KHT (Permen LHK 23/2021)

export const BEST_PRACTICE_NASIONAL = [
  { lokasi: 'DAS Cidanau, Banten', tema: 'PJLH hulu–hilir', angka: '±20 tahun', uraian: 'PT KTI bersama Forum Komunikasi DAS Cidanau (FKDC) menjalankan PJLH; kesepakatan tripartit FKDC–PT KTI–PJT II (22 Mei 2026) membuat BJPSDA dan PJLH berjalan berdampingan.', src: 'BAP3' },
  { lokasi: 'Mata Air Senjoyo, Salatiga', tema: 'Sumur resapan', angka: '1.528.000 m³/th', uraian: '1.885 unit sumur resapan (±8 m³/unit, 191 hari hujan) memperkuat imbuhan air tanah dan debit mata air (≈93 L/detik).', src: 'KHT' },
  { lokasi: 'DAS Cimanuk, Garut', tema: 'RHL dalam pola ruang', angka: '−24,3% debit puncak', uraian: 'RHL 249 ha menurunkan debit puncak dari 401,44 menjadi 303,79 m³/detik (runoff tereduksi 97,65 m³/detik).', src: 'KHT' },
];
export const BEST_PRACTICE_GLOBAL = [
  { entitas: 'Microsoft', komitmen: 'Water positive operasi langsung pada 2030', cara: 'Menurunkan intensitas penggunaan air & mengisi ulang air di DAS tertekan', src: 'CORP' },
  { entitas: 'Google', komitmen: 'Replenish 120% air yang dikonsumsi pada 2030', cara: 'Rata-rata di kantor & pusat data; investasi kesehatan DAS', src: 'CORP' },
  { entitas: 'WRI · VWBA 2.0 & WQBA', komitmen: 'Metode akuntansi manfaat volumetrik & kualitas air', cara: 'Enam langkah: identifikasi, evaluasi, kuantifikasi, rencana, implementasi, komunikasi klaim', src: 'WRI' },
];
export const CIMANUK = [
  { skenario: 'Existing', debit: 401.44, kapasitas: 172.39 },
  { skenario: 'Rekomendasi pola ruang', debit: 303.79, kapasitas: 172.39 },
]; // KHT

// ---------------- REKOMENDASI (DRAF) ----------------
export const REKOMENDASI = [
  { no: 1, judul: 'Tetapkan definisi operasional & kerangka nasional Water Positive', isi: 'Berbasis DAS/CAT, berorientasi outcome, mencakup empat manfaat (perlindungan, imbuhan, kualitas, aliran).', instrumen: 'Pedoman/Permen PPN atau Keputusan bersama K/L', pj: 'Bappenas (koordinator), Kemenhut, KemenPU, KLH', horizon: '2027' },
  { no: 2, judul: 'Bakukan metrik & MRV nasional', isi: 'Jadikan KAT, KRA, muatan sedimen, IPA, dan volume manfaat sebagai tolok ukur; adaptasi VWBA 2.0/WQBA.', instrumen: 'Juknis metrik & registri klaim', pj: 'Kemenhut, KemenPU, BRIN, BIG', horizon: '2027–2028' },
  { no: 3, judul: 'Integrasikan Water Positive dalam RKP, Renstra K/L, dan RPDAS', isi: 'Arus-utamakan dalam KP 04 Konservasi SDA, Renja PDASRH, RPDAS, serta Neraca Air Nasional.', instrumen: 'RKP 2028–2029; backbone RPJMN 2030–2034', pj: 'Bappenas, Kemenhut, KemenPU', horizon: '2027–2029' },
  { no: 4, judul: 'Prioritaskan 250 DAS dipulihkan & daerah imbuhan mata air', isi: 'Arahkan RHL vegetatif dan KTA sipil teknis ke DAS prioritas tinggi; kunci RHL dalam arahan pola ruang DAS.', instrumen: 'RURHL-DAS, RTRW/RDTR', pj: 'Kemenhut, ATR/BPN, Pemda', horizon: '2027–2034' },
  { no: 5, judul: 'Lembagakan PJLH & harmonisasi dengan BJPSDA', isi: 'Kembangkan dana konservasi DAS yang transparan; tiru kesepakatan tripartit Cidanau untuk mencegah tumpang tindih.', instrumen: 'Regulasi turunan PJLH; skema BPDLH', pj: 'KLH, Kemenkeu, KemenPU, Kemenhut', horizon: '2027–2030' },
  { no: 6, judul: 'Berikan insentif bagi kontributor Water Positive', isi: 'Insentif pajak, kemudahan perizinan, dan sertifikasi "Water Positive Partner" bagi korporasi yang berinvestasi di DAS kritis.', instrumen: 'Kebijakan fiskal & perizinan berusaha', pj: 'Kemenkeu, BKPM, KLH', horizon: '2028–2030' },
  { no: 7, judul: 'Kendalikan air tanah di CAT rawan', isi: 'Perketat perizinan, wajibkan imbuhan, dan percepat substitusi air perpipaan di Pantura Jawa.', instrumen: 'Zona konservasi air tanah; KP 09 Pesisir Utara Jawa', pj: 'KESDM, KemenPU, Pemda', horizon: '2027–2034' },
  { no: 8, judul: 'Bangun satu data & dashboard kesehatan air DAS', isi: 'Interoperabilitas SIPDASRH, sistem informasi SDA PU, dan BMKG; publikasi indikator per DAS.', instrumen: 'Satu Data Indonesia; SIPDASRH', pj: 'Kemenhut, KemenPU, BMKG, BIG', horizon: '2027–2029' },
];

// ---------------- TRANSFER OF KNOWLEDGE ----------------
export const JEJAK_KEGIATAN = [
  { tanggal: '6 Jul 2026', kegiatan: 'Lokakarya Water Positive di Indonesia: Konseptualisasi & Penguatan PJLH', hasil: 'Arah bersama: Water Positive melampaui efisiensi menuju perbaikan terukur sistem air; PJLH sebagai instrumen.' },
  { tanggal: '1 Sep 2026', kegiatan: 'Lokakarya Perumusan Kerangka Water Positive Indonesia', hasil: 'Masukan perspektif DAS (Kemenhut), neraca air (KemenPU), implementasi (WRI), dan industri.' },
  { tanggal: '30 Nov 2026', kegiatan: 'Rakor Strategi Penyelarasan RPJMN 2025–2029 & RKP 2027 Bidang DAS & RH (Surakarta)', hasil: 'Water Positive menjadi isu strategis #1 bidang pengelolaan DAS dan rehabilitasi hutan.' },
];
export const RENCANA_TOK = [
  { sesi: 'FGD 1', topik: 'Analisis permasalahan & kerangka awal Water Positive', peserta: 'Dit. KKSDA', luaran: 'Notulen & masukan draf policy brief' },
  { sesi: 'FGD 2', topik: 'Kerangka strategi, matriks rencana aksi & tahapan', peserta: 'Dit. KKSDA, PPK PPN VII, K/L teknis', luaran: 'Kesepakatan matriks strategi' },
  { sesi: 'Diskusi 3', topik: 'Rekomendasi kebijakan & policy brief final', peserta: 'Dit. KKSDA, PPK PPN VII', luaran: 'Policy brief final & berita acara ToK' },
  { sesi: 'Serah terima', topik: 'Dataset, dashboard, dan bahan paparan', peserta: 'Dit. KKSDA', luaran: 'Paket data & dashboard' },
];

// ---------------- PETA ----------------
export const SUBSIDENCE_POINTS = [
  { nama: 'Pekalongan', lat: -6.889, lng: 109.675, min: 2.1, max: 11, src: 'BG' },
  { nama: 'DKI Jakarta', lat: -6.175, lng: 106.827, min: 0.1, max: 8, src: 'BG' },
  { nama: 'Semarang', lat: -6.966, lng: 110.42, min: 0.9, max: 6, src: 'BG' },
  { nama: 'Surabaya', lat: -7.257, lng: 112.752, min: 0.3, max: 4.3, src: 'BG' },
  { nama: 'Bandung', lat: -6.917, lng: 107.619, min: 0.1, max: 4.3, src: 'BG' },
  { nama: 'Cirebon', lat: -6.732, lng: 108.552, min: 0.1, max: 4.3, src: 'BG' },
];
export const CAT_RAWAN = [
  { nama: 'CAT Jakarta', lat: -6.3, lng: 106.75 },
  { nama: 'CAT Pekalongan–Pemalang', lat: -6.95, lng: 109.5 },
  { nama: 'CAT Semarang', lat: -7.05, lng: 110.38 },
  { nama: 'CAT Karanganyar–Boyolali', lat: -7.52, lng: 110.75 },
  { nama: 'CAT Metro–Kotabumi', lat: -5.0, lng: 105.1 },
  { nama: 'CAT Palangkaraya–Banjarmasin', lat: -2.8, lng: 114.3 },
]; // ESDM
export const LOKASI_PRAKTIK = [
  { nama: 'DAS Cidanau', lat: -6.21, lng: 105.97, jenis: 'PJLH', ket: 'PJLH PT KTI–FKDC ±20 tahun; tripartit dengan PJT II (22 Mei 2026)', src: 'BAP3' },
  { nama: 'Mata Air Senjoyo, Salatiga', lat: -7.317, lng: 110.54, jenis: 'Konservasi air tanah', ket: '1.885 sumur resapan; imbuhan ±1,53 juta m³/tahun', src: 'KHT' },
  { nama: 'DAS Cimanuk, Garut', lat: -7.21, lng: 107.9, jenis: 'RHL & pola ruang', ket: 'RHL 249 ha; debit puncak −24,3%', src: 'KHT' },
  { nama: 'DAS Bengawan Solo', lat: -7.57, lng: 110.82, jenis: 'Kebijakan DAS', ket: 'RPerpres Percepatan Penanganan DAS Solo (NA dimutakhirkan 2027)', src: 'BAP3' },
  { nama: 'DAS Serayu & Waduk Mrica', lat: -7.395, lng: 109.61, jenis: 'Usulan PSN', ket: 'Usulan PSN DAS Serayu dan Waduk Mrica dalam RKP 2027', src: 'BAP3' },
];
export const PETA_RUJUKAN = [
  { file: '/maps/lahan-kritis-2024.jpg', judul: 'Peta Lahan Kritis Nasional 2024', ket: 'Luas lahan kritis 12.294.321 ha (2024).', src: 'KHT' },
  { file: '/maps/rurhl-das.jpg', judul: 'Peta Rencana Umum RHL DAS (RURHL-DAS)', ket: 'SK Menteri LHK 10054/2022; sasaran RHL ±12,35 juta ha menurut kelas prioritas.', src: 'KHT' },
  { file: '/maps/sebaran-250-das-dipulihkan.jpg', judul: 'Sebaran 250 DAS Dipulihkan & Laju Kekritisan Lahan', ket: 'Prioritas tinggi, menengah, rendah.', src: 'KHT' },
];
