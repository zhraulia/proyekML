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
  { id: 'masalah', num: '01', short: 'Latar Masalah', chapter: 'Pendahuluan', title: 'Latar Belakang & Rumusan Masalah', subtitle: 'Mengapa prediksi harga komoditas pangan penting?', Icon: AlertTriangle },
  { id: 'tujuan', num: '02', short: 'Tujuan', chapter: 'Tujuan Riset', title: 'Tujuan Penelitian', subtitle: 'Apa yang ingin dicapai, diuji, dan dihadirkan melalui sistem ini', Icon: Target },
  { id: 'solusi', num: '03', short: 'Arsitektur', chapter: 'Rancangan Sistem', title: 'Bagaimana Sistem Ini Dibangun', subtitle: 'Pemisahan antara proses pelatihan model di awal dan layanan web agar cepat dan konsisten', Icon: Layers },
  { id: 'metode', num: '04', short: 'Metodologi', chapter: 'Cara Kerja Model', title: 'Cara Kerja Prediksi Harga (SARIMAX)', subtitle: 'Karakteristik data harga, penyiapan data bersih, konsep model SARIMAX, dan pemilihan model terbaik', Icon: Cpu },
  { id: 'evaluasi', num: '05', short: 'Evaluasi', chapter: 'Pengujian Model', title: 'Evaluasi & Ukuran Ketidakpastian', subtitle: 'Menguji keandalan model terhadap pembanding sederhana (naive) serta mengukur rentang risikonya', Icon: BarChart3 },
  { id: 'demo', num: '06', short: 'Implementasi', chapter: 'Penerapan Sistem', title: 'Implementasi & Contoh Penggunaan', subtitle: 'Alur penyajian hasil penelitian ke aplikasi web beserta lima skenario pengujian', Icon: Play },
  { id: 'manfaat', num: '07', short: 'Implikasi', chapter: 'Manfaat & Batasan', title: 'Manfaat Sistem & Keterbatasan Penelitian', subtitle: 'Manfaat nyata bagi pengguna serta hal-hal yang belum dapat dicakup oleh penelitian ini', Icon: Users },
  { id: 'kesimpulan', num: '08', short: 'Kesimpulan', chapter: 'Penutup', title: 'Kesimpulan & Pengembangan Lanjutan', subtitle: 'Rangkuman temuan utama dan saran perbaikan di masa mendatang', Icon: CheckCircle2 },
];

const PROBLEM_ITEMS = [
  {
    code: 'M1 · Gejolak Harga',
    title: 'Perubahan Harga yang Tajam dan Tidak Menentu',
    text: (
      <>
        Harga komoditas pertanian kerap melonjak tajam; selama periode data, Cabai Merah sempat mencapai <strong>Rp116.250/kg</strong> dan Cabai Rawit menyentuh <strong>Rp107.500/kg</strong>.
      </>
    ),
  },
  {
    code: 'M2 · Risiko Perencanaan',
    title: 'Sulit Memperkirakan Kebutuhan dan Persediaan',
    text: 'Pelaku pasar, masyarakat, dan pemerintah membutuhkan acuan angka yang jelas untuk merencanakan stok barang dan langkah pengendalian harga.',
  },
  {
    code: 'M3 · Keterbatasan Data',
    title: 'Data Harga Hanya Menampilkan Kondisi Masa Lalu',
    text: 'Tabel harga harian PIHPS hanya mencatat harga yang sudah terjadi dan belum menyediakan perkiraan ke depan beserta ukuran risiko penyimpangannya.',
  },
];

const GOAL_ITEMS = [
  {
    step: 'Tujuan 01',
    title: 'Membangun Model Prediksi 5 Komoditas',
    Icon: LineChart,
    desc: (
      <>
        Menyusun model peramalan harga harian untuk <strong>5 bahan pokok utama</strong> di Kota Padang: Daging Ayam, Bawang Merah, Bawang Putih, Cabai Merah, dan Cabai Rawit.
      </>
    ),
  },
  {
    step: 'Tujuan 02',
    title: 'Menguji Keandalan Model Secara Jujur',
    Icon: Scale,
    desc: (
      <>
        Membandingkan hasil model secara adil terhadap patokan paling sederhana (<em>naive baseline</em>, yaitu menganggap harga ke depan sama dengan harga terakhir) tanpa mengklaim keunggulan yang tidak terbukti.
      </>
    ),
  },
  {
    step: 'Tujuan 03',
    title: 'Menyajikan Hasil di Aplikasi Web',
    Icon: Globe,
    desc: (
      <>
        Menghadirkan hasil prediksi terkunci beserta rentang ketidakpastiannya ke dalam <strong>sistem web</strong> yang transparan dan mudah diakses siapa saja.
      </>
    ),
  },
];

const ARCHITECTURE_ROWS = [
  {
    komponen: 'Proses Pemodelan (Offline)',
    stack: ['Python', 'pandas', 'statsmodels', '22 sel'],
    peran: 'Membersihkan data sesuai urutan waktu, menguji kestabilan data, menyaring 1.200 kandidat model, menghitung rentang kesalahan, dan menyimpan hasil prediksi final.',
  },
  {
    komponen: 'Server Backend (API)',
    stack: ['Python 3.13', 'Flask', '24 uji pytest'],
    peran: (
      <>
        Memeriksa kelengkapan data saat server aktif, menyediakan jalur pengambilan data (API), dan menjalankan seluruh aturan tanggal di satu tempat (<em>single source of truth</em>).
      </>
    ),
  },
  {
    komponen: 'Tampilan Pengguna (Web)',
    stack: ['React 19', 'Vite'],
    peran: 'Menampilkan halaman web interaktif untuk memilih tanggal, membandingkan prediksi dengan data aktual 2026, serta melihat visualisasi rentang harga.',
  },
];

const EMPIRICAL_TRAITS = [
  {
    stat: '80,2%',
    statNote: 'hari dengan harga tetap (Bawang Putih)',
    title: '1. Harga Sering Bertahan Tetap (Sticky)',
    desc: (
      <>
        Pada banyak hari kerja, harga sama sekali tidak berubah dari hari sebelumnya: Bawang Putih <strong>80,2%</strong>, Bawang Merah <strong>52,0%</strong>, dan Daging Ayam <strong>50,1%</strong>.
      </>
    ),
  },
  {
    stat: '1,5–2,5×',
    statNote: 'perubahan harga pada hari Senin',
    title: '2. Lonjakan Awal Pekan (Monday Effect)',
    desc: 'Besarnya perubahan harga pada hari Senin tercatat 1,5 hingga 2,5 kali lebih tinggi dibandingkan hari kerja lainnya.',
  },
  {
    stat: 'CV 38,7%',
    statNote: 'tertinggi (Cabai Merah) vs 9,9% (Ayam)',
    title: '3. Tingkat Gejolak Harga Berbeda-beda',
    desc: (
      <>
        Berdasarkan ukuran sebaran relatif harga (koefisien variasi), Cabai Merah bergejolak paling tinggi (<strong>38,7%</strong>) sedangkan Daging Ayam paling stabil (<strong>9,9%</strong>).
      </>
    ),
  },
];

const DATA_PARTITIONS = [
  {
    name: 'Data Latih (Training)',
    short: 'Training',
    flexWeight: 825,
    range: '3 Jan 2022 – 28 Feb 2025',
    size: '825 hari kerja (79,1%)',
    role: 'Mempelajari pola data, menguji kestabilan, menyaring kandidat, dan memilih model terbaik',
    tone: 'train',
  },
  {
    name: 'Data Uji (Testing 2025)',
    short: 'Testing 2025',
    flexWeight: 218,
    range: '3 Mar – 31 Des 2025',
    size: '218 hari kerja (20,9%)',
    role: (
      <>
        Pengujian resmi satu kali (<em>hold-out test</em>) tanpa mengubah pengaturan model lagi
      </>
    ),
    tone: 'test',
  },
  {
    name: 'Uji Data Baru 2026',
    short: 'Validasi 2026',
    flexWeight: 231,
    range: '1 Jan – 19 Nov 2026',
    size: '231 hari kerja',
    role: 'Menguji ketahanan model pada data nyata tahun 2026 dan ketepatan rentang perkiraan',
    tone: 'val2026',
  },
];

const FINAL_MODELS = [
  {
    key: 'ayam',
    name: 'Daging Ayam',
    spec: 'ARIMA(1,1,1) tanpa faktor luar',
    transform: 'Harga ÷ 1.000',
    behavior: 'Mengikuti Harga Terakhir (d = 1)',
    behaviorTone: 'neutral',
    dynamics: 'Prediksi cepat mendatar di sekitar level harga terakhir (~Rp44,6 ribu)',
  },
  {
    key: 'bawang-merah',
    name: 'Bawang Merah',
    spec: 'ARIMA(1,1,0) tanpa faktor luar',
    transform: 'Harga ÷ 1.000',
    behavior: 'Mengikuti Harga Terakhir (d = 1)',
    behaviorTone: 'neutral',
    dynamics: 'Prediksi cepat mendatar mendekati level harga terakhir (~Rp35,1 ribu)',
  },
  {
    key: 'bawang-putih',
    name: 'Bawang Putih',
    spec: 'ARIMA(0,1,0) + penanda Ramadan/Lebaran',
    transform: 'Logaritma (Log)',
    behavior: 'Setara Naive',
    behaviorTone: 'neutral',
    dynamics: 'Pengaruh hari besar hampir nol → hasilnya sama seperti harga terakhir (random walk)',
  },
  {
    key: 'cabai-merah',
    name: 'Cabai Merah',
    spec: 'AR(1), d=0 tanpa faktor luar',
    transform: 'Logaritma (Log)',
    behavior: 'Kembali ke Rata-Rata (d = 0)',
    behaviorTone: 'accent',
    dynamics: 'Harga stabil di kisaran wajar sehingga prediksi perlahan ditarik ke rata-rata historis (~Rp46,4 ribu)',
  },
  {
    key: 'cabai-rawit',
    name: 'Cabai Rawit',
    spec: 'AR(1), d=0 tanpa faktor luar',
    transform: 'Logaritma (Log)',
    behavior: 'Kembali ke Rata-Rata (d = 0)',
    behaviorTone: 'accent',
    dynamics: 'Harga stabil di kisaran wajar sehingga prediksi perlahan ditarik ke rata-rata historis (~Rp41,2 ribu)',
  },
];

const RMAE_RESULTS = [
  { key: 'ayam', name: 'Daging Ayam', train: '0,970', test2025: '1,052 ± 0,065', val2026: '0,938 ± 0,073', inference: 'Tidak berbeda nyata vs naive' },
  { key: 'bawang-merah', name: 'Bawang Merah', train: '0,998', test2025: '1,000 ± 0,008', val2026: '1,000 ± 0,019', inference: 'Setara naive' },
  { key: 'bawang-putih', name: 'Bawang Putih', train: '1,000', test2025: '1,000', val2026: '1,000', inference: 'Setara naive' },
  { key: 'cabai-merah', name: 'Cabai Merah', train: '0,965', test2025: '0,938 ± 0,124', val2026: '0,992 ± 0,098', inference: 'Tidak berbeda nyata vs naive' },
  { key: 'cabai-rawit', name: 'Cabai Rawit', train: '0,951', test2025: '1,024 ± 0,063', val2026: '0,975 ± 0,106', inference: 'Tidak berbeda nyata vs naive' },
];

const CALIBRATION_ROWS = [
  { key: 'cabai-rawit', name: 'Cabai Rawit', apeShort: '14,8% / 40,1%', apeMed: '25,1% / 56,2%', covShort: 73.2, covMed: 83.5, covText: '73,2% / 83,5%', status: 'Mendekati target 80%', statusTone: 'ok' },
  { key: 'cabai-merah', name: 'Cabai Merah', apeShort: '18,2% / 41,5%', apeMed: '25,8% / 51,0%', covShort: 90.8, covMed: 90.3, covText: '90,8% / 90,3%', status: 'Sedikit lebih lebar (aman)', statusTone: 'info' },
  { key: 'bawang-merah', name: 'Bawang Merah', apeShort: '10,3% / 27,1%', apeMed: '18,3% / 50,0%', covShort: 91.4, covMed: 96.8, covText: '91,4% / 96,8%', status: 'Terlalu lebar (Over-coverage)', statusTone: 'info' },
  { key: 'bawang-putih', name: 'Bawang Putih', apeShort: '2,2% / 8,2%', apeMed: '7,1% / 19,4%', covShort: 72.3, covMed: 62.5, covText: '72,3% / 62,5%', status: 'Sempit di horizon jauh', statusTone: 'warn' },
  { key: 'ayam', name: 'Daging Ayam', apeShort: '3,8% / 12,0%', apeMed: '7,7% / 19,3%', covShort: 71.9, covMed: 49.1, covText: '71,9% / 49,1%', status: 'Terlalu sempit (Under-coverage)', statusTone: 'warn' },
];

const DEMO_SCENARIOS = [
  {
    no: 1,
    tanggal: '2025-12-31',
    tag: 'Data Lampau',
    label: 'Tanggal Masa Lalu (31 Des 2025)',
    tampilan: 'Menampilkan catatan harga asli 5 komoditas di pasar tanpa angka prediksi.',
  },
  {
    no: 2,
    tanggal: '2026-04-02',
    tag: 'Uji 2026',
    label: 'Perbandingan Data Baru 2026 (2 Apr 2026)',
    tampilan: 'Membandingkan langsung harga asli di pasar dengan prediksi awal model, rentang 50%/80%, dan selisihnya.',
  },
  {
    no: 3,
    tanggal: '2027-02-11',
    tag: 'Horizon h1–66',
    label: 'Prediksi dengan Rentang Terukur h1–66 (11 Feb 2027)',
    tampilan: 'Menampilkan angka prediksi, patokan naive, rentang perkiraan 50% & 80%, galat umum (median & P90), serta catatan.',
  },
  {
    no: 4,
    tanggal: '2027-05-24',
    tag: 'Horizon h67+',
    label: 'Prediksi Jangka Panjang h67+ (24 Mei 2027)',
    tampilan: 'Menampilkan perkiraan arah menuju rata-rata harga lama (indikatif), patokan naive, dan batas wajar historis P10–P90.',
  },
  {
    no: 5,
    tanggal: '2026-11-21',
    tag: 'Aturan Hari Kerja',
    label: 'Penyesuaian Akhir Pekan (Sabtu, 21 Nov 2026)',
    tampilan: 'Tanggal akhir pekan otomatis mundur ke hari kerja Jumat sebelumnya (20 Nov 2026) sesuai aturan sistem backend.',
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
            <span className="paparan-kicker">Ringkasan Penelitian · Data Harga Harian PIHPS</span>
            <h2 className="paparan-heading">
              Prediksi Harga Pangan Harian Kota Padang dengan Model SARIMAX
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
              <span className="hq-eyebrow">Fokus Utama Penelitian</span>
              <div className="hq-label">Dua Pertanyaan yang Ingin Dijawab</div>
            </div>
            <div className="hq-item">
              <span className="hq-badge">RQ1</span>
              <span>Berapa perkiraan harga komoditas pangan pada hari-hari kerja mendatang?</span>
            </div>
            <div className="hq-item">
              <span className="hq-badge">RQ2</span>
              <span>Seberapa jauh kemungkinan hasil prediksi berbeda dari harga sebenarnya?</span>
            </div>
            <p className="hq-footer-note">
              Menjawab keduanya membantu pengguna agar tidak bergantung pada satu angka tebakan saja, tetapi juga memahami batas risikonya.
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
            '01. Pengambilan Data PIHPS',
            '02. Pembersihan Data',
            '03. Pemilihan Model Terbaik',
            '04. Pengujian Data Baru',
            '05. Tampilan Web & API',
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
                <th>Bagian Sistem</th>
                <th>Teknologi yang Dipakai</th>
                <th>Tugas Utama</th>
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
            Sistem memisahkan proses pelatihan model di awal (<em>offline training</em>) dari layanan aplikasi web (<em>online serving</em>) agar hasil selalu konsisten dan halaman merespons cepat.
          </span>
        </div>
      </section>

      {/* BAGIAN 04: METODOLOGI MACHINE LEARNING */}
      <section id="sec-metode" className={cardClass(3)}>
        <SectionHeader section={SECTIONS[3]} />

        {/* 4.1 Karakteristik Empiris Dataset */}
        <div className="subblock">
          <h4 className="subblock-title"><Database size={16} /> 4.1 Ciri Khas Data Harga Pangan PIHPS</h4>
          <div className="kpi-strip">
            <div className="kpi-box">
              <span className="kpi-label">Sumber Data</span>
              <span className="kpi-val">PIHPS Kota Padang</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">Jadwal &amp; Satuan</span>
              <span className="kpi-val">Hari Kerja (Sen–Jum), Rp/kg</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">Periode Data</span>
              <span className="kpi-val">3 Jan 2022 – 19 Nov 2026</span>
            </div>
            <div className="kpi-box kpi-box-accent">
              <span className="kpi-label">Jumlah Data</span>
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
          <h4 className="subblock-title"><ShieldCheck size={16} /> 4.2 Penyiapan Data &amp; Pencegahan Bocornya Data Masa Depan</h4>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Langkah</th>
                  <th>Cara yang Dilakukan</th>
                  <th>Alasan Pemilihan</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Menghapus Kolom Ganda</strong></td>
                  <td>Mengisi 2 tanggal kosong dari kolom sejenis yang identik, lalu menghapus kolom duplikat</td>
                  <td>Menghindari data berulang (identik 100% pada 1.002 hari) tanpa membuang informasi yang dibutuhkan.</td>
                </tr>
                <tr>
                  <td><strong>Mengisi Data Kosong (39–41 hari)</strong></td>
                  <td>Mengisi dengan harga hari kerja sebelumnya (<em>forward fill</em>) + penanda <code>diisi_ffill</code></td>
                  <td>Menjaga urutan waktu secara alami; cara menyambung rata-rata ke depan ditolak karena membocorkan harga masa depan.</td>
                </tr>
                <tr>
                  <td><strong>Penanda Hari Besar Keagamaan</strong></td>
                  <td>Membuat penanda (<em>dummy</em>) 0/1 untuk Ramadan, Lebaran (H-7 s.d. H-1), dan Iduladha</td>
                  <td>Menangkap pergeseran tanggal hari raya (~11 hari/tahun) dengan rentang waktu yang terpisah dan tidak tumpang tindih.</td>
                </tr>
                <tr>
                  <td><strong>Penyesuaian Skala Angka</strong></td>
                  <td>Mengubah ke logaritma (Bawang Putih, Cabai) &amp; skala dibagi 1.000 (Ayam, Bawang Merah)</td>
                  <td>Menstabilkan gejolak angka, menjaga prediksi tidak bernilai negatif, dan memudahkan proses perhitungan model.</td>
                </tr>
                <tr>
                  <td><strong>Pembagian Data Menurut Waktu</strong></td>
                  <td>Memisahkan data berurutan dari waktu ke waktu (<em>time-based split</em>)</td>
                  <td>Mempertahankan urutan kejadian alami dan mencegah model mencontek informasi masa depan saat berlatih.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Visual Temporal Split Bar */}
          <div className="split-visual-wrap">
            <div className="split-visual-header">
              <span>Pembagian Data Menurut Urutan Waktu (1.274 Hari Kerja)</span>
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
                  <th>Kelompok Data</th>
                  <th>Rentang Waktu</th>
                  <th>Jumlah Data</th>
                  <th>Peran dalam Penelitian</th>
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
            <h4 className="subblock-title">4.3 Mengenal Model Prediksi: SARIMAX</h4>
            <div className="equation-banner" aria-label="Notasi Model SARIMAX">
              <code>SARIMAX(<em>p</em>, <em>d</em>, <em>q</em>) × (<em>P</em>, 0, <em>Q</em>)<sub>5</sub> + X<sub>t</sub></code>
            </div>
            <p className="subblock-desc">
              Model statistik berbasis urutan waktu ini dipilih karena cocok untuk jumlah data menengah (~1.000 hari), mudah ditafsirkan, dan terhindar dari risiko terlalu menghafal data lama (<em>overfitting</em>).
            </p>
            <div className="paparan-table-wrap">
              <table className="paparan-table">
                <thead>
                  <tr>
                    <th>Komponen</th>
                    <th>Fungsinya dalam Prediksi Harga</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>AR (p)</strong></td><td>Melihat keterkaitan harga hari ini dengan harga pada <em>p</em> hari sebelumnya.</td></tr>
                  <tr><td><strong>I (d)</strong></td><td>Menghitung selisih harga harian (<em>differencing</em>) agar pola data stabil sesuai uji ADF &amp; KPSS.</td></tr>
                  <tr><td><strong>MA (q)</strong></td><td>Menyesuaikan prediksi berdasarkan selisih kesalahan pada <em>q</em> hari sebelumnya.</td></tr>
                  <tr><td><strong>S (s=5)</strong></td><td>Mencoba menangkap pola berulang mingguan (siklus 5 hari kerja) lewat (<em>P</em>, 0, <em>Q</em>)<sub>5</sub>.</td></tr>
                  <tr><td><strong>X (Faktor Luar)</strong></td><td>Menambahkan penanda kalender hari besar keagamaan (Ramadan, Lebaran, Iduladha).</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="subblock-title"><Filter size={16} /> 4.4 Proses Pemilihan Model (Walk-Forward)</h4>
            <p className="subblock-desc">
              Pemilihan model dilakukan bertahap sesuai urutan waktu agar model tidak disetel berlebihan hanya untuk mencocokkan data lama.
            </p>
            <div className="funnel-steps">
              <div className="funnel-step funnel-step-1">
                <span className="funnel-badge">1. Menguji 1.200 Kombinasi Model</span>
                <p>Mencoba berbagai variasi (<em>p</em>, <em>q</em>, <em>P</em>, <em>Q</em>) dengan total maksimal 4, opsi selisih <em>d</em> ∈ {'{0, 1}'}, serta 3 skenario hari besar (M1, M2, M3).</p>
              </div>
              <div className="funnel-connector" aria-hidden="true">▼</div>
              <div className="funnel-step funnel-step-2">
                <span className="funnel-badge">2. Menyaring ke 164 Kandidat Sehat</span>
                <p>Memastikan model berhasil dihitung tuntas, stabil (modulus akar ≥ 1,01), lolos uji perbandingan berjenjang, dan terpilih via nilai penalti <strong>AIC/BIC</strong>.</p>
              </div>
              <div className="funnel-connector" aria-hidden="true">▼</div>
              <div className="funnel-step funnel-step-3">
                <span className="funnel-badge">3. Pengujian Bergeser (41 Fold) → 5 Model Final</span>
                <p><strong>Validasi walk-forward 41 tahap</strong> (mulai 400 hari, bergeser per 10 hari, prediksi 22 hari) dengan <strong>aturan 1-SE</strong> untuk memilih model paling sederhana yang setara.</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4.5 Model Final */}
        <div className="subblock">
          <h4 className="subblock-title">4.5 Model Terpilih untuk Tiap Komoditas</h4>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th>Model Final</th>
                  <th>Penyesuaian Skala</th>
                  <th>Sifat Pergerakan</th>
                  <th>Arah Prediksi Jangka Panjang</th>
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
            <strong>Penjelasan singkat:</strong> Pada komoditas yang memakai selisih harian (<em>d</em> = 1), prediksi jangka panjang cenderung datar mengikuti harga terakhir. Sebaliknya pada kedua cabai (<em>d</em> = 0), prediksi perlahan ditarik menuju rata-rata harga masa lalunya (<em>mean reversion</em>). Penanda hari besar tidak meningkatkan hasil karena jumlah kejadiannya baru 3 kali di data latih dan tercampur dengan musim panen.
          </p>
        </div>
      </section>

      {/* BAGIAN 05: EVALUASI & KALIBRASI EMPIRIS */}
      <section id="sec-evaluasi" className={cardClass(4)}>
        <SectionHeader section={SECTIONS[4]} />

        {/* 5.1 Evaluasi Titik */}
        <div className="subblock">
          <h4 className="subblock-title"><Activity size={16} /> 5.1 Perbandingan Ketepatan terhadap Patokan Sederhana (Naive) pada h5 &amp; h22</h4>
          <p className="subblock-desc">
            Pembanding utamanya adalah metode <em>naive</em> (menganggap harga ke depan sama dengan harga terakhir, <code>ŷ<sub>t+h</sub> = y<sub>t</sub></code>). Ukuran penilaiannya memakai rasio <code>rMAE = kesalahan model ÷ kesalahan naive</code>, dengan syarat model dianggap unggul jika <code>skor &lt; 1 − SE</code> (melampaui batas variasi acak).
          </p>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th className="num-col">Data Latih</th>
                  <th className="num-col">Data Uji 2025</th>
                  <th className="num-col">Data Uji 2026</th>
                  <th>Hasil Uji</th>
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
            Seluruh nilai rMAE berada di kisaran <strong>0,938 – 1,052</strong>. Karena tidak ada komoditas yang memenuhi batas <code>skor &lt; 1 − SE</code>, disimpulkan secara jujur bahwa untuk jangka pendek (5 dan 22 hari kerja), ketepatan angka prediksi model setara dengan <em>naive</em>.
          </p>
        </div>

        {/* 5.2 Nilai Tambah Substantif */}
        <div className="subblock">
          <h4 className="subblock-title"><TrendingUp size={16} /> 5.2 Keunggulan Nyata yang Tetap Dihasilkan Model</h4>
          <div className="three-col-notes">
            <div className="mini-note-card trait-card">
              <div className="trait-stat-row">
                <span className="trait-stat-val">rMAE 0,57</span>
                <span className="trait-stat-note">uji awal tahun 2026 (Cabai Rawit)</span>
              </div>
              <strong>1. Arah Penurunan Harga Cabai (h23–66)</strong>
              <p>
                Dari harga <strong>Rp80.000</strong> di awal 2026, Cabai Rawit bergerak turun sesuai arahan model (sempat ke <strong>Rp28.000–30.250</strong> pada April dan menutup di <strong>Rp57.250</strong>), mencapai rMAE <strong>0,57</strong> (Cabai Merah <strong>0,93</strong>).
              </p>
            </div>
            <div className="mini-note-card trait-card">
              <div className="trait-stat-row">
                <span className="trait-stat-val">11 / 12</span>
                <span className="trait-stat-note">dugaan arah terbukti tepat</span>
              </div>
              <strong>2. Pola Arah Harga Saat Hari Besar</strong>
              <p>
                Pola perubahan arah pada data 2025–2026 konsisten: Daging Ayam naik jelang Lebaran, kedua cabai naik jelang Iduladha, serta harga melandai selama Ramadan.
              </p>
            </div>
            <div className="mini-note-card trait-card">
              <div className="trait-stat-row">
                <span className="trait-stat-val">50% &amp; 80%</span>
                <span className="trait-stat-note">+ Galat Median &amp; P90</span>
              </div>
              <strong>3. Ukuran Risiko yang Jelas</strong>
              <p>
                Pengguna tidak hanya melihat satu angka prediksi, melainkan juga rentang perkiraan <strong>50% &amp; 80%</strong> serta ukuran penyimpangan umum <strong>Galat Median &amp; P90</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* 5.3 Diagnostik Residual & Kalibrasi */}
        <div className="subblock">
          <h4 className="subblock-title">5.3 Pemeriksaan Sisaan Kesalahan, Galat P90, &amp; Uji Rentang 2026</h4>
          <div className="diagnostic-alert-strip">
            <span className="diag-chip">Uji Normalitas Jarque-Bera <em>p</em> = 0,0 (Tidak Normal)</span>
            <span className="diag-chip">Lonjakan Ekstrem Sering Terjadi (<em>Fat Tails</em>)</span>
            <span className="diag-chip">Gejolak Senin 1,6–2,2× Lebih Besar</span>
          </div>
          <p className="subblock-desc">
            Karena kesalahan prediksi tidak mengikuti kurva normal biasa, rentang perkiraan dibentuk langsung dari <strong>kumpulan kesalahan nyata pada pengujian bergeser</strong> hingga batas <strong>66 hari kerja</strong> (~3 bulan). Untuk jangka lebih panjang, sistem menampilkan rentang historis P10–P90 sebagai gambaran umum.
          </p>
          <div className="paparan-table-wrap">
            <table className="paparan-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th className="num-col">Kesalahan Umum Median / P90 (h6–22)</th>
                  <th className="num-col">Kesalahan Umum Median / P90 (h23–66)</th>
                  <th className="num-col">Cakupan Rentang 80% di 2026</th>
                  <th>Grafik vs Target 80%</th>
                  <th>Hasil Evaluasi</th>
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
            'Notebook Riset',
            '3 File Data (CSV & JSON)',
            'Backend Flask (Aturan Bisnis)',
            'Jalur Data (API)',
            'Tampilan Web React',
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
                <th>Skenario Pengujian</th>
                <th>Tampilan &amp; Hasil pada Sistem</th>
                <th>Coba Langsung</th>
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
            <h4 className="subblock-title">Manfaat Sistem bagi Pengguna</h4>
            <div className="paparan-table-wrap">
              <table className="paparan-table">
                <thead>
                  <tr>
                    <th>Kelompok Pengguna</th>
                    <th>Manfaat yang Diperoleh</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Masyarakat &amp; Pedagang</strong></td>
                    <td>Acuan arah harga dan batas kewajaran untuk membantu perencanaan belanja serta stok barang, khususnya komoditas cabai.</td>
                  </tr>
                  <tr>
                    <td><strong>Pemerintah Daerah</strong></td>
                    <td>Alat pantau awal terhadap gejolak harga di hari Senin serta pergerakan harga menjelang hari besar keagamaan.</td>
                  </tr>
                  <tr>
                    <td><strong>Pengguna Umum</strong></td>
                    <td>Kemudahan membaca data dan perkiraan harga melalui halaman web tanpa harus memahami istilah statistik atau pemrograman.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="limit-box-panel">
            <h4 className="subblock-title"><Compass size={16} /> Keterbatasan Penelitian</h4>
            <ul className="paparan-list compact numbered-rigor-list">
              <li><strong>Belum memasukkan faktor luar:</strong> Pengaruh cuaca/curah hujan, jumlah pasokan antardaerah, kebijakan impor, serta lonjakan akhir tahun (Nataru) belum dihitung dalam model.</li>
              <li><strong>Data hari besar masih terbatas:</strong> Data latih hanya mencakup 3 kali siklus hari besar keagamaan yang sering berbarengan dengan musim panen.</li>
              <li><strong>Jumlah sampel uji efektif kecil:</strong> Pengujian pada 2025 dan 2026 memiliki sampel efektif sekitar 9 blok waktu (<em>n</em><sub>efektif</sub> ≈ 9), sehingga selisih kecil sulit dibedakan dari faktor kebetulan.</li>
              <li><strong>Ketepatan rentang berbeda tiap komoditas:</strong> Rentang perkiraan bersifat panduan kasar karena cakupannya untuk Daging Ayam dan Bawang Putih terlalu sempit pada jangka 1–3 bulan.</li>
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
              <li>Sistem berhasil dibangun secara utuh tanpa kebocoran data, mulai dari data mentah PIHPS hingga aplikasi web Flask dan React (lolos 24 pengujian otomatis).</li>
              <li>Untuk prediksi jangka pendek (5 dan 22 hari kerja), ketepatan angka prediksi model SARIMAX/ARIMA <strong>secara statistik setara dengan patokan sederhana (naive)</strong>.</li>
              <li>Nilai tambah utama penelitian ini ada pada <strong>perkiraan arah kembali ke rata-rata untuk cabai jangka menengah</strong>, konsistensi pola arah hari besar (11 dari 12), dan penyajian <strong>rentang perkiraan serta risiko galat P90</strong>.</li>
            </ul>
          </div>

          <div className="future-panel">
            <h4 className="subblock-title"><TrendingUp size={16} /> Saran Pengembangan ke Depan</h4>
            <ul className="paparan-list">
              <li>Menambahkan faktor pemicu nyata dari luar data harga, seperti <strong>data cuaca/curah hujan, jumlah pasokan antardaerah, dan penanda periode Natal/Tahun Baru</strong>.</li>
              <li>Memperpanjang rentang data historis selama lebih banyak tahun agar pengujian dampak hari besar lebih kuat secara statistik.</li>
              <li>Menerapkan metode penghitung volatilitas dinamis (misalnya model klaster varians <strong>GARCH</strong> atau pemisahan khusus hari Senin) guna memperbaiki lebar rentang Daging Ayam dan Bawang Putih.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
