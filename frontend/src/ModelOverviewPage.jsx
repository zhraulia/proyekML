import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Target,
  Layers,
  Database,
  ShieldCheck,
  Cpu,
  Filter,
  TrendingUp,
  BarChart3,
  Activity,
  Play,
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutList,
  Presentation,
  Info,
  Compass,
  Printer,
  LineChart,
  Scale,
  Globe
} from 'lucide-react';

const SECTIONS = [
  { id: 'masalah', num: '01', short: 'Latar Masalah', chapter: 'Pendahuluan', title: 'Rumusan Permasalahan', subtitle: 'Urgensi kuantifikasi proyeksi dan ketidakpastian harga komoditas pangan', Icon: AlertTriangle },
  { id: 'tujuan', num: '02', short: 'Tujuan', chapter: 'Objektif Riset', title: 'Tujuan Penelitian', subtitle: 'Sasaran metodologis, validasi empiris, dan implementasi sistem', Icon: Target },
  { id: 'solusi', num: '03', short: 'Arsitektur', chapter: 'Desain Sistem', title: 'Arsitektur Solusi yang Dikembangkan', subtitle: 'Dekupling proses pelatihan model dan penyajian layanan (Offline Training, Online Serving)', Icon: Layers },
  { id: 'metode', num: '04', short: 'Metodologi', chapter: 'Kerangka Pemodelan', title: 'Metodologi Machine Learning', subtitle: 'Karakteristik stokastik data, prapemrosesan kausal, formulasi SARIMAX, dan prosedur seleksi', Icon: Cpu },
  { id: 'evaluasi', num: '05', short: 'Evaluasi', chapter: 'Pengujian Empiris', title: 'Evaluasi & Kalibrasi Empiris', subtitle: 'Benchmark naive baseline, uji arah musiman, diagnostik residual, dan kalibrasi interval 2026', Icon: BarChart3 },
  { id: 'demo', num: '06', short: 'Implementasi', chapter: 'Operasional Sistem', title: 'Implementasi & Skenario Sistem', subtitle: 'Integrasi artefak model ke REST API beserta verifikasi skenario operasional', Icon: Play },
  { id: 'manfaat', num: '07', short: 'Implikasi', chapter: 'Diskusi & Batasan', title: 'Implikasi Praktis & Keterbatasan Ilmiah', subtitle: 'Manfaat bagi pemangku kepentingan serta batasan metodologis penelitian', Icon: Users },
  { id: 'kesimpulan', num: '08', short: 'Kesimpulan', chapter: 'Penutup', title: 'Kesimpulan & Arah Pengembangan', subtitle: 'Sintesis temuan utama dan agenda riset selanjutnya', Icon: CheckCircle2 },
];

const PROBLEM_ITEMS = [
  {
    code: 'M1 · Volatilitas Ekstrem',
    title: 'Fluktuasi Tinggi & Asimetris',
    text: (
      <>
        Komoditas hortikultura mengalami lonjakan tajam; pada periode observasi, Cabai Merah mencapai <strong>Rp116.250/kg</strong> dan Cabai Rawit menyentuh <strong>Rp107.500/kg</strong>.
      </>
    ),
  },
  {
    code: 'M2 · Risiko Keputusan',
    title: 'Ketidakpastian Perencanaan',
    text: 'Pelaku pasar, konsumen, dan pemangku kebijakan membutuhkan rujukan kuantitatif yang terukur untuk merencanakan pengadaan stok dan intervensi stabilisasi harga.',
  },
  {
    code: 'M3 · Kesenjangan Data',
    title: 'Sifat Historis Deskriptif',
    text: 'Tabel harga harian PIHPS bersifat retrospektif dan belum menyajikan estimasi prospektif beserta ukuran risiko penyimpangannya.',
  },
];

const GOAL_ITEMS = [
  {
    step: 'Tujuan 01',
    title: 'Pemodelan Deret Waktu Multikomoditas',
    Icon: LineChart,
    desc: (
      <>
        Mengonstruksi model peramalan harian untuk <strong>5 komoditas strategis</strong> Kota Padang: Daging Ayam, Bawang Merah, Bawang Putih, Cabai Merah, dan Cabai Rawit.
      </>
    ),
  },
  {
    step: 'Tujuan 02',
    title: 'Evaluasi Objektif Berbasis Baseline',
    Icon: Scale,
    desc: (
      <>
        Mengukur kinerja generalisasi model secara kausal terhadap pembanding sederhana (<em>naive persistence baseline</em>) tanpa klaim keunggulan yang tidak terdukung bukti statistik.
      </>
    ),
  },
  {
    step: 'Tujuan 03',
    title: 'Operasionalisasi pada Sistem Web',
    Icon: Globe,
    desc: (
      <>
        Mengintegrasikan hasil model terkunci dan interval ketidakpastian empiris ke dalam <strong>arsitektur aplikasi web</strong> yang transparan dan mudah diakses.
      </>
    ),
  },
];

const ARCHITECTURE_ROWS = [
  {
    komponen: 'Pipeline Pemodelan',
    stack: ['Python', 'pandas', 'statsmodels', '22 sel'],
    peran: 'Prapemrosesan kausal, uji stasioneritas, grid search 1.200 model, kalibrasi interval empiris, dan ekspor artefak terkunci.',
  },
  {
    komponen: 'Backend Layanan API',
    stack: ['Python 3.13', 'Flask', '24 uji pytest'],
    peran: (
      <>
        Penegakan validasi integritas saat startup, penyediaan endpoint REST, dan pemusatan logika bisnis (<em>single source of truth</em>).
      </>
    ),
  },
  {
    komponen: 'Antarmuka Pengguna',
    stack: ['React 19', 'Vite'],
    peran: (
      <>
        Lapisan presentasi (<em>presentation layer</em>) untuk kueri tanggal, komparasi 2026, serta visualisasi rentang ketidakpastian.
      </>
    ),
  },
];

const EMPIRICAL_TRAITS = [
  {
    stat: '80,2%',
    statNote: 'hari tanpa perubahan (Bawang Putih)',
    title: '1. Persistensi Harga (Price Stickiness)',
    desc: (
      <>
        Proporsi perubahan harian bernilai nol sangat dominan: Bawang Putih <strong>80,2%</strong>, Bawang Merah <strong>52,0%</strong>, dan Daging Ayam <strong>50,1%</strong>.
      </>
    ),
  },
  {
    stat: '1,5–2,5×',
    statNote: 'magnitudo |Δlog| hari Senin',
    title: '2. Heteroskedastisitas Mingguan (Monday Effect)',
    desc: 'Magnitudo perubahan absolut pada hari Senin tercatat 1,5–2,5 kali lebih besar dibandingkan hari kerja lainnya.',
  },
  {
    stat: 'CV 38,7%',
    statNote: 'tertinggi (Cabai Merah) vs 9,9% (Ayam)',
    title: '3. Disparitas Dispersi Antar-Komoditas',
    desc: (
      <>
        Berdasarkan koefisien variasi, Cabai Merah berdispersi tertinggi (<strong>CV 38,7%</strong>) sedangkan Daging Ayam paling stabil (<strong>CV 9,9%</strong>).
      </>
    ),
  },
];

const DATA_PARTITIONS = [
  {
    name: 'Training Set',
    short: 'Training',
    flexWeight: 825,
    range: '3 Jan 2022 – 28 Feb 2025',
    size: '825 hari kerja (79,1%)',
    role: 'Eksplorasi data, uji stasioneritas, seleksi grid, dan estimasi awal',
    tone: 'train',
  },
  {
    name: 'Testing Set',
    short: 'Testing 2025',
    flexWeight: 218,
    range: '3 Mar – 31 Des 2025',
    size: '218 hari kerja (20,9%)',
    role: (
      <>
        Evaluasi formal sekali buka (<em>hold-out test</em>) tanpa penyetelan ulang
      </>
    ),
    tone: 'test',
  },
  {
    name: 'Out-of-Sample 2026',
    short: 'Validasi 2026',
    flexWeight: 231,
    range: '1 Jan – 19 Nov 2026',
    size: '231 hari kerja',
    role: 'Uji ketahanan prospektif dan kalibrasi empiris interval ketidakpastian',
    tone: 'val2026',
  },
];

const FINAL_MODELS = [
  {
    key: 'ayam',
    name: 'Daging Ayam',
    spec: 'ARIMA(1,1,1) tanpa eksogen',
    transform: 'Level ÷ 1.000',
    behavior: 'Random Walk (d = 1)',
    behaviorTone: 'neutral',
    dynamics: 'Konvergen mendatar di sekitar level terakhir (~Rp44,6 ribu)',
  },
  {
    key: 'bawang-merah',
    name: 'Bawang Merah',
    spec: 'ARIMA(1,1,0) tanpa eksogen',
    transform: 'Level ÷ 1.000',
    behavior: 'Random Walk (d = 1)',
    behaviorTone: 'neutral',
    dynamics: 'Konvergen cepat mendekati level terakhir (~Rp35,1 ribu)',
  },
  {
    key: 'bawang-putih',
    name: 'Bawang Putih',
    spec: 'ARIMA(0,1,0) + dummy Ramadan/Lebaran',
    transform: 'Log',
    behavior: 'Ekuivalen Naive',
    behaviorTone: 'neutral',
    dynamics: 'Koefisien eksogen mendekati nol → ekuivalen dengan proses random walk',
  },
  {
    key: 'cabai-merah',
    name: 'Cabai Merah',
    spec: 'AR(1), d=0 tanpa eksogen',
    transform: 'Log',
    behavior: 'Mean Reversion (d = 0)',
    behaviorTone: 'accent',
    dynamics: 'Proses stasioner dengan reversi menuju rata-rata historis (~Rp46,4 ribu)',
  },
  {
    key: 'cabai-rawit',
    name: 'Cabai Rawit',
    spec: 'AR(1), d=0 tanpa eksogen',
    transform: 'Log',
    behavior: 'Mean Reversion (d = 0)',
    behaviorTone: 'accent',
    dynamics: 'Proses stasioner dengan reversi menuju rata-rata historis (~Rp41,2 ribu)',
  },
];

const RMAE_RESULTS = [
  { key: 'ayam', name: 'Daging Ayam', train: '0,970', test2025: '1,052 ± 0,065', val2026: '0,938 ± 0,073', inference: 'Tidak signifikan vs naive' },
  { key: 'bawang-merah', name: 'Bawang Merah', train: '0,998', test2025: '1,000 ± 0,008', val2026: '1,000 ± 0,019', inference: 'Setara naive' },
  { key: 'bawang-putih', name: 'Bawang Putih', train: '1,000', test2025: '1,000', val2026: '1,000', inference: 'Setara naive' },
  { key: 'cabai-merah', name: 'Cabai Merah', train: '0,965', test2025: '0,938 ± 0,124', val2026: '0,992 ± 0,098', inference: 'Tidak signifikan vs naive' },
  { key: 'cabai-rawit', name: 'Cabai Rawit', train: '0,951', test2025: '1,024 ± 0,063', val2026: '0,975 ± 0,106', inference: 'Tidak signifikan vs naive' },
];

const CALIBRATION_ROWS = [
  { key: 'cabai-rawit', name: 'Cabai Rawit', apeShort: '14,8% / 40,1%', apeMed: '25,1% / 56,2%', covShort: 73.2, covMed: 83.5, covText: '73,2% / 83,5%', status: 'Mendekati target 80%', statusTone: 'ok' },
  { key: 'cabai-merah', name: 'Cabai Merah', apeShort: '18,2% / 41,5%', apeMed: '25,8% / 51,0%', covShort: 90.8, covMed: 90.3, covText: '90,8% / 90,3%', status: 'Cenderung konservatif', statusTone: 'info' },
  { key: 'bawang-merah', name: 'Bawang Merah', apeShort: '10,3% / 27,1%', apeMed: '18,3% / 50,0%', covShort: 91.4, covMed: 96.8, covText: '91,4% / 96,8%', status: 'Over-coverage', statusTone: 'info' },
  { key: 'bawang-putih', name: 'Bawang Putih', apeShort: '2,2% / 8,2%', apeMed: '7,1% / 19,4%', covShort: 72.3, covMed: 62.5, covText: '72,3% / 62,5%', status: 'Sempit di horizon jauh', statusTone: 'warn' },
  { key: 'ayam', name: 'Daging Ayam', apeShort: '3,8% / 12,0%', apeMed: '7,7% / 19,3%', covShort: 71.9, covMed: 49.1, covText: '71,9% / 49,1%', status: 'Under-coverage', statusTone: 'warn' },
];

const DEMO_SCENARIOS = [
  {
    no: 1,
    tanggal: '2025-12-31',
    tag: 'Historis',
    label: 'Periode Historis (31 Des 2025)',
    tampilan: 'Menampilkan observasi harga aktual pada 5 komoditas tanpa proyeksi masa depan.',
  },
  {
    no: 2,
    tanggal: '2026-04-02',
    tag: 'Validasi',
    label: 'Evaluasi Out-of-Sample 2026 (2 Apr 2026)',
    tampilan: 'Komparasi langsung antara harga aktual, prediksi titik model, interval empiris 50%/80%, dan deviasi galat.',
  },
  {
    no: 3,
    tanggal: '2027-02-11',
    tag: 'Horizon h1–66',
    label: 'Proyeksi Terkalibrasi h1–66 (11 Feb 2027)',
    tampilan: 'Prediksi titik, baseline naive, interval ketidakpastian 50% & 80%, galat tipikal (median & P90), serta catatan peringatan.',
  },
  {
    no: 4,
    tanggal: '2027-05-24',
    tag: 'Horizon h67+',
    label: 'Proyeksi Indikatif h67+ (24 Mei 2027)',
    tampilan: 'Proyeksi arah menuju rata-rata historis (status indikatif), pembanding naive, dan rentang persentil historis P10–P90.',
  },
  {
    no: 5,
    tanggal: '2026-11-21',
    tag: 'Aturan Hari Kerja',
    label: 'Penanganan Akhir Pekan (Sabtu, 21 Nov 2026)',
    tampilan: 'Penyelarasan otomatis ke hari kerja terakhir sebelumnya (Jumat, 20 Nov 2026) sesuai aturan bisnis backend.',
  },
];

function CommodityTag({ colorKey, name }) {
  return (
    <span className="commodity-inline-tag">
      <span className={`commodity-dot dot-${colorKey}`} aria-hidden="true" />
      <strong>{name}</strong>
    </span>
  );
}

function CoverageBar({ value, label }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="cov-bar-row" title={`${label}: ${value.toFixed(1).replace('.', ',')}% (target nominal 80%)`}>
      <span className="cov-bar-label">{label}</span>
      <div className="cov-bar-track">
        <div className="cov-bar-fill" style={{ width: `${clamped}%` }} />
        <span className="cov-bar-target" style={{ left: '80%' }} aria-hidden="true" />
      </div>
    </div>
  );
}

function SectionHeader({ section }) {
  const Icon = section.Icon;
  return (
    <div className="sec-header">
      <span className="sec-num">{section.num}</span>
      <div className="sec-title-wrap">
        <span className="sec-chapter">Bab {section.num} · {section.chapter}</span>
        <h3 className="sec-title">{section.title}</h3>
        <p className="sec-subtitle">{section.subtitle}</p>
      </div>
      <div className="sec-icon-badge" aria-hidden="true">
        <Icon size={20} className="sec-icon" />
      </div>
    </div>
  );
}

export default function ModelOverviewPage({ onTryDemo, onBackToHome }) {
  const [viewMode, setViewMode] = useState('scroll'); // 'scroll' | 'focus'
  const [focusIdx, setFocusIdx] = useState(0);

  // Dukungan navigasi keyboard panah kiri/kanan saat Mode Presentasi aktif
  useEffect(() => {
    if (viewMode !== 'focus') return undefined;
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowRight') {
        setFocusIdx((i) => Math.min(SECTIONS.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setFocusIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  const cardClass = (idx) =>
    `paparan-section-card ${viewMode === 'focus' && focusIdx !== idx ? 'is-hidden-focus' : ''}`;

  const handleNavClick = (idx, id) => {
    if (viewMode === 'focus') {
      setFocusIdx(idx);
    } else {
      const el = document.getElementById(`sec-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const progressPct = ((focusIdx + 1) / SECTIONS.length) * 100;

  return (
    <div className="paparan-page">
      {/* TOOLBAR NAVIGASI & KONTROL PRESENTASI */}
      <section className="paparan-toolbar-card">
        <div className="paparan-toolbar-top">
          <div className="paparan-title-col">
            <span className="paparan-kicker">Naskah Paparan Formal · Analisis Deret Waktu PIHPS</span>
            <h2 className="paparan-heading">
              Peramalan Harga Pangan Harian Kota Padang dengan Pendekatan SARIMAX
            </h2>
          </div>

          <div className="paparan-mode-actions">
            <div className="mode-toggle-group" role="group" aria-label="Mode Tampilan Halaman">
              <button
                type="button"
                className={`mode-toggle-btn ${viewMode === 'scroll' ? 'active' : ''}`}
                onClick={() => setViewMode('scroll')}
              >
                <LayoutList size={15} /> Tampilan Penuh
              </button>
              <button
                type="button"
                className={`mode-toggle-btn ${viewMode === 'focus' ? 'active' : ''}`}
                onClick={() => setViewMode('focus')}
              >
                <Presentation size={15} /> Mode Slide
              </button>
            </div>
            <button
              type="button"
              className="btn-print-paparan"
              onClick={() => window.print()}
              title="Cetak atau simpan sebagai dokumen PDF"
            >
              <Printer size={15} /> Cetak / PDF
            </button>
            <button type="button" className="btn-back-pantauan" onClick={onBackToHome}>
              Buka Papan Pantauan <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <nav className="paparan-pills-nav" aria-label="Daftar Isi Paparan">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              className={`paparan-pill ${viewMode === 'focus' && focusIdx === idx ? 'active' : ''}`}
              onClick={() => handleNavClick(idx, sec.id)}
            >
              <span className="pill-num">{sec.num}</span>
              <span>{sec.short}</span>
            </button>
          ))}
        </nav>

        {viewMode === 'focus' && (
          <div className="focus-stepper-wrap">
            <div className="focus-stepper-bar">
              <button
                type="button"
                className="stepper-btn"
                disabled={focusIdx === 0}
                onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} /> Sebelumnya
              </button>
              <span className="stepper-indicator">
                Slide {focusIdx + 1} / {SECTIONS.length} — <strong>{SECTIONS[focusIdx].title}</strong>
                <span className="stepper-hint"> (Gunakan tombol panah ← / →)</span>
              </span>
              <button
                type="button"
                className="stepper-btn"
                disabled={focusIdx === SECTIONS.length - 1}
                onClick={() => setFocusIdx((i) => Math.min(SECTIONS.length - 1, i + 1))}
              >
                Berikutnya <ChevronRight size={16} />
              </button>
            </div>
            <div className="focus-progress-track" aria-hidden="true">
              <div className="focus-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        )}
      </section>

      {/* BAGIAN 01: RUMUSAN PERMASALAHAN */}
      <section id="sec-masalah" className={cardClass(0)}>
        <SectionHeader section={SECTIONS[0]} />

        <div className="two-col-layout">
          <div className="problem-cards-stack">
            {PROBLEM_ITEMS.map((item) => (
              <div key={item.code} className="problem-item-card">
                <span className="problem-code-tag">{item.code}</span>
                <h4 className="problem-item-title">{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="highlight-question-box">
            <div className="hq-header">
              <span className="hq-eyebrow">Fokus Eksplorasi Kuantitatif</span>
              <div className="hq-label">Dua Pertanyaan Penelitian Utama</div>
            </div>
            <div className="hq-item">
              <span className="hq-badge">RQ1</span>
              <span>Bagaimana estimasi prediksi titik (<em>point forecast</em>) lintasan harga komoditas di masa mendatang?</span>
            </div>
            <div className="hq-item">
              <span className="hq-badge">RQ2</span>
              <span>Seberapa besar tingkat ketidakpastian (<em>prediction interval</em>) dan batas risiko galat pada estimasi tersebut?</span>
            </div>
            <p className="hq-footer-note">
              Menjawab keduanya secara bersamaan mencegah pengguna bertumpu pada satu angka ramalan deterministik semata.
            </p>
          </div>
        </div>
      </section>

      {/* BAGIAN 02: TUJUAN PENELITIAN */}
      <section id="sec-tujuan" className={cardClass(1)}>
        <SectionHeader section={SECTIONS[1]} />

        <div className="goal-cards-grid">
          {GOAL_ITEMS.map(({ step, title, Icon, desc }) => (
            <div key={step} className="goal-item-card">
              <div className="goal-card-top">
                <span className="goal-step">{step}</span>
                <Icon size={18} className="goal-card-icon" aria-hidden="true" />
              </div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BAGIAN 03: ARSITEKTUR SOLUSI */}
      <section id="sec-solusi" className={cardClass(2)}>
        <SectionHeader section={SECTIONS[2]} />

        <div className="flow-pipeline">
          {[
            '01. Akuisisi Data PIHPS',
            '02. Prapemrosesan Kausal',
            '03. Seleksi & Optimasi',
            '04. Validasi Out-of-Sample',
            '05. Penyajian API & Web',
          ].map((label, i, arr) => (
            <React.Fragment key={label}>
              <div className={`flow-step ${i === arr.length - 1 ? 'flow-step-accent' : ''}`}>
                {label}
              </div>
              {i < arr.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="paparan-table-wrap">
          <table className="paparan-table">
            <thead>
              <tr>
                <th>Komponen</th>
                <th>Stack Teknologi</th>
                <th>Tanggung Jawab Konseptual</th>
              </tr>
            </thead>
            <tbody>
              {ARCHITECTURE_ROWS.map((row) => (
                <tr key={row.komponen}>
                  <td><strong>{row.komponen}</strong></td>
                  <td>
                    <div className="stack-chip-list">
                      {row.stack.map((tech) => (
                        <span key={tech} className="stack-chip">{tech}</span>
                      ))}
                    </div>
                  </td>
                  <td>{row.peran}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="paparan-callout">
          <Info size={17} className="callout-icon" aria-hidden="true" />
          <span>
            Desain sistem memisahkan komputasi pelatihan model (<em>offline training</em>) dari layanan aplikasi (<em>online serving</em>) untuk menjamin konsistensi reproduksibilitas dan latensi respons yang rendah.
          </span>
        </div>
      </section>

      {/* BAGIAN 04: METODOLOGI MACHINE LEARNING */}
      <section id="sec-metode" className={cardClass(3)}>
        <SectionHeader section={SECTIONS[3]} />

        {/* 4.1 Karakteristik Empiris Dataset */}
        <div className="subblock">
          <h4 className="subblock-title"><Database size={16} /> 4.1 Karakteristik Empiris Dataset PIHPS</h4>
          <div className="kpi-strip">
            <div className="kpi-box">
              <span className="kpi-label">Sumber Data</span>
              <span className="kpi-val">PIHPS Kota Padang</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">Frekuensi &amp; Unit</span>
              <span className="kpi-val">Hari Kerja (Sen–Jum), Rp/kg</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">Rentang Temporal</span>
              <span className="kpi-val">3 Jan 2022 – 19 Nov 2026</span>
            </div>
            <div className="kpi-box kpi-box-accent">
              <span className="kpi-label">Total Observasi</span>
              <span className="kpi-val">1.274 Hari Kerja</span>
            </div>
          </div>

          <div className="three-col-notes">
            {EMPIRICAL_TRAITS.map((trait) => (
              <div key={trait.title} className="mini-note-card trait-card">
                <div className="trait-stat-row">
                  <span className="trait-stat-val">{trait.stat}</span>
                  <span className="trait-stat-note">{trait.statNote}</span>
                </div>
                <strong>{trait.title}</strong>
                <p>{trait.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4.2 Prapemrosesan Data */}
        <div className="subblock">
          <h4 className="subblock-title"><ShieldCheck size={16} /> 4.2 Prapemrosesan Data &amp; Pencegahan Data Leakage</h4>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Tahap</th>
                  <th>Keputusan Metodologis</th>
                  <th>Landasan Teoretis &amp; Statistik</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Reduksi Kolom Redundan</strong></td>
                  <td>Imputasi deterministik 2 tanggal kosong dari sub-kolom identik, lalu eliminasi sub-kolom</td>
                  <td>Menghapus kolinearitas sempurna (identik 100% pada 1.002 observasi) tanpa menghilangkan informasi valid.</td>
                </tr>
                <tr>
                  <td><strong>Imputasi Nilai Hilang (39–41 hari)</strong></td>
                  <td><em>Forward fill</em> kausal + penambahan variabel indikator <code>diisi_ffill</code></td>
                  <td>Menjaga sifat kausalitas temporal; metode interpolasi ditolak karena menimbulkan <em>look-ahead bias</em>.</td>
                </tr>
                <tr>
                  <td><strong>Rekayasa Fitur Kalender (Exogenous)</strong></td>
                  <td>Variabel <em>dummy</em> biner untuk Ramadan, Lebaran (H-7..H-1), dan Iduladha</td>
                  <td>Menangkap pergeseran siklikal kalender Hijriah (~11 hari/tahun) dengan partisi jendela yang saling lepas (<em>mutually exclusive</em>).</td>
                </tr>
                <tr>
                  <td><strong>Transformasi &amp; Penskalaan</strong></td>
                  <td>Logaritma natural (Bawang Putih, Cabai) &amp; skala linear ÷ 1.000 (Ayam, Bawang Merah)</td>
                  <td>Stabilisasi varians (uji korelasi Spearman), menjamin domain prediksi positif, dan memperbaiki kondisi numerik optimasi MLE.</td>
                </tr>
                <tr>
                  <td><strong>Partisi Data Temporal</strong></td>
                  <td>Pemisahan kronologis berurutan (<em>time-based split</em>)</td>
                  <td>Mempertahankan struktur autokorelasi dan mencegah kebocoran informasi masa depan ke fase pelatihan.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Visual Temporal Split Bar */}
          <div className="split-visual-wrap">
            <div className="split-visual-header">
              <span>Proporsi Partisi Kronologis (1.274 Hari Kerja)</span>
              <span>Jan 2022 ──────────▶ Nov 2026</span>
            </div>
            <div className="split-visual-bar" role="img" aria-label="Proporsi data Training 825 hari, Testing 218 hari, Validasi 2026 231 hari">
              {DATA_PARTITIONS.map((p) => (
                <div
                  key={p.name}
                  className={`split-segment split-${p.tone}`}
                  style={{ flex: p.flexWeight }}
                >
                  <span className="split-seg-title">{p.short}</span>
                  <span className="split-seg-count">{p.flexWeight} hari</span>
                </div>
              ))}
            </div>
          </div>

          <div className="paparan-table-wrap compact-top">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Partisi</th>
                  <th>Rentang Waktu</th>
                  <th>Ukuran Sampel</th>
                  <th>Peran dalam Eksperimen</th>
                </tr>
              </thead>
              <tbody>
                {DATA_PARTITIONS.map((p) => (
                  <tr key={p.name}>
                    <td>
                      <span className={`partition-dot dot-${p.tone}`} aria-hidden="true" />
                      <strong>{p.name}</strong>
                    </td>
                    <td className="num-col">{p.range}</td>
                    <td className="num-col">{p.size}</td>
                    <td>{p.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4.3 Formulasi SARIMAX & 4.4 Corong Seleksi */}
        <div className="subblock two-col-layout">
          <div>
            <h4 className="subblock-title">4.3 Formulasi Model: SARIMAX</h4>
            <div className="equation-banner" aria-label="Notasi Model SARIMAX">
              <code>SARIMAX(<em>p</em>, <em>d</em>, <em>q</em>) × (<em>P</em>, 0, <em>Q</em>)<sub>5</sub> + X<sub>t</sub></code>
            </div>
            <p className="subblock-desc">
              Kerangka parametrik linear dipilih karena sesuai untuk ukuran sampel menengah (~1.000 observasi), memiliki interpretabilitas parameter yang jelas, dan terkontrol terhadap risiko <em>overfitting</em>.
            </p>
            <div className="paparan-table-wrap">
              <table className="paparan-table">
                <thead>
                  <tr>
                    <th>Komponen</th>
                    <th>Peran Matematis &amp; Konseptual</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>AR (p)</strong></td><td>Ketergantungan linear terhadap nilai aktual pada <em>p</em> lag historis sebelumnya.</td></tr>
                  <tr><td><strong>I (d)</strong></td><td>Orde diferensiasi (Δ<sup><em>d</em></sup><em>y</em><sub><em>t</em></sub>) untuk mencapai kondisi stasioneritas lemah berdasarkan uji ADF &amp; KPSS.</td></tr>
                  <tr><td><strong>MA (q)</strong></td><td>Ketergantungan terhadap guncangan/galat stokastik (<em>innovations</em>) pada <em>q</em> periode lampau.</td></tr>
                  <tr><td><strong>S (s=5)</strong></td><td>Struktur musiman periodik mingguan (siklus 5 hari kerja) melalui parameter (<em>P</em>, 0, <em>Q</em>)<sub>5</sub>.</td></tr>
                  <tr><td><strong>X (Eksogen)</strong></td><td>Kovariat eksternal berupa matriks indikator kalender hari besar keagamaan.</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="subblock-title"><Filter size={16} /> 4.4 Prosedur Seleksi &amp; Walk-Forward</h4>
            <p className="subblock-desc">
              Pemilihan model menggunakan penyaringan dua tahap secara kausal untuk mencegah penyetelan berlebih (<em>over-tuning</em>).
            </p>
            <div className="funnel-steps">
              <div className="funnel-step funnel-step-1">
                <span className="funnel-badge">1. Ruang Pencarian · 1.200 Model</span>
                <p>Kombinasi orde (<em>p</em>, <em>q</em>, <em>P</em>, <em>Q</em>) dengan batas kompleksitas <em>p</em> + <em>q</em> + <em>P</em> + <em>Q</em> ≤ 4, kandidat <em>d</em> ∈ {'{0, 1}'}, dan tiga skenario eksogen (M1, M2, M3).</p>
              </div>
              <div className="funnel-connector" aria-hidden="true">▼</div>
              <div className="funnel-step funnel-step-2">
                <span className="funnel-badge">2. Penyaringan Tahap 1 · 164 Kandidat</span>
                <p>Audit kelayakan numerik: konvergensi MLE, modulus akar karakteristik ≥ 1,01, uji bersarang (<em>nested likelihood</em>), lalu penyaringan via penalti informasi <strong>AIC/BIC</strong>.</p>
              </div>
              <div className="funnel-connector" aria-hidden="true">▼</div>
              <div className="funnel-step funnel-step-3">
                <span className="funnel-badge">3. Penyaringan Tahap 2 · 5 Model Final</span>
                <p><strong>Validasi walk-forward 41 fold</strong> (jendela awal 400 hari, pergeseran 10 hari, horizon 22 hari) dengan <strong>One Standard Error Rule (1-SE)</strong> untuk prinsip parsimoni.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4.5 Model Final */}
        <div className="subblock">
          <h4 className="subblock-title">4.5 Spesifikasi Terkunci &amp; Dinamika Asimtotik Prediksi</h4>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th>Spesifikasi Final</th>
                  <th>Transformasi</th>
                  <th>Perilaku Proses</th>
                  <th>Dinamika Konvergensi Prediksi</th>
                </tr>
              </thead>
              <tbody>
                {FINAL_MODELS.map((m) => (
                  <tr key={m.key}>
                    <td><CommodityTag colorKey={m.key} name={m.name} /></td>
                    <td><code>{m.spec}</code></td>
                    <td>{m.transform}</td>
                    <td>
                      <span className={`status-pill status-pill-${m.behaviorTone}`}>{m.behavior}</span>
                    </td>
                    <td>{m.dynamics}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="subblock-footnote">
            <strong>Interpretasi teoretis:</strong> Pada proses terintegrasi (<em>d</em> = 1), seri mengikuti jalan acak (<em>random walk</em>) sehingga prediksi jangka panjang mendatar; sebaliknya pada proses stasioner (<em>d</em> = 0), mekanisme <em>mean reversion</em> menarik proyeksi ke ekuilibrium jangka panjang. Komponen musiman dan <em>dummy</em> hari besar tereliminasi karena keterbatasan jumlah peristiwa (3 kali per hari besar di data latih) serta percampuran efek dengan musim panen.
          </p>
        </div>
      </section>

      {/* BAGIAN 05: EVALUASI & KALIBRASI EMPIRIS */}
      <section id="sec-evaluasi" className={cardClass(4)}>
        <SectionHeader section={SECTIONS[4]} />

        {/* 5.1 Evaluasi Titik */}
        <div className="subblock">
          <h4 className="subblock-title"><Activity size={16} /> 5.1 Evaluasi Akurasi Titik terhadap Baseline Naive (h5 &amp; h22)</h4>
          <p className="subblock-desc">
            Pembanding utama adalah <em>naive persistence baseline</em> (<code>ŷ<sub>t+h</sub> = y<sub>t</sub></code>). Metrik evaluasi menggunakan rasio kesalahan absolut rata-rata <code>rMAE = MAE_model / MAE_naive</code>, dengan ambang signifikansi keunggulan statistik <code>skor &lt; 1 − SE</code>.
          </p>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th className="num-col">Validasi Training</th>
                  <th className="num-col">Testing 2025</th>
                  <th className="num-col">Validasi 2026</th>
                  <th>Inferensi Statistik</th>
                </tr>
              </thead>
              <tbody>
                {RMAE_RESULTS.map((row) => (
                  <tr key={row.key}>
                    <td><CommodityTag colorKey={row.key} name={row.name} /></td>
                    <td className="num-col">{row.train}</td>
                    <td className="num-col">{row.test2025}</td>
                    <td className="num-col">{row.val2026}</td>
                    <td><span className="status-pill status-pill-neutral">{row.inference}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="subblock-footnote">
            Seluruh skor rMAE berada pada interval <strong>0,938 – 1,052</strong>. Karena tidak ada komoditas yang memenuhi kriteria <code>skor &lt; 1 − SE</code>, disimpulkan secara objektif bahwa pada horizon jangka pendek (5 dan 22 hari kerja), akurasi prediksi titik model setara dengan <em>naive</em>.
          </p>
        </div>

        {/* 5.2 Nilai Tambah Substantif */}
        <div className="subblock">
          <h4 className="subblock-title"><TrendingUp size={16} /> 5.2 Nilai Tambah Substantif Model</h4>
          <div className="three-col-notes">
            <div className="mini-note-card trait-card">
              <div className="trait-stat-row">
                <span className="trait-stat-val">rMAE 0,57</span>
                <span className="trait-stat-note">fixed-origin 2026 (Cabai Rawit)</span>
              </div>
              <strong>1. Kapabilitas Reversi Cabai (h23–66)</strong>
              <p>
                Dari level awal <strong>Rp80.000</strong>, Cabai Rawit bereversi turun sesuai arah model (sempat ke <strong>Rp28.000–30.250</strong> pada April dan menutup di <strong>Rp57.250</strong>), mencapai rMAE <strong>0,57</strong> (Cabai Merah <strong>0,93</strong>).
              </p>
            </div>
            <div className="mini-note-card trait-card">
              <div className="trait-stat-row">
                <span className="trait-stat-val">11 / 12</span>
                <span className="trait-stat-note">hipotesis arah terbukti benar</span>
              </div>
              <strong>2. Konsistensi Uji Arah Musiman</strong>
              <p>
                Terkonfirmasi konsisten pada data baru 2025–2026 (kenaikan Daging Ayam menjelang Lebaran, kenaikan cabai menjelang Iduladha, serta moderasi selama Ramadan).
              </p>
            </div>
            <div className="mini-note-card trait-card">
              <div className="trait-stat-row">
                <span className="trait-stat-val">50% &amp; 80%</span>
                <span className="trait-stat-note">+ Galat Median &amp; P90</span>
              </div>
              <strong>3. Kuantifikasi Risiko Non-Parametrik</strong>
              <p>
                Menggantikan estimasi deterministik tunggal dengan interval ketidakpastian <strong>50% &amp; 80%</strong> serta indikator risiko ekor <strong>Galat Median &amp; P90</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* 5.3 Diagnostik Residual & Kalibrasi */}
        <div className="subblock">
          <h4 className="subblock-title">5.3 Diagnostik Residual, Galat P90, &amp; Kalibrasi Interval 2026</h4>
          <div className="diagnostic-alert-strip">
            <span className="diag-chip">Jarque-Bera <em>p</em> = 0,0 (Non-Normal)</span>
            <span className="diag-chip">Distribusi <em>Leptokurtic / Fat Tails</em></span>
            <span className="diag-chip">Varians Senin 1,6–2,2× lebih tinggi</span>
          </div>
          <p className="subblock-desc">
            Karena asumsi normalitas residual tidak terpenuhi, interval prediksi dikonstruksi secara <strong>empiris dari kuantil galat rolling-origin</strong> hingga horizon terkalibrasi <strong>66 hari kerja</strong> (~3 bulan), sedangkan horizon di atasnya bersifat indikatif berbasis rentang historis P10–P90.
          </p>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th className="num-col">Galat Median / P90 (h6–22)</th>
                  <th className="num-col">Galat Median / P90 (h23–66)</th>
                  <th className="num-col">Cakupan 80% di 2026</th>
                  <th>Profil vs Target 80%</th>
                  <th>Evaluasi Kalibrasi</th>
                </tr>
              </thead>
              <tbody>
                {CALIBRATION_ROWS.map((row) => (
                  <tr key={row.key}>
                    <td><CommodityTag colorKey={row.key} name={row.name} /></td>
                    <td className="num-col">{row.apeShort}</td>
                    <td className="num-col">{row.apeMed}</td>
                    <td className="num-col"><strong>{row.covText}</strong></td>
                    <td>
                      <div className="cov-bars-stack">
                        <CoverageBar label="h1–22" value={row.covShort} />
                        <CoverageBar label="h23–66" value={row.covMed} />
                      </div>
                    </td>
                    <td>
                      <span className={`status-pill status-pill-${row.statusTone}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BAGIAN 06: IMPLEMENTASI & SKENARIO SISTEM */}
      <section id="sec-demo" className={cardClass(5)}>
        <SectionHeader section={SECTIONS[5]} />

        <div className="flow-pipeline compact-bottom">
          {[
            'Notebook Eksperimen',
            '3 Artefak Data (CSV & JSON)',
            'Backend Flask (Validasi)',
            'REST API',
            'Antarmuka React',
          ].map((label, i, arr) => (
            <React.Fragment key={label}>
              <div className={`flow-step ${i === arr.length - 1 ? 'flow-step-accent' : ''}`}>
                {label}
              </div>
              {i < arr.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="paparan-table-wrap">
          <table className="paparan-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Skenario Operasional</th>
                <th>Perilaku &amp; Keluaran Sistem</th>
                <th>Simulasi Langsung</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_SCENARIOS.map((sc) => (
                <tr key={sc.no}>
                  <td className="num-col"><strong>0{sc.no}</strong></td>
                  <td>
                    <span className="scenario-tag">{sc.tag}</span>
                    <div className="scenario-label-text">{sc.label}</div>
                  </td>
                  <td>{sc.tampilan}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-try-demo"
                      onClick={() => onTryDemo(sc.tanggal)}
                    >
                      <Play size={12} /> Uji {sc.tanggal}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* BAGIAN 07: IMPLIKASI & KETERBATASAN ILMIAH */}
      <section id="sec-manfaat" className={cardClass(6)}>
        <SectionHeader section={SECTIONS[6]} />

        <div className="two-col-layout">
          <div>
            <h4 className="subblock-title">Manfaat Aplikasi bagi Pemangku Kepentingan</h4>
            <div className="paparan-table-wrap">
              <table className="paparan-table">
                <thead>
                  <tr>
                    <th>Pemangku Kepentingan</th>
                    <th>Implikasi Penggunaan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Konsumen &amp; Pedagang</strong></td>
                    <td>Referensi arah kecenderungan dan batas kewajaran harga untuk perencanaan belanja dan manajemen persediaan, khususnya komoditas cabai.</td>
                  </tr>
                  <tr>
                    <td><strong>Pengambil Kebijakan Daerah</strong></td>
                    <td>Instrumen pemantauan dini terhadap potensi volatilitas awal pekan serta dinamika harga menjelang hari besar keagamaan.</td>
                  </tr>
                  <tr>
                    <td><strong>Masyarakat Umum</strong></td>
                    <td>Akses informasi analitik deret waktu secara langsung melalui antarmuka web tanpa prasyarat pemahaman statistik formal.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="limit-box-panel">
            <h4 className="subblock-title"><Compass size={16} /> Keterbatasan Metodologis</h4>
            <ul className="paparan-list compact numbered-rigor-list">
              <li><strong>Absennya kovariat struktural:</strong> Faktor determinan eksternal seperti anomali cuaca, volume pasokan, kebijakan impor, dan musiman akhir tahun (Nataru) belum dimodelkan.</li>
              <li><strong>Keterbatasan sampel hari besar:</strong> Hanya terdapat 3 siklus hari besar dalam data latih yang kerap berimpitan dengan musim panen.</li>
              <li><strong>Ukuran sampel efektif kecil:</strong> Evaluasi pada periode testing dan 2026 memiliki <em>n</em><sub>efektif</sub> ≈ 9, sehingga selisih rMAE minor sulit dibedakan dari variasi acak.</li>
              <li><strong>Heterogenitas kalibrasi interval:</strong> Interval empiris berstatus perkiraan kasar karena cakupan pada Daging Ayam dan Bawang Putih belum merata di horizon jauh.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BAGIAN 08: KESIMPULAN & ARAH LANJUTAN */}
      <section id="sec-kesimpulan" className={cardClass(7)}>
        <SectionHeader section={SECTIONS[7]} />

        <div className="two-col-layout">
          <div className="conclusion-panel">
            <h4 className="subblock-title"><CheckCircle2 size={16} /> Kesimpulan Penelitian</h4>
            <ul className="paparan-list">
              <li>Berhasil mengimplementasikan <em>pipeline end-to-end</em> yang bebas kebocoran data dari data mentah PIHPS hingga aplikasi web produksi berbasis Flask dan React (terverifikasi 24 pengujian otomatis).</li>
              <li>Pada horizon pendek (5 dan 22 hari kerja), performa prediksi titik model SARIMAX/ARIMA <strong>secara statistik setara dengan naive baseline</strong>.</li>
              <li>Kontribusi utama sistem terletak pada proyeksi <strong>reversi rata-rata jangka menengah komoditas cabai</strong>, konsistensi arah hari besar (11/12), dan penyajian <strong>interval ketidakpastian empiris serta galat P90</strong>.</li>
            </ul>
          </div>

          <div className="future-panel">
            <h4 className="subblock-title"><TrendingUp size={16} /> Agenda Pengembangan Lanjutan</h4>
            <ul className="paparan-list">
              <li>Integrasi variabel eksogen fundamental seperti <strong>data meteorologi/curah hujan, volume pasokan antar-daerah, dan indikator periode Nataru</strong>.</li>
              <li>Ekspansi rentang data historis multi-tahun untuk meningkatkan kekuatan uji statistik terhadap efek kalender tahunan.</li>
              <li>Pemodelan volatilitas dinamis (misalnya model klaster varians GARCH atau stratifikasi khusus hari Senin) untuk memperbaiki kalibrasi interval Daging Ayam dan Bawang Putih.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
