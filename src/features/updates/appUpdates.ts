export type UpdateItemType = 'new' | 'improved' | 'fix';

export interface AppUpdateItem {
  id: string;
  version: string;
  date: string;
  type: UpdateItemType;
  title: string;
  summary: string;
  href?: string;
  ctaLabel?: string;
}

export const CURRENT_APP_VERSION = 'v1.6.3';
export const SEEN_UPDATES_STORAGE_KEY = 'iqra_seen_update_ids_v1';

/**
 * Daftar informasi update aplikasi terbaru.
 * Tambahkan item baru di paling atas setiap kali merilis fitur/perbaikan baru
 * agar badge angka merah pada tombol lonceng otomatis muncul bagi pengguna.
 */
export const APP_UPDATES: AppUpdateItem[] = [
  {
    id: 'v1.6.3-haji-umrah-zakat',
    version: 'v1.6.3',
    date: '25 Des 2026',
    type: 'new',
    title: 'Fitur Baru: Panduan Haji & Umrah + Kalkulator Zakat',
    summary:
      'Dua tombol baru hadir di Akses Cepat Beranda! (1) Panduan Haji & Umrah lengkap dengan urutan manasik, rukun, wajib, miqat, larangan ihram & doa shahih. (2) Kalkulator & Panduan Zakat (penghasilan, tabungan, emas/perak, perdagangan, pertanian, zakat fitrah) beserta 8 asnaf & niat zakat.',
    href: '/zakat/',
    ctaLabel: 'Buka Kalkulator Zakat',
  },
  {
    id: 'v1.6.2-masukan-tab',
    version: 'v1.6.2',
    date: '25 Des 2026',
    type: 'new',
    title: 'Tab Masukan & Saran Langsung di Lonceng',
    summary:
      'Kirim saran fitur, kritik, atau koreksi bacaan langsung dari tab Masukan di tombol lonceng. Wajib masuk akun Google terlebih dahulu dan langsung tersimpan ke Cloud Firestore & panel admin. Sekaligus merampingkan hero Road To Ramadhan di mobile.',
    href: '/road-to-ramadhan/',
    ctaLabel: 'Lihat Road To Ramadhan',
  },
  {
    id: 'v1.6.0-sync-and-bell',
    version: 'v1.6.0',
    date: '25 Des 2026',
    type: 'new',
    title: 'Sinkron Cloud Road To Ramadhan & Info Update',
    summary:
      'Progres checklist, XP, level, dan kebiasaan pribadi di Road To Ramadhan kini ikut tersinkron otomatis ke akun Google/Firebase. Ditambah tombol lonceng notifikasi info pembaruan di samping tombol tema.',
    href: '/road-to-ramadhan/',
    ctaLabel: 'Buka Road To Ramadhan',
  },
  {
    id: 'v1.5.9-road-to-ramadhan',
    version: 'v1.5.9',
    date: '25 Des 2026',
    type: 'new',
    title: 'Fitur Baru: Road To Ramadhan',
    summary:
      'Tersedia di urutan #1 Akses Cepat Beranda! Lengkap dengan hitung mundur Ramadhan dinamis, checklist harian (puasa sunnah, tahajud, murajaah, sedekah, baca buku, olahraga), 7 level peringkat, 8 lencana, grafik 7 hari, serta kesimpulan & saran peningkatan.',
    href: '/road-to-ramadhan/',
    ctaLabel: 'Coba Sekarang',
  },
  {
    id: 'v1.5.8-kajian-131',
    version: 'v1.5.8',
    date: '25 Des 2026',
    type: 'improved',
    title: '131 Video Kajian dalam 16 Tema Lengkap',
    summary:
      'Koleksi kajian diperluas dari 6 channel resmi ustadz (menikah, tahajud, istikharah, sedekah, haji & umrah, ramadhan, parenting, taubat, sirah, dan lainnya) dengan minimal 5 video per tema.',
    href: '/kajian/',
    ctaLabel: 'Jelajahi Kajian',
  },
  {
    id: 'v1.5.7-belajar-ui',
    version: 'v1.5.7',
    date: '25 Des 2026',
    type: 'improved',
    title: 'Tampilan Halaman Belajar & Kajian Lebih Rapi',
    summary:
      'Tata letak kartu dirapikan dengan grid simetris, ukuran tombol seragam, nama ustadz tampil penuh, serta animasi Islami Mimbar Dakwah & Al-Qur’an Rehal. Sekaligus memperbaiki link channel resmi Adi Hidayat Official.',
    href: '/belajar/',
    ctaLabel: 'Buka Belajar',
  },
  {
    id: 'v1.5.6-smooth-theme',
    version: 'v1.5.6',
    date: '25 Des 2026',
    type: 'improved',
    title: 'Transisi Dark Mode & Light Mode Lebih Halus',
    summary:
      'Pergantian tema kini menggunakan View Transitions API (efek dissolve melingkar 60fps dari tombol yang ditekan) dan fallback serentak agar terasa ringan tanpa patah-patah.',
  },
  {
    id: 'v1.5.5-islamic-orbs',
    version: 'v1.5.5',
    date: '25 Des 2026',
    type: 'improved',
    title: 'Animasi Islami Berwarna di Beranda',
    summary:
      'Menghadirkan beragam ikon SVG Islami ringan yang berbeda tiap kartu: lentera Fanous, kubah masjid bulan bintang, beduk masjid, Al-Qur’an di atas rehal, tasbih, dan mushaf berpita.',
    href: '/',
    ctaLabel: 'Lihat Beranda',
  },
  {
    id: 'v1.5.3-daily-inspiration',
    version: 'v1.5.3',
    date: '24 Des 2026',
    type: 'new',
    title: 'Inspirasi Ayat & Hadits Berganti Setiap Hari',
    summary:
      'Inspirasi Hari Ini dan Hadits Hari Ini otomatis berganti mengikuti hari dan bulan istimewa Hijriah seperti Rajab, Sya’ban, Ramadhan, Dzulhijjah, dan hari Jum’at.',
    href: '/',
  },
  {
    id: 'v1.5.2-quran-autoplay',
    version: 'v1.5.2',
    date: '24 Des 2026',
    type: 'fix',
    title: 'Otomatis Lanjut Surah & Putar Tilawah',
    summary:
      'Saat memutar tilawah hingga selesai, bacaan otomatis berlanjut ke surah berikutnya beserta audionya tanpa memuat ulang halaman. Tersedia juga tombol Sebelumnya/Berikutnya di bawah surah.',
    href: '/quran/1/',
  },
];
