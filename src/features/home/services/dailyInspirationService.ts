import type { HadithItem } from '@/features/hadith/types';
import { getHijriDetails, getEventsForHijri } from '@/features/calendar/calendarService';
import type { HijriDetails } from '@/features/calendar/types';

export interface DailyVerseItem {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  arabic: string;
  translation: string;
}

export interface DailyInspirationPayload {
  verses: Record<string, DailyVerseItem>;
  hadiths: Record<string, HadithItem>;
  generalVerseIds: string[];
  generalHadithIds: string[];
}

export type InspirationTone = 'emerald' | 'yellow' | 'purple' | 'cyan' | 'orange';

export interface DailyInspirationTheme {
  label: string;
  subtitle: string;
  badgeText: string;
  icon: 'crescent' | 'star' | 'sun' | 'book';
  tone: InspirationTone;
  isSpecial: boolean;
}

export interface ResolvedDailyInspiration {
  dateKey: string;
  hijri: HijriDetails;
  theme: DailyInspirationTheme;
  verse: DailyVerseItem;
  hadith: HadithItem;
}

interface ThemePool {
  label: string;
  subtitle: string;
  badgeText: string;
  icon: 'crescent' | 'star' | 'sun' | 'book';
  tone: InspirationTone;
  verseIds: string[];
  hadithIds: string[];
}

const EVENT_POOLS: Record<string, ThemePool> = {
  '1-1': {
    label: 'Tahun Baru Islam 1 Muharram',
    subtitle: 'Momentum hijrah menuju hati yang lebih ikhlas dan amal yang lebih baik',
    badgeText: 'Hari Besar Islam',
    icon: 'crescent',
    tone: 'emerald',
    verseIds: ['9-40', '9-36'],
    hadithIds: ['bukhari-52', 'bukhari-1'],
  },
  '1-9': {
    label: "Hari Tasu'a (9 Muharram)",
    subtitle: 'Disunnahkan berpuasa mendampingi puasa Asyura di bulan mulia',
    badgeText: 'Sunnah Muharram',
    icon: 'crescent',
    tone: 'purple',
    verseIds: ['2-183', '9-36'],
    hadithIds: ['bukhari-37', 'bukhari-40'],
  },
  '1-10': {
    label: 'Hari Asyura (10 Muharram)',
    subtitle: 'Hari bersejarah penuh ampunan — dianjurkan berpuasa sunnah',
    badgeText: 'Hari Istimewa',
    icon: 'crescent',
    tone: 'purple',
    verseIds: ['14-7', '2-183'],
    hadithIds: ['bukhari-37', 'bukhari-40'],
  },
  '3-12': {
    label: 'Maulid Nabi Muhammad ﷺ',
    subtitle: 'Meneladani akhlak mulia dan memperbanyak shalawat kepada Rasulullah ﷺ',
    badgeText: 'Hari Besar Islam',
    icon: 'star',
    tone: 'emerald',
    verseIds: ['21-107', '33-21', '33-56'],
    hadithIds: ['bukhari-14', 'bukhari-13'],
  },
  '7-27': {
    label: "Isra Mi'raj Nabi Muhammad ﷺ",
    subtitle: 'Perjalanan agung menjemput perintah sholat lima waktu bagi umat Islam',
    badgeText: 'Hari Besar Islam',
    icon: 'star',
    tone: 'purple',
    verseIds: ['17-1', '20-14', '29-45'],
    hadithIds: ['bukhari-7', 'muslim-21'],
  },
  '8-15': {
    label: "Malam Nisfu Sya'ban",
    subtitle: 'Saat terbaik memperbanyak istighfar dan mempersiapkan diri menyambut Ramadhan',
    badgeText: 'Malam Istimewa',
    icon: 'crescent',
    tone: 'cyan',
    verseIds: ['39-53', '66-8'],
    hadithIds: ['bukhari-40', 'bukhari-41'],
  },
  '9-1': {
    label: 'Marhaban Ya Ramadhan',
    subtitle: 'Awal bulan suci penuh rahmat, ampunan, dan keberkahan Al-Qur’an',
    badgeText: 'Awal Ramadhan',
    icon: 'crescent',
    tone: 'yellow',
    verseIds: ['2-183', '2-185'],
    hadithIds: ['bukhari-37', 'bukhari-36'],
  },
  '9-17': {
    label: "Nuzulul Qur'an",
    subtitle: 'Memperingati turunnya Al-Qur’an sebagai petunjuk hidup bagi seluruh manusia',
    badgeText: 'Hari Istimewa',
    icon: 'star',
    tone: 'yellow',
    verseIds: ['2-185', '97-1', '97-3'],
    hadithIds: ['bukhari-5', 'bukhari-34'],
  },
  '10-1': {
    label: 'Hari Raya Idul Fitri 1 Syawal',
    subtitle: 'Taqabbalallahu minna wa minkum — hari kemenangan dan saling memaafkan',
    badgeText: 'Hari Raya',
    icon: 'star',
    tone: 'emerald',
    verseIds: ['42-40', '3-134'],
    hadithIds: ['bukhari-11', 'muslim-55'],
  },
  '10-2': {
    label: 'Idul Fitri & Silaturahmi',
    subtitle: 'Menjaga keberkahan Ramadhan dengan saling memaafkan dan menyambung kasih',
    badgeText: 'Hari Raya',
    icon: 'star',
    tone: 'emerald',
    verseIds: ['3-134', '42-40'],
    hadithIds: ['muslim-55', 'bukhari-12'],
  },
  '12-8': {
    label: 'Hari Tarwiyah (8 Dzulhijjah)',
    subtitle: 'Sepuluh hari terbaik dalam setahun — perbanyak dzikir, takbir, dan amal shalih',
    badgeText: 'Hari Istimewa',
    icon: 'crescent',
    tone: 'orange',
    verseIds: ['22-27', '89-2'],
    hadithIds: ['bukhari-25', 'muslim-22'],
  },
  '12-9': {
    label: 'Hari Arafah (9 Dzulhijjah)',
    subtitle: 'Puncak ibadah haji — sangat dianjurkan berpuasa Arafah bagi yang tidak berhaji',
    badgeText: 'Hari Agung',
    icon: 'star',
    tone: 'orange',
    verseIds: ['22-27', '89-2', '2-197'],
    hadithIds: ['bukhari-25', 'bukhari-40'],
  },
  '12-10': {
    label: 'Hari Raya Idul Adha (10 Dzulhijjah)',
    subtitle: 'Meneladani keikhlasan dan ketakwaan Nabi Ibrahim AS serta Nabi Ismail AS',
    badgeText: 'Hari Raya',
    icon: 'star',
    tone: 'orange',
    verseIds: ['22-37', '22-27'],
    hadithIds: ['bukhari-25', 'bukhari-11'],
  },
  '12-11': {
    label: 'Hari Tasyrik ke-1 (11 Dzulhijjah)',
    subtitle: 'Hari makan, minum, memperbanyak dzikir, dan bersyukur atas nikmat Allah',
    badgeText: 'Hari Tasyrik',
    icon: 'sun',
    tone: 'orange',
    verseIds: ['22-37', '14-7'],
    hadithIds: ['bukhari-11', 'muslim-55'],
  },
  '12-12': {
    label: 'Hari Tasyrik ke-2 (12 Dzulhijjah)',
    subtitle: 'Hari penuh syukur, takbir, dan berbagi keberkahan kepada sesama',
    badgeText: 'Hari Tasyrik',
    icon: 'sun',
    tone: 'orange',
    verseIds: ['22-37', '2-152'],
    hadithIds: ['muslim-55', 'bukhari-11'],
  },
  '12-13': {
    label: 'Hari Tasyrik ke-3 (13 Dzulhijjah)',
    subtitle: 'Penutup rangkaian hari Tasyrik — mari jaga dzikir dan amal kebajikan',
    badgeText: 'Hari Tasyrik',
    icon: 'sun',
    tone: 'orange',
    verseIds: ['22-37', '2-197'],
    hadithIds: ['bukhari-41', 'bukhari-25'],
  },
};

const SPECIAL_MONTH_POOLS: Record<number, ThemePool> = {
  1: {
    label: 'Bulan Muharram',
    subtitle: 'Salah satu dari empat bulan haram — saat terbaik memperbanyak amal dan hijrah hati',
    badgeText: 'Bulan Haram',
    icon: 'crescent',
    tone: 'emerald',
    verseIds: ['9-36', '9-40', '5-2', '2-153'],
    hadithIds: ['bukhari-1', 'bukhari-52', 'bukhari-40', 'bukhari-37'],
  },
  3: {
    label: "Bulan Rabi'ul Awwal",
    subtitle: 'Bulan kelahiran Rasulullah ﷺ — perbanyak shalawat dan teladani akhlak beliau',
    badgeText: 'Bulan Mulia',
    icon: 'star',
    tone: 'emerald',
    verseIds: ['21-107', '33-21', '33-56', '3-159'],
    hadithIds: ['bukhari-13', 'bukhari-14', 'muslim-61', 'bukhari-67'],
  },
  7: {
    label: 'Bulan Rajab',
    subtitle: 'Salah satu dari empat bulan haram yang dimuliakan — jaga sholat dan perbanyak kebaikan',
    badgeText: 'Bulan Haram',
    icon: 'crescent',
    tone: 'purple',
    verseIds: ['9-36', '17-1', '20-14', '29-45', '2-45'],
    hadithIds: ['bukhari-7', 'muslim-21', 'bukhari-55', 'bukhari-40', 'bukhari-1'],
  },
  8: {
    label: "Bulan Sya'ban",
    subtitle: 'Bulan persiapan ruhani menuju Ramadhan — perbanyak taubat, doa, dan puasa sunnah',
    badgeText: 'Menuju Ramadhan',
    icon: 'crescent',
    tone: 'cyan',
    verseIds: ['39-53', '66-8', '33-56', '2-186'],
    hadithIds: ['bukhari-41', 'bukhari-40', 'muslim-48', 'bukhari-37'],
  },
  9: {
    label: 'Bulan Suci Ramadhan',
    subtitle: 'Bulan diturunkannya Al-Qur’an, bulan puasa, tarawih, dan dilipatgandakannya pahala',
    badgeText: 'Bulan Ramadhan',
    icon: 'crescent',
    tone: 'yellow',
    verseIds: ['2-185', '2-183', '97-1', '97-3', '2-186'],
    hadithIds: ['bukhari-5', 'bukhari-36', 'bukhari-37', 'bukhari-34'],
  },
  10: {
    label: 'Bulan Syawal',
    subtitle: 'Bulan peningkatan amal — jaga keistiqamahan ibadah dan sunnah 6 hari puasa Syawal',
    badgeText: 'Bulan Syawal',
    icon: 'star',
    tone: 'emerald',
    verseIds: ['3-133', '3-134', '42-40', '16-97'],
    hadithIds: ['bukhari-41', 'bukhari-40', 'bukhari-11', 'muslim-55'],
  },
  11: {
    label: "Bulan Dzulqa'dah",
    subtitle: 'Bulan haram pertama di musim haji — jaga kehormatan ibadah dan sucikan niat',
    badgeText: 'Bulan Haram',
    icon: 'crescent',
    tone: 'cyan',
    verseIds: ['9-36', '5-2', '2-197', '2-152'],
    hadithIds: ['bukhari-25', 'muslim-20', 'bukhari-40', 'bukhari-10'],
  },
  12: {
    label: 'Bulan Dzulhijjah',
    subtitle: 'Bulan haram & pelaksanaan ibadah haji — perbanyak takbir, dzikir, dan amal shalih',
    badgeText: 'Bulan Haram',
    icon: 'star',
    tone: 'orange',
    verseIds: ['89-2', '22-27', '22-37', '2-197', '9-36'],
    hadithIds: ['bukhari-25', 'bukhari-7', 'muslim-22', 'bukhari-11'],
  },
};

const FRIDAY_POOL: ThemePool = {
  label: "Hari Jum'at Penuh Berkah",
  subtitle: 'Sebaik-baik hari — perbanyak shalawat, baca Surah Al-Kahf, dan panjatkan doa terbaik',
  badgeText: "Sayyidul Ayyam",
  icon: 'sun',
  tone: 'emerald',
  verseIds: ['62-9', '62-10', '33-56'],
  hadithIds: ['bukhari-11', 'muslim-55', 'bukhari-41'],
};

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.max(1, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export function getLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function resolveDailyInspiration(
  data: DailyInspirationPayload,
  date: Date = new Date()
): ResolvedDailyInspiration {
  const hijri = getHijriDetails(date);
  const dayOfYear = getDayOfYear(date);
  const dateKey = getLocalDateKey(date);
  const eventKey = `${hijri.month}-${hijri.day}`;

  const pickVerse = (ids: string[], seed: number): DailyVerseItem => {
    const valid = ids.map((id) => data.verses[id]).filter(Boolean);
    if (valid.length > 0) return valid[seed % valid.length];
    return Object.values(data.verses)[0];
  };

  const pickHadith = (ids: string[], seed: number): HadithItem => {
    const valid = ids.map((id) => data.hadiths[id]).filter(Boolean);
    if (valid.length > 0) return valid[seed % valid.length];
    return Object.values(data.hadiths)[0];
  };

  // 1. Prioritas tertinggi: Hari besar / tanggal istimewa Islam
  const eventPool = EVENT_POOLS[eventKey];
  if (eventPool) {
    const events = getEventsForHijri(hijri.day, hijri.month);
    return {
      dateKey,
      hijri,
      theme: {
        label: events[0]?.title || eventPool.label,
        subtitle: eventPool.subtitle,
        badgeText: eventPool.badgeText,
        icon: eventPool.icon,
        tone: eventPool.tone,
        isSpecial: true,
      },
      verse: pickVerse(eventPool.verseIds, 0),
      hadith: pickHadith(eventPool.hadithIds, 0),
    };
  }

  // 2. Prioritas kedua: Bulan istimewa Hijriah (Muharram, Rabi'ul Awwal, Rajab, Sya'ban, Ramadhan, Syawal, Dzulqa'dah, Dzulhijjah)
  const monthPool = SPECIAL_MONTH_POOLS[hijri.month];
  if (monthPool) {
    const isFriday = date.getDay() === 5;
    return {
      dateKey,
      hijri,
      theme: {
        label: isFriday ? `${monthPool.label} · Jum'at` : monthPool.label,
        subtitle: isFriday
          ? `Hari Jum'at penuh berkah di ${monthPool.label} — perbanyak shalawat & amal kebajikan`
          : monthPool.subtitle,
        badgeText: monthPool.badgeText,
        icon: monthPool.icon,
        tone: monthPool.tone,
        isSpecial: true,
      },
      verse: isFriday
        ? pickVerse(FRIDAY_POOL.verseIds, Math.floor(dayOfYear / 7))
        : pickVerse(monthPool.verseIds, hijri.day - 1),
      hadith: pickHadith(monthPool.hadithIds, hijri.day - 1 + hijri.month),
    };
  }

  // 3. Prioritas ketiga: Hari Jum'at di bulan biasa
  if (date.getDay() === 5) {
    const weekSeed = Math.floor(dayOfYear / 7);
    return {
      dateKey,
      hijri,
      theme: {
        label: FRIDAY_POOL.label,
        subtitle: FRIDAY_POOL.subtitle,
        badgeText: FRIDAY_POOL.badgeText,
        icon: FRIDAY_POOL.icon,
        tone: FRIDAY_POOL.tone,
        isSpecial: true,
      },
      verse: pickVerse(FRIDAY_POOL.verseIds, weekSeed),
      hadith: pickHadith(FRIDAY_POOL.hadithIds, weekSeed),
    };
  }

  // 4. Default harian: berganti setiap hari sepanjang tahun
  return {
    dateKey,
    hijri,
    theme: {
      label: 'Renungan Hari Ini',
      subtitle: 'Berganti otomatis setiap hari dari Al-Qur’an Kemenag RI & Shahihain',
      badgeText: hijri.formatted,
      icon: 'book',
      tone: 'emerald',
      isSpecial: false,
    },
    verse: pickVerse(data.generalVerseIds, dayOfYear - 1),
    hadith: pickHadith(data.generalHadithIds, dayOfYear - 1 + date.getMonth()),
  };
}
