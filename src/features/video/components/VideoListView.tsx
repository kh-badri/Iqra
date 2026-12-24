'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Tv,
  WifiOff,
  ExternalLink,
  CheckCircle2,
  Filter,
  Check,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SearchBar } from '@/components/ui/SearchBar';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { VideoCard } from './VideoCard';
import type { ChannelsData } from '../types';
import { getChannelsData } from '../videoService';
import { cn } from '@/lib/utils';
import { YouTubeIcon } from './YouTubeIcon';

interface VideoListViewProps {
  embedded?: boolean;
}

const AVATAR_GRADIENTS: Record<string, string> = {
  uah: 'from-emerald-500 to-green-700',
  uas: 'from-teal-500 to-emerald-700',
  uha: 'from-amber-500 to-orange-600',
  buya_yahya: 'from-sky-500 to-blue-700',
  khalid_basalamah: 'from-rose-500 to-red-700',
  syafiq_riza: 'from-violet-500 to-indigo-700',
};

const INITIAL_VISIBLE = 12;

export const VideoListView: React.FC<VideoListViewProps> = ({ embedded = false }) => {
  const [channelsData, setChannelsData] = useState<ChannelsData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedChannelId, setSelectedChannelId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const [isOnline, setIsOnline] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    getChannelsData()
      .then((data) => setChannelsData(data))
      .catch((err) => console.error('Failed to load video lectures', err))
      .finally(() => setLoading(false));

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Reset pagination ketika filter berubah
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [selectedCategory, selectedChannelId, searchQuery]);

  const videos = useMemo(() => channelsData?.videos || [], [channelsData]);
  const channels = useMemo(() => channelsData?.channels || [], [channelsData]);
  const categories = useMemo(() => channelsData?.categories || ['Semua'], [channelsData]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: 0 };
    const source =
      selectedChannelId === 'all'
        ? videos
        : videos.filter((v) => v.channelId === selectedChannelId);
    counts.Semua = source.length;
    for (const v of source) {
      counts[v.category] = (counts[v.category] || 0) + 1;
    }
    return counts;
  }, [videos, selectedChannelId]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return videos.filter((v) => {
      const matchesCat =
        selectedCategory === 'Semua' || v.category === selectedCategory;
      const matchesChannel =
        selectedChannelId === 'all' || v.channelId === selectedChannelId;
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.ustadz.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q);
      return matchesCat && matchesChannel && matchesQuery;
    });
  }, [videos, selectedCategory, selectedChannelId, searchQuery]);

  const hasActiveFilter =
    selectedCategory !== 'Semua' ||
    selectedChannelId !== 'all' ||
    searchQuery.trim() !== '';

  const shownVideos = filteredVideos.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredVideos.length - shownVideos.length);

  const resetAllFilters = () => {
    setSelectedCategory('Semua');
    setSelectedChannelId('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-7">
      {!embedded && (
        <div className="border-b border-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-8 h-8 rounded-full bg-pastel-green text-primary-text flex items-center justify-center">
                <Tv className="w-4 h-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight">
                Kajian YouTube Ustadz Populer
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-text-secondary">
              Kumpulan ceramah tematik dan channel YouTube resmi para ustadz terverifikasi di Indonesia.
            </p>
          </div>

          <span className="text-xs font-bold text-text-secondary shrink-0">
            {filteredVideos.length} Kajian Tersedia
          </span>
        </div>
      )}

      {/* Offline Notice Banner */}
      {!isOnline && (
        <Card className="p-4 border border-warning/40 bg-warning/10 flex items-start gap-3">
          <WifiOff className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-text-primary">
              Anda Sedang Dalam Mode Offline
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Kajian YouTube memerlukan koneksi internet aktif untuk memutar video.
            </p>
          </div>
        </Card>
      )}

      {/* Channel Resmi Ustadz Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface p-4 rounded-card border border-border shadow-card">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-subtle">
              <YouTubeIcon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-base font-extrabold text-text-primary tracking-tight">
                  Channel YouTube Resmi Asatidz
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-pill bg-red-600/10 text-red-600 border border-red-200 dark:border-red-900/40 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Resmi &amp; Terverifikasi</span>
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-0.5">
                Klik <span className="font-bold text-text-primary">Filter Kajian</span> untuk menyaring video ustadz, atau buka channel resmi di YouTube.
              </p>
            </div>
          </div>

          {selectedChannelId !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedChannelId('all')}
              className="h-10 px-4 rounded-button bg-surface-alt border border-border text-xs font-extrabold text-primary-text hover:border-primary/50 shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 transition-colors active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Semua Ustadz</span>
            </button>
          )}
        </div>

        {/* Grid Channel: Nama Penuh Tidak Terpotong, Tombol Bawah Seragam */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {channels.map((ch, idx) => {
            const isSelected = selectedChannelId === ch.id;
            const channelVideosCount = videos.filter((v) => v.channelId === ch.id).length;
            const grad = AVATAR_GRADIENTS[ch.id] || 'from-emerald-500 to-teal-700';

            return (
              <div
                key={ch.id}
                className={cn(
                  'rounded-card border p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between shadow-card animate-fade-in-up',
                  isSelected
                    ? 'bg-pastel-green/25 dark:bg-pastel-green/15 border-primary ring-2 ring-primary/25'
                    : 'bg-surface border-border hover:border-primary/40'
                )}
                style={{ animationDelay: `${idx * 40}ms` }}
              >
                <div className="space-y-3">
                  {/* Top Row: Avatar Kontras Tinggi + Nama Lengkap (Tanpa Rebutan Ruang) */}
                  <div className="flex items-start gap-3">
                    <div className="relative shrink-0">
                      <div
                        className={cn(
                          'w-12 h-12 rounded-2xl bg-gradient-to-br text-white flex items-center justify-center font-extrabold text-xs sm:text-sm tracking-wide shadow-subtle ring-2 ring-white/20',
                          grad
                        )}
                      >
                        {ch.initials || ch.name.substring(0, 3).toUpperCase()}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center shadow-subtle border-2 border-surface">
                        <YouTubeIcon className="w-2.5 h-2.5 text-white" />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-extrabold text-text-primary leading-snug line-clamp-1">
                          {ch.name}
                        </h3>
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-sky-500 shrink-0"
                          aria-label="Channel Resmi Terverifikasi"
                        />
                      </div>
                      <p className="text-xs text-text-secondary font-medium line-clamp-1 mt-0.5">
                        {ch.ustadz}
                      </p>
                      <div className="mt-1.5">
                        <span className="inline-block max-w-full truncate text-[10px] text-text-secondary font-mono bg-surface-alt px-2 py-0.5 rounded-pill border border-border">
                          {ch.handle}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Specialty Tag & Stats (Selalu 1 Baris Rapi Sejajar) */}
                  {ch.specialty && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block truncate text-[10px] font-bold px-2.5 py-0.5 rounded-pill bg-pastel-green/70 dark:bg-pastel-green/20 text-primary-text border border-primary/20">
                        {ch.specialty}
                      </span>
                      <span className="text-[11px] text-text-muted font-semibold shrink-0 flex items-center gap-1 tabular-nums">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                        {ch.subscribers ? `${ch.subscribers} · ` : ''}{channelVideosCount} Kajian
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed min-h-[2.4rem]">
                    {ch.description}
                  </p>
                </div>

                {/* Footer: 2 Tombol Seragam (Sama Tinggi h-10 & Lebar 50/50) */}
                <div className="mt-4 pt-3 border-t border-border grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedChannelId(isSelected ? 'all' : ch.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'h-10 px-3 rounded-button text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-95',
                      isSelected
                        ? 'bg-primary-gradient text-on-primary shadow-subtle'
                        : 'bg-surface-alt hover:bg-surface text-text-primary border border-border hover:border-primary/50'
                    )}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Dipilih</span>
                      </>
                    ) : (
                      <>
                        <Filter className="w-3.5 h-3.5 shrink-0 text-primary-text" />
                        <span>Filter Kajian</span>
                      </>
                    )}
                  </button>

                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-3 rounded-button bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 shadow-subtle active:scale-95"
                    aria-label={`Buka channel ${ch.name} di YouTube`}
                  >
                    <YouTubeIcon className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3 text-white/90 shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Search & Tema Permasalahan Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-red-600/10 text-red-600 border border-red-200 dark:border-red-900/30 flex items-center justify-center shrink-0">
              <YouTubeIcon className="w-4 h-4 text-red-600" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-extrabold text-text-primary tracking-tight">
                  Kajian Video Berdasarkan Tema
                </h2>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-pill bg-pastel-green text-primary-text border border-primary/20">
                  {filteredVideos.length} Kajian
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                Pilih tema spesifik: menikah, tahajud, istikharah, sedekah, haji &amp; umrah, taubat, ramadhan, parenting, dan lainnya.
              </p>
            </div>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="h-9 px-3.5 rounded-pill bg-surface-alt border border-border text-xs text-primary-text font-extrabold hover:border-primary/50 self-start sm:self-auto inline-flex items-center gap-1.5 transition-colors active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>

        {/* Search & Category Chips dengan Jumlah Video */}
        <div className="space-y-3">
          <div className="max-w-md">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Cari tema (menikah, tahajud, istikharah, sedekah, haji, ramadhan...)"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap no-scrollbar pb-1 snap-x">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'snap-start h-9 px-3.5 rounded-pill text-xs font-bold shrink-0 inline-flex items-center gap-1.5 border transition-all duration-150 active:scale-95',
                    active
                      ? 'bg-primary-gradient text-on-primary border-transparent shadow-subtle font-extrabold'
                      : 'bg-surface text-text-secondary border-border hover:border-primary/40 hover:text-text-primary'
                  )}
                >
                  <span>{cat}</span>
                  <span
                    className={cn(
                      'text-[10px] px-1.5 py-0.2 rounded-pill font-extrabold tabular-nums',
                      active
                        ? 'bg-black/15 text-on-primary'
                        : 'bg-surface-alt text-text-muted'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Indikator Filter Aktif */}
          {hasActiveFilter && (
            <div className="flex items-center gap-2 flex-wrap text-xs text-text-muted">
              <span className="font-bold text-text-primary">Aktif:</span>
              {selectedChannelId !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-primary-gradient text-on-primary font-bold text-[11px] shadow-subtle">
                  <span>{channels.find((c) => c.id === selectedChannelId)?.name}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedChannelId('all')}
                    className="hover:opacity-75 font-bold"
                    aria-label="Hapus filter ustadz"
                  >
                    ✕
                  </button>
                </span>
              )}
              {selectedCategory !== 'Semua' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-surface-alt border border-border text-text-primary font-bold text-[11px]">
                  <span>{selectedCategory}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('Semua')}
                    className="hover:text-danger font-bold"
                    aria-label="Hapus filter kategori"
                  >
                    ✕
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-surface-alt border border-border text-text-primary font-bold text-[11px]">
                  <span>&ldquo;{searchQuery}&rdquo;</span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="hover:text-danger font-bold"
                    aria-label="Hapus pencarian"
                  >
                    ✕
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Video Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="p-4 rounded-card border border-border bg-surface space-y-3"
              >
                <Skeleton className="aspect-video w-full rounded-xl" />
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border">
                  <Skeleton className="h-10 w-full rounded-button" />
                  <Skeleton className="h-10 w-full rounded-button" />
                </div>
              </div>
            ))}
          </div>
        ) : shownVideos.length > 0 ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {shownVideos.map((video, idx) => (
                <div
                  key={video.id}
                  className="h-full animate-fade-in-up"
                  style={{ animationDelay: `${Math.min(idx, 8) * 30}ms` }}
                >
                  <VideoCard video={video} />
                </div>
              ))}
            </div>

            {/* Kontrol Muat Lebih Banyak (Ringan & Cepat di Mobile) */}
            {remainingCount > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="w-full sm:w-auto h-11 px-6 rounded-pill bg-primary-gradient text-on-primary text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-card hover:opacity-95 transition-all active:scale-95"
                >
                  <ChevronDown className="w-4 h-4" />
                  <span>Muat {Math.min(12, remainingCount)} Kajian Lagi ({remainingCount} tersisa)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredVideos.length)}
                  className="w-full sm:w-auto h-11 px-5 rounded-pill bg-surface border border-border text-xs font-bold text-text-secondary hover:text-primary-text hover:border-primary/40 inline-flex items-center justify-center transition-all active:scale-95"
                >
                  Tampilkan Semua ({filteredVideos.length})
                </button>
              </div>
            )}
          </div>
        ) : (
          <EmptyState
            icon={<YouTubeIcon className="w-12 h-12 text-red-600" />}
            title="Tidak Ada Kajian yang Sesuai"
            description={`Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh ${videos.length} video kajian.`}
            actionLabel="Reset Semua Filter"
            onAction={resetAllFilters}
          />
        )}
      </section>
    </div>
  );
};
