import type * as React from 'react';
import Link from 'next/link';
import { ArrowRight, NotebookPen } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { InstallPrompt } from '@/components/ui/InstallPrompt';
import { LastReadCard } from '@/features/home/components/LastReadCard';
import { HomePrayerCard } from '@/features/home/components/HomePrayerCard';
import { HomeGreeting } from '@/features/home/components/HomeGreeting';
import { HomeDailyInspiration } from '@/features/home/components/HomeDailyInspiration';
import {
  MihrabArchSilhouette,
  FloatingCrescentStars,
  RoadToRamadhanIcon,
  HajjUmrahQuickIcon,
  ZakatQuickIcon,
} from '@/features/home/components/HomeIslamicOrnaments';
import {
  QuranIcon,
  KaabaIcon,
  PrayerClockIcon,
  CalendarIcon,
  HadithBookIcon,
  TajwidIcon,
  SirahScrollIcon,
  ProphetsStarIcon,
  MasjidIcon,
  KajianIcon,
} from '@/components/icons/IslamicIcons';

const quickShortcuts: Array<{
  title: string;
  href: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  bg: string;
  badge?: string;
}> = [
  {
    title: 'Road To Ramadhan',
    href: '/road-to-ramadhan/',
    icon: RoadToRamadhanIcon,
    bg: 'bg-pastel-yellow ring-2 ring-warning/40',
    badge: 'Baru',
  },
  {
    title: 'Haji & Umrah',
    href: '/haji-umrah/',
    icon: HajjUmrahQuickIcon,
    bg: 'bg-pastel-cyan ring-1 ring-primary/30',
    badge: 'Baru',
  },
  {
    title: 'Kalkulator Zakat',
    href: '/zakat/',
    icon: ZakatQuickIcon,
    bg: 'bg-pastel-green ring-1 ring-primary/30',
    badge: 'Baru',
  },
  {
    title: "Al-Qur'an",
    href: '/quran/',
    icon: QuranIcon,
    bg: 'bg-pastel-green',
  },
  {
    title: 'Catatan',
    href: '/catatan/',
    icon: NotebookPen,
    bg: 'bg-pastel-blue',
  },
  {
    title: 'Jadwal Sholat',
    href: '/sholat/',
    icon: PrayerClockIcon,
    bg: 'bg-pastel-blue',
  },
  {
    title: 'Arah Kiblat',
    href: '/kiblat/',
    icon: KaabaIcon,
    bg: 'bg-pastel-cyan',
  },
  {
    title: 'Kalender',
    href: '/kalender/',
    icon: CalendarIcon,
    bg: 'bg-pastel-yellow',
  },
  {
    title: 'Hadits',
    href: '/hadits/',
    icon: HadithBookIcon,
    bg: 'bg-pastel-purple',
  },
  {
    title: 'Tajwid',
    href: '/tajwid/',
    icon: TajwidIcon,
    bg: 'bg-pastel-green',
  },
  {
    title: 'Sirah',
    href: '/sirah/',
    icon: SirahScrollIcon,
    bg: 'bg-pastel-orange',
  },
  {
    title: '25 Nabi',
    href: '/kisah-nabi/',
    icon: ProphetsStarIcon,
    bg: 'bg-pastel-pink',
  },
];

const features = [
  {
    title: "Al-Qur'an 30 Juz",
    desc: '114 Surah, audio tilawah & tafsir ringkas Kemenag RI',
    href: '/quran/',
    icon: QuranIcon,
    badge: 'Lengkap',
    bg: 'bg-pastel-green',
  },
  {
    title: 'Catatan & Murid',
    desc: 'Riwayat pembelajaran diri & santri, target & evaluasi',
    href: '/catatan/',
    icon: NotebookPen,
    badge: 'Baru',
    bg: 'bg-pastel-blue',
  },
  {
    title: 'Jadwal Sholat',
    desc: 'Hitung mundur real-time & hisab Kemenag RI',
    href: '/sholat/',
    icon: PrayerClockIcon,
    badge: 'Presisi',
    bg: 'bg-pastel-blue',
  },
  {
    title: 'Arah Kiblat',
    desc: 'Kompas dinamis akurat hadap Ka\'bah di Makkah',
    href: '/kiblat/',
    icon: KaabaIcon,
    badge: 'Sensor HP',
    bg: 'bg-pastel-cyan',
  },
  {
    title: 'Kalender Hijriah',
    desc: 'Penanggalan Umm al-Qura & jadwal puasa sunnah',
    href: '/kalender/',
    icon: CalendarIcon,
    badge: 'Puasa',
    bg: 'bg-pastel-yellow',
  },
  {
    title: 'Koleksi Hadits',
    desc: '600+ hadits shahih dari Bukhari & Muslim',
    href: '/hadits/',
    icon: HadithBookIcon,
    badge: 'Shahihain',
    bg: 'bg-pastel-purple',
  },
  {
    title: 'Belajar Tajwid',
    desc: '5 Level materi bertahap & kuis interaktif',
    href: '/tajwid/',
    icon: TajwidIcon,
    badge: '5 Level',
    bg: 'bg-pastel-green',
  },
  {
    title: 'Sirah Nabawiyyah',
    desc: 'Kronologi 17 bab perjalanan Rasulullah ﷺ',
    href: '/sirah/',
    icon: SirahScrollIcon,
    badge: '17 Bab',
    bg: 'bg-pastel-orange',
  },
  {
    title: 'Kisah 25 Nabi',
    desc: 'Hikmah & rujukan ayat Al-Qur\'an shahih',
    href: '/kisah-nabi/',
    icon: ProphetsStarIcon,
    badge: '25 Kisah',
    bg: 'bg-pastel-pink',
  },
  {
    title: 'Masjid Terdekat',
    desc: 'Peta & rute navigasi tempat ibadah muslim',
    href: '/masjid/',
    icon: MasjidIcon,
    badge: 'Peta',
    bg: 'bg-pastel-blue',
  },
  {
    title: 'Kajian YouTube',
    desc: 'Video ceramah asatidz Ahlussunnah terverifikasi',
    href: '/kajian/',
    icon: KajianIcon,
    badge: 'Streaming',
    bg: 'bg-pastel-orange',
  },
  {
    title: 'Haji & Umrah',
    desc: 'Tata cara manasik urut, rukun, wajib, miqat & doa shahih',
    href: '/haji-umrah/',
    icon: HajjUmrahQuickIcon,
    badge: 'Baru',
    bg: 'bg-pastel-cyan',
  },
  {
    title: 'Kalkulator Zakat',
    desc: 'Hitung zakat penghasilan, maal, emas, usaha, panen & fitrah',
    href: '/zakat/',
    icon: ZakatQuickIcon,
    badge: 'Baru',
    bg: 'bg-pastel-green',
  },
];

export default function HomePage() {
  return (
    <div className="relative space-y-6 sm:space-y-7 pb-6 overflow-x-hidden max-w-full">
      {/* Ornamen Latar Islami Berwarna & Orb Halus (100% GPU transform, bebas wobble horizontal) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden>
        <div className="absolute -top-14 -right-12 w-72 h-72 bg-pastel-green opacity-55 organic-blob animate-orb-drift" />
        <div className="absolute top-96 -left-16 w-64 h-64 bg-pastel-yellow opacity-45 organic-blob animate-orb-drift delay-200" />
        <div className="absolute top-[980px] -right-16 w-64 h-64 bg-pastel-cyan opacity-40 organic-blob animate-orb-drift delay-120" />
        <MihrabArchSilhouette
          size={170}
          className="absolute -top-6 -right-4 opacity-55"
        />
        <FloatingCrescentStars
          size={152}
          className="absolute top-[520px] -left-10 opacity-45"
        />
      </div>

      {/* ── 1. Sapaan & Salam Bersih (Dinamis Tamu / Akun Google) ────── */}
      <div className="animate-fade-in-up">
        <HomeGreeting />
      </div>

      {/* ── 2. Hero Card: Jadwal Sholat Berikutnya (Lime Gradient) ───── */}
      <div className="animate-fade-in-up delay-40">
        <HomePrayerCard />
      </div>

      {/* ── 3. Quick Actions: Baris Ikon Pastel (Scroll-Snap Horizontal) ─ */}
      <div className="animate-fade-in-up delay-80">
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2 className="text-sm font-extrabold text-text-primary tracking-tight">
            Akses Cepat
          </h2>
          <span className="text-[11px] text-text-muted font-medium">Geser untuk fitur lainnya →</span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pt-2 pb-1 snap-x snap-mandatory overscroll-x-contain touch-pan-x">
          {quickShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="relative snap-start flex-shrink-0 flex flex-col items-center justify-start w-[80px] p-2 rounded-card bg-surface border border-border hover:border-primary/40 transition-all duration-150 active:scale-95 group shadow-card"
              >
                {item.badge && (
                  <span className="absolute -top-1 right-1 text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-pill bg-amber-400 text-[#0D3B13] shadow-subtle leading-none z-10">
                    {item.badge}
                  </span>
                )}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shadow-subtle border border-black/5 dark:border-white/10 ${item.bg}`}
                >
                  <Icon size={30} className="w-7.5 h-7.5 transition-transform duration-200 group-hover:scale-110" />
                </div>
                <span className="text-[10.5px] font-bold text-text-primary group-hover:text-primary-text transition-colors mt-1.5 text-center leading-tight line-clamp-2 min-h-[1.6rem] w-full flex items-center justify-center">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── 4. Lanjutkan Membaca Terakhir (IndexedDB) ─────────────────── */}
      <div className="animate-fade-in-up delay-120">
        <LastReadCard />
      </div>

      {/* ── 5. Katalog 10 Fitur Utama (Fresh Rounded Cards) ─────────── */}
      <div className="animate-fade-in-up delay-160">
        <SectionHeader
          title="Layanan &amp; Fitur Lengkap"
          subtitle="Pilih panduan ibadah atau modul syar'i yang ingin Anda pelajari"
          accent
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group block select-none"
              >
                <Card
                  hoverable
                  className="h-full flex flex-col justify-between p-4 bg-surface border border-border hover:border-primary/40 transition-all duration-200 shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      {/* Circular icon with pastel background & realistic Islamic icon */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shadow-subtle border border-black/5 dark:border-white/10 ${item.bg}`}
                      >
                        <Icon size={28} className="w-7 h-7 transition-transform duration-200 group-hover:scale-110" />
                      </div>
                      <span className="text-[10px] font-extrabold text-text-secondary bg-surface-alt px-2 py-0.5 rounded-pill border border-border">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-text-primary group-hover:text-primary-text transition-colors duration-150 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-text-secondary mt-1 leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-primary-text">Buka</span>
                    <ArrowRight className="w-3.5 h-3.5 text-primary-text group-hover:translate-x-1 transition-transform duration-150" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── 6. Inspirasi Firman & Sabda Hari Ini (Dinamis Harian & Musiman Hijriah) ─ */}
      <div className="animate-fade-in-up delay-200">
        <SectionHeader
          title="Inspirasi Hari Ini"
          subtitle="Renungan firman Allah &amp; hadits shahih — berganti setiap hari sesuai kalender Hijriah"
          accent
        />
        <HomeDailyInspiration />
      </div>

      {/* ── 8. Install PWA Prompt ────────────────────────────────────── */}
      <div className="animate-fade-in-up delay-240">
        <InstallPrompt />
      </div>
    </div>
  );
}
