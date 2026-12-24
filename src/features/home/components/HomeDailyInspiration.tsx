'use client';

import * as React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Copy, Share2, Check, Moon, Sun, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { HadithDailyCard } from '@/features/hadith/components/HadithDailyCard';
import {
  resolveDailyInspiration,
  getLocalDateKey,
  type DailyInspirationPayload,
  type ResolvedDailyInspiration,
  type InspirationTone,
} from '../services/dailyInspirationService';
import {
  MosqueDomeMoonStarsIcon,
  QuranRehalAnimated,
  CrescentStarsMark,
} from './HomeIslamicOrnaments';
import { cn } from '@/lib/utils';

const TONE_STYLES: Record<
  InspirationTone,
  {
    bannerBg: string;
    bannerBorder: string;
    accentText: string;
    chipClass: string;
    watermarkText: string;
  }
> = {
  emerald: {
    bannerBg: 'bg-pastel-green/70 dark:bg-pastel-green/25',
    bannerBorder: 'border-primary/25',
    accentText: 'text-primary-text',
    chipClass: 'bg-pastel-green text-pastel-green-text border-primary/20',
    watermarkText: 'text-primary/15 dark:text-primary/20',
  },
  yellow: {
    bannerBg: 'bg-pastel-yellow/80 dark:bg-pastel-yellow/25',
    bannerBorder: 'border-warning/30',
    accentText: 'text-pastel-yellow-text',
    chipClass: 'bg-pastel-yellow text-pastel-yellow-text border-warning/25',
    watermarkText: 'text-warning/20 dark:text-warning/25',
  },
  purple: {
    bannerBg: 'bg-pastel-purple/80 dark:bg-pastel-purple/25',
    bannerBorder: 'border-purple-400/30',
    accentText: 'text-pastel-purple-text',
    chipClass: 'bg-pastel-purple text-pastel-purple-text border-purple-400/25',
    watermarkText: 'text-purple-500/15 dark:text-purple-300/20',
  },
  cyan: {
    bannerBg: 'bg-pastel-cyan/80 dark:bg-pastel-cyan/25',
    bannerBorder: 'border-cyan-400/30',
    accentText: 'text-pastel-cyan-text',
    chipClass: 'bg-pastel-cyan text-pastel-cyan-text border-cyan-400/25',
    watermarkText: 'text-cyan-600/15 dark:text-cyan-300/20',
  },
  orange: {
    bannerBg: 'bg-pastel-orange/80 dark:bg-pastel-orange/25',
    bannerBorder: 'border-orange-400/30',
    accentText: 'text-pastel-orange-text',
    chipClass: 'bg-pastel-orange text-pastel-orange-text border-orange-400/25',
    watermarkText: 'text-orange-500/15 dark:text-orange-300/20',
  },
};

export function HomeDailyInspiration() {
  const [data, setData] = React.useState<DailyInspirationPayload | null>(null);
  const [resolved, setResolved] = React.useState<ResolvedDailyInspiration | null>(null);
  const [copiedVerse, setCopiedVerse] = React.useState(false);

  // Ambil dataset ringkas dari /data/home/daily-inspiration.json (di-cache offline oleh SW)
  React.useEffect(() => {
    let active = true;

    fetch('/data/home/daily-inspiration.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<DailyInspirationPayload>;
      })
      .then((payload) => {
        if (!active) return;
        setData(payload);
        setResolved(resolveDailyInspiration(payload, new Date()));
      })
      .catch((err) => {
        console.warn('Gagal memuat inspirasi harian:', err);
      });

    return () => {
      active = false;
    };
  }, []);

  // Otomatis perbarui jika pengguna membuka kembali aplikasi di hari yang baru
  React.useEffect(() => {
    if (!data) return;

    const refreshIfNewDay = () => {
      const now = new Date();
      const currentKey = getLocalDateKey(now);
      if (!resolved || resolved.dateKey !== currentKey) {
        setResolved(resolveDailyInspiration(data, now));
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshIfNewDay();
      }
    };

    // Cek pergantian hari saat tengah malam lokal tanpa timer berat
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      5
    );
    const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - now.getTime());
    const midnightTimeout = setTimeout(refreshIfNewDay, msUntilMidnight);

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      clearTimeout(midnightTimeout);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [data, resolved]);

  const handleCopyVerse = () => {
    if (!resolved) return;
    const { verse } = resolved;
    const text = `${verse.arabic}\n\n"${verse.translation}"\n\n(QS. ${verse.surahName}: ${verse.ayahNumber} — Mushaf Standar Kemenag RI)`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedVerse(true);
        setTimeout(() => setCopiedVerse(false), 2000);
      });
    }
  };

  const handleShareVerse = async () => {
    if (!resolved) return;
    const { verse } = resolved;
    const text = `${verse.arabic}\n\n"${verse.translation}"\n\n(QS. ${verse.surahName}: ${verse.ayahNumber} — Mushaf Standar Kemenag RI)`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `QS. ${verse.surahName}: ${verse.ayahNumber}`,
          text,
          url: window.location.origin + `/quran/${verse.surahNumber}/`,
        });
      } catch {}
    } else {
      handleCopyVerse();
    }
  };

  if (!resolved) {
    return (
      <div className="space-y-4">
        <Card className="p-5 sm:p-6 bg-surface border-border shadow-card">
          <div className="animate-shimmer-wave rounded-card h-44" />
        </Card>
        <Card className="p-5 sm:p-6 bg-surface border-border shadow-card">
          <div className="animate-shimmer-wave rounded-card h-48" />
        </Card>
      </div>
    );
  }

  const { theme, hijri, verse, hadith } = resolved;
  const tone = TONE_STYLES[theme.tone];

  return (
    <div className="space-y-4">
      {/* Banner Tema Hari Besar / Bulan Istimewa (Muncul otomatis saat Rajab, Sya'ban, Ramadhan, Syawal, Dzulqa'dah, Dzulhijjah, Muharram, Jum'at, dll.) */}
      {theme.isSpecial && (
        <div
          className={cn(
            'relative overflow-hidden rounded-card border p-3.5 sm:p-4 flex items-center justify-between gap-3 shadow-subtle animate-scale-in',
            tone.bannerBg,
            tone.bannerBorder
          )}
        >
          <div className="relative z-10 flex items-center gap-3 min-w-0 flex-1">
            <div
              className={cn(
                'w-10 h-10 rounded-full bg-surface/80 dark:bg-surface/40 border border-white/60 dark:border-white/10 flex items-center justify-center flex-shrink-0 shadow-subtle',
                tone.accentText
              )}
            >
              {theme.icon === 'crescent' ? (
                <CrescentStarsMark size={26} />
              ) : theme.icon === 'sun' ? (
                <Sun className="w-5 h-5 animate-crescent-sway" />
              ) : theme.icon === 'star' ? (
                <Sparkles className="w-5 h-5 animate-star-twinkle" />
              ) : (
                <BookOpen className="w-5 h-5" />
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={cn('text-xs sm:text-sm font-extrabold tracking-tight', tone.accentText)}>
                  {theme.label}
                </span>
                <span
                  className={cn(
                    'text-[10px] font-extrabold px-2 py-0.5 rounded-pill border bg-surface/75 dark:bg-surface/30',
                    tone.accentText,
                    tone.bannerBorder
                  )}
                >
                  {hijri.formatted}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-text-secondary mt-0.5 leading-snug">
                {theme.subtitle}
              </p>
            </div>
          </div>
          {/* Kubah Masjid Bulan & Bintang (Berwarna & Beranimasi) */}
          <MosqueDomeMoonStarsIcon
            width={92}
            className="w-[68px] sm:w-[92px] h-auto flex-shrink-0 -my-1 -mr-1"
          />
        </div>
      )}

      {/* Ayat Al-Qur'an Hari Ini */}
      <Card className="relative overflow-hidden p-5 sm:p-6 space-y-4 bg-surface border-border shadow-card">
        <div className="relative z-10 flex items-center justify-between gap-3 border-b border-border pb-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-pastel-yellow text-warning flex items-center justify-center shadow-subtle shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-xs font-extrabold text-warning uppercase tracking-wider truncate">
                QS. {verse.surahName} : {verse.ayahNumber}
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {theme.isSpecial && (
                <span
                  className={cn(
                    'text-[10px] font-bold py-0.5 px-2.5 rounded-pill border inline-flex items-center gap-1',
                    tone.chipClass
                  )}
                >
                  <Moon className="w-2.5 h-2.5" />
                  <span>{theme.badgeText}</span>
                </span>
              )}
              <Chip variant="pastel-green" className="text-[10px] py-0.5 px-2.5 font-bold">
                Al-Qur&apos;an
              </Chip>
            </div>
          </div>
          {/* Al-Qur'an Terbuka di Atas Rehal (Berwarna & Beranimasi) */}
          <div className="shrink-0 flex items-center justify-center -my-1.5">
            <QuranRehalAnimated width={82} className="w-[64px] sm:w-[82px] h-auto" />
          </div>
        </div>

        <p
          dir="rtl"
          className="relative z-10 font-arabic text-xl sm:text-2xl md:text-[26px] text-right leading-[2.3] tracking-wide text-text-primary select-text font-medium"
        >
          {verse.arabic}
        </p>

        <p className="relative z-10 text-xs sm:text-sm text-text-secondary italic leading-relaxed select-text">
          &ldquo;{verse.translation}&rdquo;
        </p>

        <div className="relative z-10 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-border">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopyVerse}
              className="min-h-[40px] px-2.5 rounded-button text-xs font-semibold flex items-center gap-1.5 text-text-secondary hover:text-text-primary hover:bg-surface-alt active:scale-95 transition-all"
            >
              {copiedVerse ? (
                <Check className="w-3.5 h-3.5 text-success" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedVerse ? 'Tersalin' : 'Salin'}</span>
            </button>

            <button
              type="button"
              onClick={handleShareVerse}
              className="min-h-[40px] px-2.5 rounded-button text-xs font-semibold flex items-center gap-1.5 text-primary-text hover:bg-surface-alt active:scale-95 transition-all"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Bagikan</span>
            </button>

            <span className="text-[11px] text-text-muted ml-1 hidden sm:inline">
              · Mushaf Standar Kemenag RI
            </span>
          </div>

          <Link href={`/quran/${verse.surahNumber}/#ayah-${verse.ayahNumber}`}>
            <Button variant="ghost" size="sm" className="text-xs font-bold text-primary-text gap-1 group rounded-pill">
              <span>Baca Surah</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </div>
      </Card>

      {/* Hadits Hari Ini (Berganti otomatis setiap hari & selaras tema bulan/hari besar) */}
      <HadithDailyCard hadith={hadith} themeLabel={theme.isSpecial ? theme.badgeText : undefined} />
    </div>
  );
}
