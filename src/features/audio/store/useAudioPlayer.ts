import { create } from 'zustand';
import { type AudioTrackInfo, type RepeatMode, QARI_LIST } from '../types';
import type { SurahDetail } from '@/features/quran/types';
import { getSurahDetail } from '@/features/quran/services/quranService';

export const TOTAL_SURAHS = 114;
const MAX_CACHED_SURAHS = 3;

const surahDetailCache = new Map<number, SurahDetail>();
const inFlightSurahFetches = new Map<number, Promise<SurahDetail>>();

function cacheSurahDetail(surah: SurahDetail): void {
  if (surahDetailCache.has(surah.number)) {
    surahDetailCache.delete(surah.number);
  }
  surahDetailCache.set(surah.number, surah);
  while (surahDetailCache.size > MAX_CACHED_SURAHS) {
    const oldestKey = surahDetailCache.keys().next().value;
    if (oldestKey === undefined) break;
    surahDetailCache.delete(oldestKey);
  }
}

export function getCachedSurahDetail(surahNumber: number): SurahDetail | undefined {
  return surahDetailCache.get(surahNumber);
}

export function fetchSurahDetailCached(surahNumber: number): Promise<SurahDetail> {
  const cached = surahDetailCache.get(surahNumber);
  if (cached) {
    return Promise.resolve(cached);
  }

  const existing = inFlightSurahFetches.get(surahNumber);
  if (existing) {
    return existing;
  }

  const promise = getSurahDetail(surahNumber)
    .then((surah) => {
      cacheSurahDetail(surah);
      return surah;
    })
    .finally(() => {
      inFlightSurahFetches.delete(surahNumber);
    });

  inFlightSurahFetches.set(surahNumber, promise);
  return promise;
}

export function buildTrackFromSurah(
  surah: SurahDetail,
  qariId: string,
  startAyah: number = 1
): AudioTrackInfo {
  const safeStartAyah = Math.min(Math.max(1, startAyah), surah.ayahs.length || 1);
  const startAyahObj =
    surah.ayahs.find((a) => a.numberInSurah === safeStartAyah) ||
    surah.ayahs[safeStartAyah - 1];

  return {
    surahNumber: surah.number,
    surahName: surah.nameLatin,
    surahNameArabic: surah.nameArabic,
    totalAyahs: surah.numberOfAyahs,
    currentAyahNumber: safeStartAyah,
    qariId,
    audioUrl: startAyahObj?.audio?.[qariId] || '',
    ayahs: surah.ayahs.map((a) => ({
      numberInSurah: a.numberInSurah,
      arabic: a.arabic,
      translation: a.translation,
      audioUrl: a.audio?.[qariId] || '',
    })),
    rawAyahs: surah.ayahs,
  };
}

export interface SurahTransition {
  fromSurah: number;
  toSurah: number;
  surah: SurahDetail;
  seq: number;
}

interface AudioPlayerStore {
  track: AudioTrackInfo | null;
  isPlaying: boolean;
  isLoadingNextSurah: boolean;
  errorMessage: string | null;
  transitionToken: number;
  surahTransition: SurahTransition | null;
  currentTime: number;
  duration: number;
  playbackRate: number;
  repeatMode: RepeatMode;
  selectedQariId: string;
  isDrawerOpen: boolean;
  sleepTimerMinutes: number;
  sleepTimerRemainingSec: number | null;

  // Actions
  playSurah: (track: AudioTrackInfo, startAyah?: number) => void;
  playAyahOnly: (track: AudioTrackInfo, ayahNumber: number) => void;
  cacheSurah: (surah: SurahDetail) => void;
  switchToSurah: (fromSurahNumber: number, targetSurahNumber: number) => void;
  prefetchNextSurah: (currentSurahNumber: number) => void;
  pause: () => void;
  resume: () => void;
  togglePlay: () => void;
  nextAyah: () => void;
  prevAyah: () => void;
  seekToAyah: (ayahNumber: number) => void;
  setPlaybackRate: (rate: number) => void;
  setRepeatMode: (mode: RepeatMode) => void;
  setSelectedQariId: (qariId: string) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  setSleepTimer: (minutes: number) => void;
  tickSleepTimer: () => void;
  stopAndClose: () => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
}

const getInitialQariId = (): string => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('iqra_selected_qari');
      if (saved && QARI_LIST.some((q) => q.id === saved)) {
        return saved;
      }
    } catch {}
  }
  return '05';
};

export const useAudioPlayer = create<AudioPlayerStore>((set, get) => ({
  track: null,
  isPlaying: false,
  isLoadingNextSurah: false,
  errorMessage: null,
  transitionToken: 0,
  surahTransition: null,
  currentTime: 0,
  duration: 0,
  playbackRate: 1,
  repeatMode: 'none',
  selectedQariId: getInitialQariId(),
  isDrawerOpen: false,
  sleepTimerMinutes: 0,
  sleepTimerRemainingSec: null,

  cacheSurah: (surah) => {
    cacheSurahDetail(surah);
  },

  switchToSurah: (fromSurahNumber, targetSurahNumber) => {
    if (targetSurahNumber < 1 || targetSurahNumber > TOTAL_SURAHS) return;
    const { transitionToken, selectedQariId, isLoadingNextSurah } = get();
    const cached = surahDetailCache.get(targetSurahNumber);

    if (cached) {
      const nextToken = transitionToken + 1;
      const nextTrack = buildTrackFromSurah(cached, selectedQariId, 1);
      set((state) => ({
        track: nextTrack,
        isPlaying: true,
        isLoadingNextSurah: false,
        errorMessage: null,
        transitionToken: nextToken,
        surahTransition: {
          fromSurah: fromSurahNumber,
          toSurah: targetSurahNumber,
          surah: cached,
          seq: (state.surahTransition?.seq || 0) + 1,
        },
        currentTime: 0,
        duration: 0,
      }));
      get().prefetchNextSurah(targetSurahNumber);
      return;
    }

    if (isLoadingNextSurah) return;

    const requestToken = transitionToken + 1;
    set({
      isPlaying: true,
      isLoadingNextSurah: true,
      errorMessage: null,
      transitionToken: requestToken,
    });

    fetchSurahDetailCached(targetSurahNumber)
      .then((targetSurah) => {
        const latestState = get();
        if (latestState.transitionToken !== requestToken) return;

        const nextTrack = buildTrackFromSurah(
          targetSurah,
          latestState.selectedQariId,
          1
        );
        set((state) => ({
          track: nextTrack,
          isPlaying: true,
          isLoadingNextSurah: false,
          errorMessage: null,
          surahTransition: {
            fromSurah: fromSurahNumber,
            toSurah: targetSurahNumber,
            surah: targetSurah,
            seq: (state.surahTransition?.seq || 0) + 1,
          },
          currentTime: 0,
          duration: 0,
        }));
        get().prefetchNextSurah(targetSurahNumber);
      })
      .catch((err) => {
        console.warn(`Gagal memuat surah ${targetSurahNumber}:`, err);
        if (get().transitionToken !== requestToken) return;
        set({
          isPlaying: false,
          isLoadingNextSurah: false,
          errorMessage: 'Gagal memuat surah berikutnya. Periksa koneksi internet Anda.',
        });
      });
  },

  prefetchNextSurah: (currentSurahNumber) => {
    if (typeof window === 'undefined') return;
    const nextNumber = currentSurahNumber + 1;
    if (nextNumber > TOTAL_SURAHS) return;
    if (surahDetailCache.has(nextNumber) || inFlightSurahFetches.has(nextNumber)) {
      return;
    }
    fetchSurahDetailCached(nextNumber).catch(() => {
      // Prefetch bersifat opsional; error ditangani saat transisi nyata
    });
  },

  playSurah: (track, startAyah = 1) => {
    const startObj = track.ayahs.find((a) => a.numberInSurah === startAyah);
    const currentTrack = {
      ...track,
      currentAyahNumber: startAyah,
      audioUrl: startObj?.audioUrl || track.audioUrl,
    };
    set((state) => ({
      track: currentTrack,
      isPlaying: true,
      isLoadingNextSurah: false,
      errorMessage: null,
      transitionToken: state.transitionToken + 1,
      currentTime: 0,
      duration: 0,
    }));
    get().prefetchNextSurah(currentTrack.surahNumber);
  },

  playAyahOnly: (track, ayahNumber) => {
    const startObj = track.ayahs.find((a) => a.numberInSurah === ayahNumber);
    set((state) => ({
      track: {
        ...track,
        currentAyahNumber: ayahNumber,
        audioUrl: startObj?.audioUrl || track.audioUrl,
      },
      isPlaying: true,
      isLoadingNextSurah: false,
      errorMessage: null,
      transitionToken: state.transitionToken + 1,
      currentTime: 0,
      duration: 0,
    }));
    get().prefetchNextSurah(track.surahNumber);
  },

  pause: () =>
    set((state) => ({
      isPlaying: false,
      isLoadingNextSurah: false,
      transitionToken: state.transitionToken + 1,
    })),

  resume: () => set({ isPlaying: true, errorMessage: null }),

  togglePlay: () => {
    const { isPlaying, track, pause, resume } = get();
    if (!track) return;
    if (isPlaying) {
      pause();
    } else {
      resume();
    }
  },

  nextAyah: () => {
    const { track, repeatMode, isLoadingNextSurah, transitionToken, selectedQariId } = get();
    if (!track) return;

    if (track.currentAyahNumber < track.totalAyahs) {
      const nextNum = track.currentAyahNumber + 1;
      const nextObj = track.ayahs.find((a) => a.numberInSurah === nextNum);
      set({
        track: {
          ...track,
          currentAyahNumber: nextNum,
          audioUrl: nextObj?.audioUrl || track.audioUrl,
        },
        currentTime: 0,
        duration: 0,
        isPlaying: true,
        isLoadingNextSurah: false,
        errorMessage: null,
        transitionToken: transitionToken + 1,
      });
      return;
    }

    if (repeatMode === 'surah') {
      // Ulangi dari ayat 1
      const firstObj = track.ayahs.find((a) => a.numberInSurah === 1);
      set({
        track: {
          ...track,
          currentAyahNumber: 1,
          audioUrl: firstObj?.audioUrl || track.audioUrl,
        },
        currentTime: 0,
        duration: 0,
        isPlaying: true,
        isLoadingNextSurah: false,
        errorMessage: null,
        transitionToken: transitionToken + 1,
      });
      return;
    }

    const fromSurahNumber = track.surahNumber;
    const nextSurahNumber = fromSurahNumber + 1;
    if (nextSurahNumber <= TOTAL_SURAHS) {
      if (isLoadingNextSurah) return;

      const cachedNextSurah = surahDetailCache.get(nextSurahNumber);
      if (cachedNextSurah) {
        const nextTrack = buildTrackFromSurah(cachedNextSurah, selectedQariId, 1);
        set((state) => ({
          track: nextTrack,
          currentTime: 0,
          duration: 0,
          isPlaying: true,
          isLoadingNextSurah: false,
          errorMessage: null,
          transitionToken: transitionToken + 1,
          surahTransition: {
            fromSurah: fromSurahNumber,
            toSurah: nextSurahNumber,
            surah: cachedNextSurah,
            seq: (state.surahTransition?.seq || 0) + 1,
          },
        }));
        get().prefetchNextSurah(nextSurahNumber);
        return;
      }

      const requestToken = transitionToken + 1;
      set({
        isLoadingNextSurah: true,
        errorMessage: null,
        isPlaying: true,
        transitionToken: requestToken,
      });

      fetchSurahDetailCached(nextSurahNumber)
        .then((nextSurah) => {
          const latestState = get();
          if (latestState.transitionToken !== requestToken) return;

          const nextTrack = buildTrackFromSurah(
            nextSurah,
            latestState.selectedQariId,
            1
          );
          set((state) => ({
            track: nextTrack,
            currentTime: 0,
            duration: 0,
            isPlaying: true,
            isLoadingNextSurah: false,
            errorMessage: null,
            surahTransition: {
              fromSurah: fromSurahNumber,
              toSurah: nextSurahNumber,
              surah: nextSurah,
              seq: (state.surahTransition?.seq || 0) + 1,
            },
          }));
          get().prefetchNextSurah(nextSurahNumber);
        })
        .catch((err) => {
          console.warn(`Gagal memuat surah ${nextSurahNumber}:`, err);
          if (get().transitionToken !== requestToken) return;
          set({
            isPlaying: false,
            isLoadingNextSurah: false,
            errorMessage: 'Gagal memuat surah berikutnya. Periksa koneksi internet Anda.',
          });
        });
    } else {
      // Selesai surah terakhir (An-Nas)
      set({
        isPlaying: false,
        isLoadingNextSurah: false,
        transitionToken: transitionToken + 1,
      });
    }
  },

  prevAyah: () => {
    const { track, transitionToken } = get();
    if (!track) return;

    if (track.currentAyahNumber > 1) {
      const prevNum = track.currentAyahNumber - 1;
      const prevObj = track.ayahs.find((a) => a.numberInSurah === prevNum);
      set({
        track: {
          ...track,
          currentAyahNumber: prevNum,
          audioUrl: prevObj?.audioUrl || track.audioUrl,
        },
        currentTime: 0,
        duration: 0,
        isPlaying: true,
        isLoadingNextSurah: false,
        errorMessage: null,
        transitionToken: transitionToken + 1,
      });
    }
  },

  seekToAyah: (ayahNumber) => {
    const { track, transitionToken } = get();
    if (!track) return;

    const targetObj = track.ayahs.find((a) => a.numberInSurah === ayahNumber);
    set({
      track: {
        ...track,
        currentAyahNumber: ayahNumber,
        audioUrl: targetObj?.audioUrl || track.audioUrl,
      },
      currentTime: 0,
      duration: 0,
      isPlaying: true,
      isLoadingNextSurah: false,
      errorMessage: null,
      transitionToken: transitionToken + 1,
    });
  },

  setPlaybackRate: (rate) => set({ playbackRate: rate }),
  setRepeatMode: (mode) => set({ repeatMode: mode }),
  setSelectedQariId: (qariId) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('iqra_selected_qari', qariId);
      } catch {}
    }
    const { track } = get();
    if (track && track.rawAyahs) {
      const updatedAyahs = track.ayahs.map((a) => {
        const originalAyah = track.rawAyahs?.find(
          (raw: any) => raw.numberInSurah === a.numberInSurah
        );
        const url = originalAyah?.audio?.[qariId] || a.audioUrl;
        return { ...a, audioUrl: url };
      });
      const currentAyahObj = track.rawAyahs.find(
        (raw: any) => raw.numberInSurah === track.currentAyahNumber
      );
      const newAudioUrl = currentAyahObj?.audio?.[qariId] || track.audioUrl;
      set({
        selectedQariId: qariId,
        track: {
          ...track,
          qariId,
          audioUrl: newAudioUrl,
          ayahs: updatedAyahs,
        },
      });
    } else {
      set({ selectedQariId: qariId });
    }
  },
  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),

  setSleepTimer: (minutes) => {
    set({
      sleepTimerMinutes: minutes,
      sleepTimerRemainingSec: minutes > 0 ? minutes * 60 : null,
    });
  },

  tickSleepTimer: () => {
    const { sleepTimerRemainingSec, transitionToken } = get();
    if (sleepTimerRemainingSec === null || sleepTimerRemainingSec <= 0) return;

    const remaining = sleepTimerRemainingSec - 1;
    if (remaining <= 0) {
      set({
        isPlaying: false,
        isLoadingNextSurah: false,
        transitionToken: transitionToken + 1,
        sleepTimerMinutes: 0,
        sleepTimerRemainingSec: null,
      });
    } else {
      set({ sleepTimerRemainingSec: remaining });
    }
  },

  stopAndClose: () => {
    set((state) => ({
      track: null,
      isPlaying: false,
      isLoadingNextSurah: false,
      errorMessage: null,
      transitionToken: state.transitionToken + 1,
      isDrawerOpen: false,
      currentTime: 0,
      duration: 0,
    }));
  },

  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration }),
}));
