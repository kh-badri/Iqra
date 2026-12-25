import type {
  RamadhanCategory,
  RamadhanCategoryMeta,
  RamadhanLevel,
  RamadhanTask,
} from './types';

export const RAMADHAN_CATEGORIES: RamadhanCategoryMeta[] = [
  {
    id: 'ibadah',
    label: 'Ibadah Wajib & Sunnah',
    shortLabel: 'Ibadah',
    bg: 'bg-pastel-green',
    text: 'text-pastel-green-text',
    barColor: 'bg-emerald-500',
  },
  {
    id: 'puasa',
    label: 'Puasa & Latihan Sahur',
    shortLabel: 'Puasa',
    bg: 'bg-pastel-yellow',
    text: 'text-pastel-yellow-text',
    barColor: 'bg-amber-500',
  },
  {
    id: 'ilmu',
    label: "Al-Qur'an & Ilmu",
    shortLabel: "Qur'an & Ilmu",
    bg: 'bg-pastel-purple',
    text: 'text-pastel-purple-text',
    barColor: 'bg-purple-500',
  },
  {
    id: 'akhlak',
    label: 'Sedekah & Akhlak',
    shortLabel: 'Akhlak',
    bg: 'bg-pastel-orange',
    text: 'text-pastel-orange-text',
    barColor: 'bg-orange-500',
  },
  {
    id: 'kesehatan',
    label: 'Kesehatan & Fisik',
    shortLabel: 'Fisik',
    bg: 'bg-pastel-cyan',
    text: 'text-pastel-cyan-text',
    barColor: 'bg-cyan-500',
  },
];

export const CATEGORY_MAP: Record<RamadhanCategory, RamadhanCategoryMeta> =
  RAMADHAN_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.id] = cat;
      return acc;
    },
    {} as Record<RamadhanCategory, RamadhanCategoryMeta>
  );

export const DEFAULT_RAMADHAN_TASKS: RamadhanTask[] = [
  // Ibadah
  {
    id: 'sholat_5_waktu',
    title: 'Sholat 5 waktu tepat waktu',
    hint: 'Utamakan di awal waktu, lebih baik berjamaah',
    category: 'ibadah',
    xp: 25,
    icon: 'clock',
  },
  {
    id: 'sholat_malam',
    title: 'Sholat malam / Tahajud',
    hint: 'Minimal 2 rakaat ringan + witir 1 rakaat',
    category: 'ibadah',
    xp: 25,
    icon: 'moon',
  },
  {
    id: 'sholat_dhuha',
    title: 'Sholat Dhuha',
    hint: '2–4 rakaat pembuka keberkahan pagi',
    category: 'ibadah',
    xp: 15,
    icon: 'sun',
  },
  {
    id: 'dzikir_pagi_petang',
    title: 'Dzikir pagi & petang',
    hint: 'Benteng hati dan ketenangan sepanjang hari',
    category: 'ibadah',
    xp: 15,
    icon: 'sparkles',
  },

  // Puasa
  {
    id: 'puasa_sunnah',
    title: 'Puasa sunnah hari ini',
    hint: "Senin–Kamis, Ayyamul Bidh, atau puasa Sya'ban",
    category: 'puasa',
    xp: 35,
    icon: 'flame',
  },
  {
    id: 'latihan_tahan_hawa',
    title: 'Latihan sahur & jaga lisan',
    hint: 'Hindari ghibah, keluh kesah, dan sia-sia',
    category: 'puasa',
    xp: 10,
    icon: 'shield',
  },

  // Al-Qur'an & Ilmu
  {
    id: 'murajaah_quran',
    title: "Tilawah / Murajaah Al-Qur'an",
    hint: 'Minimal 1 halaman atau mengulang hafalan surat pendek',
    category: 'ilmu',
    xp: 25,
    icon: 'bookOpen',
  },
  {
    id: 'baca_buku',
    title: 'Membaca buku Islami / tafsir',
    hint: '10–15 menit menambah wawasan bermanfaat',
    category: 'ilmu',
    xp: 15,
    icon: 'library',
  },
  {
    id: 'simak_kajian',
    title: 'Menyimak kajian ilmu',
    hint: 'Tonton atau dengarkan 1 nasihat agama hari ini',
    category: 'ilmu',
    xp: 15,
    icon: 'tv',
  },

  // Akhlak & Sosial
  {
    id: 'sedekah',
    title: 'Sedekah / berbagi kebaikan',
    hint: 'Sekecil apa pun, ikhlas karena Allah',
    category: 'akhlak',
    xp: 20,
    icon: 'heartHandshake',
  },
  {
    id: 'silaturahmi',
    title: 'Mendoakan orang tua & silaturahmi',
    hint: 'Sapa keluarga atau bantu sesama yang membutuhkan',
    category: 'akhlak',
    xp: 15,
    icon: 'users',
  },
  {
    id: 'kendali_amarah',
    title: 'Menahan amarah & banyak istighfar',
    hint: 'Minimal 100x istighfar dan tebar senyum',
    category: 'akhlak',
    xp: 15,
    icon: 'smile',
  },

  // Kesehatan & Fisik
  {
    id: 'olahraga',
    title: 'Olahraga ringan (20–30 menit)',
    hint: 'Jalan kaki, stretching, atau senam agar bugar saat puasa',
    category: 'kesehatan',
    xp: 15,
    icon: 'activity',
  },
  {
    id: 'tidur_teratur',
    title: 'Tidur lebih awal & cukup air putih',
    hint: 'Siapkan tenaga agar mudah bangun tahajud dan sahur',
    category: 'kesehatan',
    xp: 10,
    icon: 'bedDouble',
  },
];

export const RAMADHAN_LEVELS: RamadhanLevel[] = [
  {
    level: 1,
    name: 'Pemula',
    arabic: 'المبتدئ',
    minXp: 0,
    badgeColor: 'from-slate-400 to-slate-600',
    desc: 'Langkah awal menata niat dan rutinitas kebaikan.',
  },
  {
    level: 2,
    name: 'Pencari Ilmu',
    arabic: 'طالب العلم',
    minXp: 150,
    badgeColor: 'from-sky-400 to-blue-600',
    desc: 'Mulai membangun kebiasaan belajar dan tilawah harian.',
  },
  {
    level: 3,
    name: 'Penjaga Ibadah',
    arabic: 'الحافظ للعبادة',
    minXp: 400,
    badgeColor: 'from-emerald-400 to-green-600',
    desc: 'Sholat, dzikir, dan ibadah sunnah semakin terjaga.',
  },
  {
    level: 4,
    name: 'Pejuang Fajar',
    arabic: 'مجاهد الفجر',
    minXp: 800,
    badgeColor: 'from-teal-400 to-emerald-700',
    desc: 'Kuat bangun malam, berpuasa sunnah, dan disiplin fisik.',
  },
  {
    level: 5,
    name: 'Penghuni Majelis',
    arabic: 'أهل المجلس',
    minXp: 1350,
    badgeColor: 'from-purple-400 to-indigo-600',
    desc: 'Konsisten memadukan ilmu, amal, dan akhlak mulia.',
  },
  {
    level: 6,
    name: "Sahabat Qur'an",
    arabic: 'صاحب القرآن',
    minXp: 2100,
    badgeColor: 'from-amber-400 to-orange-600',
    desc: "Dekat dengan Al-Qur'an, sedekah, dan hati yang tenang.",
  },
  {
    level: 7,
    name: 'Bintang Ramadhan',
    arabic: 'نجم رمضان',
    minXp: 3000,
    badgeColor: 'from-yellow-300 via-amber-500 to-emerald-600',
    desc: 'Siap lahir dan batin menyambut bulan penuh keberkahan!',
  },
];

export const STORAGE_KEY = 'iqra_road_to_ramadhan_v1';
