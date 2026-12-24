'use client';

import * as React from 'react';
import { useAudioPlayer } from '../store/useAudioPlayer';
import { QARI_LIST } from '../types';

export function GlobalAudioEngine() {
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const {
    track,
    isPlaying,
    selectedQariId,
    nextAyah,
    prevAyah,
    pause,
    resume,
    prefetchNextSurah,
    setCurrentTime,
    setDuration,
    tickSleepTimer,
    sleepTimerRemainingSec,
  } = useAudioPlayer();

  const currentAyah = React.useMemo(() => {
    if (!track) return null;
    return track.ayahs.find((a) => a.numberInSurah === track.currentAyahNumber) || null;
  }, [track]);

  const qari = React.useMemo(() => {
    return QARI_LIST.find((q) => q.id === selectedQariId) || QARI_LIST[0];
  }, [selectedQariId]);

  // Inisialisasi Audio Element & sinkronisasi langsung (tanpa menunggu render React)
  // agar pemutaran lanjut otomatis tetap berada di dalam rantai event ended/click
  React.useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const syncAudioElement = () => {
      const state = useAudioPlayer.getState();
      const activeTrack = state.track;

      if (!activeTrack) {
        if (!audio.paused) audio.pause();
        if (audio.hasAttribute('src')) {
          audio.removeAttribute('src');
          audio.load();
        }
        return;
      }

      // Saat menunggu JSON surah berikutnya, jangan memutar ulang ayat yang sudah selesai
      if (state.isLoadingNextSurah) {
        return;
      }

      const activeAyah = activeTrack.ayahs.find(
        (a) => a.numberInSurah === activeTrack.currentAyahNumber
      );
      if (!activeAyah || !activeAyah.audioUrl) return;

      const srcChanged = audio.src !== activeAyah.audioUrl;
      if (srcChanged) {
        audio.src = activeAyah.audioUrl;
      }
      audio.playbackRate = state.playbackRate;

      if (state.isPlaying) {
        if (srcChanged || audio.paused) {
          audio.play().catch((err) => {
            if (err?.name === 'AbortError') return;
            console.warn('Browser menahan autoplay audio:', err);
            useAudioPlayer.getState().pause();
          });
        }
      } else if (!audio.paused) {
        audio.pause();
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      const state = useAudioPlayer.getState();
      if (state.repeatMode === 'ayah') {
        audio.currentTime = 0;
        audio.play().catch((err) => {
          if (err?.name === 'AbortError') return;
          useAudioPlayer.getState().pause();
        });
      } else {
        state.nextAyah();
      }
    };

    const handleError = (e: ErrorEvent) => {
      console.warn('Audio playback error:', e);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError as any);

    const unsubscribe = useAudioPlayer.subscribe((state, prevState) => {
      if (
        state.track !== prevState.track ||
        state.isPlaying !== prevState.isPlaying ||
        state.isLoadingNextSurah !== prevState.isLoadingNextSurah ||
        state.playbackRate !== prevState.playbackRate
      ) {
        syncAudioElement();
      }
    });

    // Sinkronkan kondisi awal saat mount
    syncAudioElement();

    return () => {
      unsubscribe();
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError as any);
      audioRef.current = null;
    };
  }, [setCurrentTime, setDuration]);

  // Prefetch surah berikutnya agar transisi berjalan instan tanpa jeda
  React.useEffect(() => {
    if (track?.surahNumber) {
      prefetchNextSurah(track.surahNumber);
    }
  }, [track?.surahNumber, prefetchNextSurah]);

  // Auto-scroll hanya saat sedang memutar dan berada di halaman surah yang sama
  // Tidak otomatis scroll ke ayat 1 saat baru berpindah surah (biar header surah terlihat)
  React.useEffect(() => {
    if (!currentAyah || !track || !isPlaying || typeof window === 'undefined') return;
    if (currentAyah.numberInSurah === 1) return;

    const match = window.location.pathname.match(/^\/quran\/(\d+)\/?$/);
    if (match && Number(match[1]) === track.surahNumber) {
      const el = document.getElementById(`ayah-${currentAyah.numberInSurah}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [track, currentAyah, isPlaying]);

  // Media Session API Integration (Lockscreen, Notification, Watch)
  React.useEffect(() => {
    if (typeof window !== 'undefined' && 'mediaSession' in navigator && track && currentAyah) {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `QS. ${track.surahName}: Ayat ${currentAyah.numberInSurah}`,
        artist: qari.name,
        album: `Al-Qur'an Al-Karim - Surah ${track.surahName}`,
        artwork: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      });

      navigator.mediaSession.setActionHandler('play', () => resume());
      navigator.mediaSession.setActionHandler('pause', () => pause());
      navigator.mediaSession.setActionHandler('previoustrack', () => prevAyah());
      navigator.mediaSession.setActionHandler('nexttrack', () => nextAyah());
    }
  }, [track, currentAyah, isPlaying, qari, resume, pause, prevAyah, nextAyah]);

  // Sleep Timer countdown
  React.useEffect(() => {
    if (sleepTimerRemainingSec === null || sleepTimerRemainingSec <= 0) return;

    const interval = setInterval(() => {
      tickSleepTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [sleepTimerRemainingSec, tickSleepTimer]);

  return null;
}
