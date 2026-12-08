# Dashboard Strategi Kebijakan Konservasi SDA & Water Positive

Dashboard Direktorat Kehutanan dan Konservasi Sumber Daya Air (KKSDA), Kementerian PPN/Bappenas.
Isinya disusun mengikuti 5 butir ruang lingkup KAK jasa konsultan individual TA 2026.

| Tab | Isi |
|---|---|
| Ringkasan | KPI utama, 5 ruang lingkup, indikator Swasembada Air RPJMN 2025–2029, WEF Nexus Index, progres pekerjaan |
| 1 · Permasalahan & Kerangka WP | Kondisi/dampak/permasalahan air, rantai degradasi DAS, grafik tren, tantangan kebijakan, definisi, pendekatan, prinsip, dan manfaat Water Positive |
| 2 · Kerangka Strategi | Tujuan, 5 strategi (arah, sasaran, prioritas, rencana aksi, penanggung jawab), matriks rencana aksi, tahapan 2025–2045 |
| 3 · Integrasi DAS & Best Practice | Matriks intervensi DAS × manfaat WP, parameter kesehatan DAS, sasaran RURHL, teknik KTA, praktik nasional (Cidanau, Senjoyo, Cimanuk) dan global, skema PJLH |
| 4 · Rekomendasi Kebijakan | 8 rekomendasi beserta instrumen, penanggung jawab, dan horizon waktu |
| 5 · Transfer of Knowledge | Jejak forum 2026, rencana FGD/diskusi, pelacak progres |
| Peta Spasial | Peta interaktif Leaflet (5 lapisan) dan galeri peta rujukan Kemenhut |

## Menjalankan secara lokal

Perlu Node.js 18 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # hasil build di folder dist/
npm run preview    # mencoba hasil build
```

## Deploy ke Vercel

**Cara A: lewat GitHub (disarankan)**
1. Buat repositori baru di GitHub, lalu unggah seluruh isi folder ini (tanpa `node_modules` dan `dist`).
2. Di vercel.com, pilih **Add New → Project → Import** repositori tersebut.
3. Framework akan terdeteksi sebagai **Vite**: build command `npm run build`, output `dist`. Klik **Deploy**.

**Cara B: lewat Vercel CLI**
```bash
npm i -g vercel
vercel          # deploy pratinjau
vercel --prod   # deploy produksi
```

Pengaturan build sudah ada di `vercel.json`.

## Struktur

```
public/
  geo/provinsi.geojson      batas provinsi (BAKOSURTANAL 1:250.000) + atribut tematik
  geo/das_*.geojson, bpdas.geojson   batas DAS KLHK (disederhanakan dari shapefile 16.958 DAS)
  maps/*.jpg                peta rujukan dari bahan Kemenhut (PEPDAS)
src/
  data/data.js              SELURUH angka, teks, dan sumber; edit di sini untuk memperbarui dashboard
  components/               ui, grafik (Recharts), peta (react-leaflet), progres
  pages/                    satu berkas per tab
  styles.css                gaya visual (palet navy–hijau–cyan khas Bappenas)
```

## Memperbarui data

- Semua angka ada di `src/data/data.js`, masing-masing dengan kode sumber (`SOURCES`).
- Item dengan `draft: true` atau berlabel **"Draf konsultan"** adalah usulan untuk dibahas, bukan sikap resmi.
- Atribut tematik peta provinsi (`tekanan`, `defisit_pulau`, `rhl_karbon`) ada di `public/geo/provinsi.geojson`. Klasifikasi tekanan neraca air bersifat indikatif. Ganti dengan neraca air resmi per WS/DAS dari KemenPU begitu datanya tersedia.
- Logo instansi tidak disertakan. Jika diperlukan, taruh berkas logo resmi di `public/` lalu ganti elemen `.brand-mark` di `src/App.jsx`.
- Status progres disimpan di `localStorage` peramban masing-masing pengguna, jadi tidak tersinkron antarpengguna.

## Memperbarui lapisan DAS dari shapefile

Lapisan DAS dibuat dengan [mapshaper](https://github.com/mbloch/mapshaper). Jika ada shapefile DAS yang lebih baru:

```bash
npm i -g mapshaper
mapshaper Batas_DAS_KLHK.shp -proj wgs84 -each 'nama = nama_das || "(tanpa nama)", ha = Math.round(luas_ha), bpdas = wil_kerja.replace("BPDAS ",""), prio = prioritas_ == 1' -filter-fields kd_das,nama,ha,bpdas,prio -o das_clean.json format=geojson
mapshaper das_clean.json -filter 'ha >= 10000' -simplify 4% keep-shapes -o public/geo/das_utama.geojson precision=0.001
mapshaper das_clean.json -filter 'prio' -simplify 8% keep-shapes -o public/geo/das_prioritas.geojson precision=0.001
mapshaper das_clean.json -dissolve bpdas calc='n_das=count(), ha=sum(ha)' -simplify 3% keep-shapes -o public/geo/bpdas.geojson precision=0.001
mapshaper das_clean.json -filter 'ha < 10000' -dissolve bpdas calc='n_das=count(), ha=sum(ha)' -simplify 3% keep-shapes -o public/geo/das_kecil.geojson precision=0.001
```

Peta dasar memakai Esri dan OpenStreetMap yang tidak memerlukan API key. CARTO tidak dipakai lagi karena kini mewajibkan API key.

## Catatan data yang perlu diverifikasi

- IKA 2024: 54,78 (rekap capaian KLHK). Menteri LH pernah menyebut 51,78.
- "Laju kekritisan lahan" (12,1% → >50%) diambil dari paparan PEPDAS. Definisi penyebutnya perlu dikonfirmasi.
- Klasifikasi status DAS (4.489 dipulihkan / 37.721 dipertahankan) diambil dari tabel KLHK 2018 pada paparan Kemenhut.
- Lapisan "Tekanan neraca air" disusun dari uraian wilayah dalam paparan Menko IPK (2025), bukan neraca air resmi per provinsi.
