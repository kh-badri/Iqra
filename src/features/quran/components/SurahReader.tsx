'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import type { SurahDetail, Ayah } from '../types';
import { SurahHeader } from './SurahHeader';
import { AyahCard } from './AyahCard';
import { AyahActionSheet } from './AyahActionSheet';
import { QuranReaderSettings } from './QuranReaderSettings';
import { db } from '@/lib/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { Toast } from '@/components/ui/Toast';
import {
  useAudioPlayer,
  buildTrackFromSurah,
  fetchSurahDetailCached,
  getCachedSurahDetail,
} from '@/features/audio/store/useAudioPlayer';
import { cn } from '@/lib/utils';

export function SurahReader({ surah: initialSurah }: { surah: SurahDetail }) {
  // Surah aktif yang ditampilkan (bisa berganti tanpa reload halaman agar audio tidak terputus)
  const [surah, setSurah] = React.useState<SurahDetail>(initialSurah);
  const surahNumberRef = React.useRef<number>(initialSurah.number);

  // Pengaturan tampilan
  const [fontSizeArabic, setFontSizeArabic] = React.useState(28);
  const [fontSizeTranslation, setFontSizeTranslation] = React.useState(14);
  const [showTranslation, setShowTranslation] = React.useState(true);
  const [showTransliteration, setShowTransliteration] = React.useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

  // Aksi Ayat & State
  const [selectedAyah, setSelectedAyah] = React.useState<Ayah | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  // Ambil bookmarks dari Dexie IndexedDB
  const bookmarks = useLiveQuery(() => db.bookmarks.where('type').equals('ayah').toArray(), []);

  // Global Audio Player
  const {
    track: currentTrack,
    isPlaying,
    selectedQariId,
    surahTransition,
    playSurah,
    togglePlay,
    cacheSurah,
    switchToSurah,
  } = useAudioPlayer();

  const lastAppliedSeqRef = React.useRef<number>(
    useAudioPlayer.getState().surahTransition?.seq ?? 0
  );

  const isCurrentSurahPlaying =
    currentTrack?.surahNumber === surah.number && isPlaying;

  const prevInitialSurahNumberRef = React.useRef<number>(initialSurah.number);

  // Sinkronkan hanya bila prop initialSurah benar-benar berpindah surah akibat navigasi route biasa
  React.useEffect(() => {
    cacheSurah(initialSurah);
    if (prevInitialSurahNumberRef.current !== initialSurah.number) {
      prevInitialSurahNumberRef.current = initialSurah.number;
      setSurah(initialSurah);
      surahNumberRef.current = initialSurah.number;
    }
  }, [initialSurah, cacheSurah]);

  // Simpan referensi surah aktif saat ini
  React.useEffect(() => {
    surahNumberRef.current = surah.number;
    cacheSurah(surah);
  }, [surah, cacheSurah]);

  // Terapkan perpindahan surah langsung di dalam SurahReader (tanpa fetch index.txt / hard reload)
  // sehingga elemen <audio> tidak pernah terputus saat lanjut otomatis maupun manual sambil memutar
  React.useEffect(() => {
    if (!surahTransition || surahTransition.seq <= lastAppliedSeqRef.current) return;
    lastAppliedSeqRef.current = surahTransition.seq;

    if (surahTransition.fromSurah !== surahNumberRef.current) return;

    const nextSurah = surahTransition.surah;
    setSurah(nextSurah);
    surahNumberRef.current = nextSurah.number;

    if (typeof window !== 'undefined') {
      const targetPath = `/quran/${nextSurah.number}/`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      document.title = `Surah ${nextSurah.nameLatin} (${nextSurah.nameArabic}) - Al-Qur'an Iqra`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [surahTransition]);

  // Tangani tombol Back/Forward browser setelah perpindahan via history.pushState
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const handlePopState = () => {
      const match = window.location.pathname.match(/^\/quran\/(\d+)\/?$/);
      if (!match) return;
      const targetNum = Number(match[1]);
      if (!targetNum || targetNum === surahNumberRef.current) return;

      const applySurah = (loaded: SurahDetail) => {
        if (cancelled) return;
        setSurah(loaded);
        surahNumberRef.current = loaded.number;
        document.title = `Surah ${loaded.nameLatin} (${loaded.nameArabic}) - Al-Qur'an Iqra`;
      };

      const cached = getCachedSurahDetail(targetNum);
      if (cached) {
        applySurah(cached);
      } else {
        fetchSurahDetailCached(targetNum)
          .then(applySurah)
          .catch(() => {});
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      cancelled = true;
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleManualSurahNavigate = (
    targetSurahNumber: number,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    // Abaikan modifier klik (buka tab baru dll.)
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    if (isCurrentSurahPlaying) {
      // Cegah navigasi route penuh agar elemen audio tetap hidup & lanjut putar seketika
      event.preventDefault();
      switchToSurah(surah.number, targetSurahNumber);
    }
  };

  const handleTogglePlayAll = () => {
    if (isCurrentSurahPlaying) {
      togglePlay();
    } else {
      const track = buildTrackFromSurah(surah, selectedQariId, 1);
      playSurah(track, 1);
    }
  };

  const handlePlayAyah = (ayahNum: number) => {
    const track = buildTrackFromSurah(surah, selectedQariId, ayahNum);
    playSurah(track, ayahNum);

    // Simpan ke terakhir dibaca
    db.lastRead.clear().then(() => {
      db.lastRead.add({
        surahNumber: surah.number,
        surahName: surah.nameLatin,
        ayahNumber: ayahNum,
        timestamp: Date.now(),
      });
    });
  };

  // Simpan Terakhir Dibaca otomatis saat halaman dibuka
  React.useEffect(() => {
    const saveLastRead = async () => {
      try {
        await db.lastRead.clear();
        await db.lastRead.add({
          surahNumber: surah.number,
          surahName: surah.nameLatin,
          ayahNumber: 1,
          timestamp: Date.now(),
        });
      } catch (err) {
        console.warn('Gagal menyimpan terakhir dibaca:', err);
      }
    };
    saveLastRead();
  }, [surah]);

  const isAyahBookmarked = (ayahNum: number) => {
    if (!bookmarks) return false;
    const ref = `quran-${surah.number}-${ayahNum}`;
    return bookmarks.some((b) => b.refId === ref);
  };

  const handleToggleBookmark = async () => {
    if (!selectedAyah) return;
    const ref = `quran-${surah.number}-${selectedAyah.numberInSurah}`;
    const existing = bookmarks?.find((b) => b.refId === ref);

    if (existing && existing.id) {
      await db.bookmarks.delete(existing.id);
      setToastMessage(`Bookmark ayat ${selectedAyah.numberInSurah} dihapus.`);
    } else {
      await db.bookmarks.add({
        type: 'ayah',
        refId: ref,
        title: `QS. ${surah.nameLatin}: ${selectedAyah.numberInSurah}`,
        subtitle: selectedAyah.translation,
        extraData: {
          surahNumber: surah.number,
          ayahNumber: selectedAyah.numberInSurah,
          arabic: selectedAyah.arabic,
        },
        createdAt: Date.now(),
      });
      setToastMessage(`Ayat ${selectedAyah.numberInSurah} disimpan ke bookmark.`);
    }
    setTimeout(() => setToastMessage(null), 3000);
    setSelectedAyah(null);
  };

  return (
    <div
      className={cn(
        'max-w-reading mx-auto space-y-6',
        currentTrack ? 'pb-24 sm:pb-20' : 'pb-4'
      )}
    >
      {/* Toast notifikasi */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50">
          <Toast
            type="success"
            message={toastMessage}
            onClose={() => setToastMessage(null)}
          />
        </div>
      )}

      {/* Header Surah */}
      <SurahHeader
        surah={surah}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isPlaying={isCurrentSurahPlaying}
        onTogglePlayAll={handleTogglePlayAll}
        onNavigateSurah={handleManualSurahNavigate}
      />

      {/* Daftar Ayat */}
      <div className="space-y-4 pt-2">
        {surah.ayahs.map((ayah) => {
          const isActiveAudio =
            currentTrack?.surahNumber === surah.number &&
            currentTrack?.currentAyahNumber === ayah.numberInSurah &&
            isPlaying;

          return (
            <AyahCard
              key={ayah.numberInSurah}
              ayah={ayah}
              surahNumber={surah.number}
              fontSizeArabic={fontSizeArabic}
              fontSizeTranslation={fontSizeTranslation}
              showTranslation={showTranslation}
              showTransliteration={showTransliteration}
              isBookmarked={isAyahBookmarked(ayah.numberInSurah)}
              isActiveAudio={isActiveAudio}
              onSelectAyah={() => setSelectedAyah(ayah)}
              onPlayAudio={() => handlePlayAyah(ayah.numberInSurah)}
            />
          );
        })}
      </div>

      {/* Navigasi Manual Surah Sebelumnya & Berikutnya di Bagian Bawah */}
      <div className="pt-4 border-t border-border/80">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {surah.prevSurah ? (
            <Link
              href={`/quran/${surah.prevSurah.number}/`}
              onClick={(e) => handleManualSurahNavigate(surah.prevSurah!.number, e)}
              className="order-2 sm:order-1 flex items-center gap-3 p-4 rounded-card bg-surface border border-border shadow-card hover:border-primary/40 hover:bg-surface-alt/50 active:scale-[0.98] transition-all min-h-[64px]"
            >
              <span className="w-10 h-10 rounded-full bg-surface-alt border border-border flex items-center justify-center text-text-primary flex-shrink-0">
                <ChevronLeft className="w-5 h-5" />
              </span>
              <div className="min-w-0 text-left">
                <div className="text-[11px] font-semibold text-text-secondary">
                  {isCurrentSurahPlaying ? 'Surah Sebelumnya · Lanjut Putar' : 'Surah Sebelumnya'}
                </div>
                <div className="text-sm font-extrabold text-text-primary truncate">
                  {surah.prevSurah.number}. {surah.prevSurah.name}
                </div>
              </div>
            </Link>
          ) : (
            <Link
              href="/quran/"
              className="order-2 sm:order-1 flex items-center gap-3 p-4 rounded-card bg-surface border border-border shadow-card hover:border-primary/40 hover:bg-surface-alt/50 active:scale-[0.98] transition-all min-h-[64px]"
            >
              <span className="w-10 h-10 rounded-full bg-surface-alt border border-border flex items-center justify-center text-text-primary flex-shrink-0">
                <BookOpen className="w-4 h-4" />
              </span>
              <div className="min-w-0 text-left">
                <div className="text-[11px] font-semibold text-text-secondary">
                  Kembali ke
                </div>
                <div className="text-sm font-extrabold text-text-primary truncate">
                  Daftar Surah
                </div>
              </div>
            </Link>
          )}

          {surah.nextSurah ? (
            <Link
              href={`/quran/${surah.nextSurah.number}/`}
              onClick={(e) => handleManualSurahNavigate(surah.nextSurah!.number, e)}
              className="order-1 sm:order-2 flex items-center justify-between gap-3 p-4 rounded-card bg-primary-gradient text-on-primary shadow-elevated hover:brightness-[1.03] active:scale-[0.98] transition-all min-h-[64px]"
            >
              <div className="min-w-0 text-left">
                <div className="text-[11px] font-bold opacity-80">
                  {isCurrentSurahPlaying ? 'Surah Berikutnya · Lanjut Putar' : 'Surah Berikutnya'}
                </div>
                <div className="text-sm font-extrabold truncate">
                  {surah.nextSurah.number}. {surah.nextSurah.name}
                </div>
              </div>
              <span className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0">
                <ChevronRight className="w-5 h-5" />
              </span>
            </Link>
          ) : (
            <Link
              href="/quran/"
              className="order-1 sm:order-2 flex items-center justify-between gap-3 p-4 rounded-card bg-primary-gradient text-on-primary shadow-elevated hover:brightness-[1.03] active:scale-[0.98] transition-all min-h-[64px]"
            >
              <div className="min-w-0 text-left">
                <div className="text-[11px] font-bold opacity-80">
                  Selesai · Kembali ke
                </div>
                <div className="text-sm font-extrabold truncate">
                  Daftar Surah
                </div>
              </div>
              <span className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4" />
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Sheet Aksi Ayat */}
      <AyahActionSheet
        isOpen={Boolean(selectedAyah)}
        onClose={() => setSelectedAyah(null)}
        surah={surah}
        ayah={selectedAyah}
        isBookmarked={selectedAyah ? isAyahBookmarked(selectedAyah.numberInSurah) : false}
        onToggleBookmark={handleToggleBookmark}
        onPlayAudio={selectedAyah ? () => handlePlayAyah(selectedAyah.numberInSurah) : undefined}
      />

      {/* Sheet Pengaturan Tampilan */}
      <QuranReaderSettings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        fontSizeArabic={fontSizeArabic}
        setFontSizeArabic={setFontSizeArabic}
        fontSizeTranslation={fontSizeTranslation}
        setFontSizeTranslation={setFontSizeTranslation}
        showTranslation={showTranslation}
        setShowTranslation={setShowTranslation}
        showTransliteration={showTransliteration}
        setShowTransliteration={setShowTransliteration}
      />
    </div>
  );
}
