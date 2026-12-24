'use client';

import React, { useState } from 'react';
import { ExternalLink, Clock, User, Play, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { YouTubeIcon } from './YouTubeIcon';
import { cn } from '@/lib/utils';
import type { VideoItem } from '../types';

interface VideoCardProps {
  video: VideoItem;
}

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  'Pernikahan & Jodoh': 'bg-white/95 dark:bg-[#1B0E17]/90 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/35',
  'Tahajud & Sholat Sunnah': 'bg-white/95 dark:bg-[#0D1422]/90 text-indigo-700 dark:text-indigo-300 border-indigo-500/35',
  'Sholat Istikharah & Doa': 'bg-white/95 dark:bg-[#0E181E]/90 text-sky-700 dark:text-sky-300 border-sky-500/35',
  'Sedekah, Zakat & Wakaf': 'bg-white/95 dark:bg-[#0B1C14]/90 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
  'Haji & Umrah': 'bg-white/95 dark:bg-[#1D160A]/90 text-amber-700 dark:text-amber-300 border-amber-500/35',
  'Taubat & Akhirat': 'bg-white/95 dark:bg-[#181020]/90 text-violet-700 dark:text-violet-300 border-violet-500/35',
  'Ramadhan & Puasa': 'bg-white/95 dark:bg-[#0B1B18]/90 text-teal-700 dark:text-teal-300 border-teal-500/35',
  'Parenting & Orang Tua': 'bg-white/95 dark:bg-[#1C120E]/90 text-rose-700 dark:text-rose-300 border-rose-500/35',
  'Fiqih Ibadah': 'bg-white/95 dark:bg-[#0D1A10]/90 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
  'Keluarga & Rumah Tangga': 'bg-white/95 dark:bg-[#1B0E15]/90 text-pink-700 dark:text-pink-300 border-pink-500/35',
  'Rezeki & Muamalah': 'bg-white/95 dark:bg-[#1C160A]/90 text-amber-700 dark:text-amber-300 border-amber-500/35',
  'Hati & Motivasi': 'bg-white/95 dark:bg-[#0A181D]/90 text-cyan-700 dark:text-cyan-300 border-cyan-500/35',
  "Tafsir Al-Qur'an": 'bg-white/95 dark:bg-[#0B1A14]/90 text-teal-700 dark:text-teal-300 border-teal-500/35',
  'Akidah & Akhlak': 'bg-white/95 dark:bg-[#0C1420]/90 text-sky-700 dark:text-sky-300 border-sky-500/35',
  'Sirah Nabawiyah': 'bg-white/95 dark:bg-[#1D120A]/90 text-orange-700 dark:text-orange-300 border-orange-500/35',
  'Tanya Jawab Syariah': 'bg-white/95 dark:bg-[#150E1E]/90 text-purple-700 dark:text-purple-300 border-purple-500/35',
};

export const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);

  const thumbUrl = video.thumbnailUrl || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  const badgeClass =
    CATEGORY_BADGE_STYLES[video.category] ||
    'bg-surface/95 text-text-primary border-border';

  const handleOpenYouTube = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      window.open(video.youtubeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleTogglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setIsPlaying((prev) => !prev);
  };

  return (
    <Card
      hoverable={!isPlaying}
      className="h-full p-4 border border-border bg-surface flex flex-col justify-between group transition-all duration-200 rounded-card shadow-card hover:border-primary/40"
    >
      <div className="space-y-3">
        {/* Interactive Video Embed / Thumbnail Container */}
        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-surface-alt border border-border">
          {isPlaying ? (
            <div className="relative w-full h-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                className="absolute top-2 right-2 z-20 h-8 px-2.5 bg-black/85 hover:bg-black text-white text-[11px] font-bold rounded-pill flex items-center gap-1 shadow-md border border-white/20 transition-all active:scale-95"
                aria-label="Tutup pemutar video"
              >
                <X className="w-3.5 h-3.5" />
                <span>Tutup</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="relative w-full h-full block text-left group/thumb cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Putar video ${video.title} langsung di dalam aplikasi`}
            >
              {!imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={thumbUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300 ease-out"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-surface-alt text-center">
                  <YouTubeIcon className="w-10 h-10 text-red-600 mb-1" />
                  <p className="text-xs text-text-secondary font-medium">Video Kajian YouTube</p>
                </div>
              )}

              {/* Backdrop Tint & Crisp Play Button (fixed w-14 h-14) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent group-hover/thumb:from-black/40 flex items-center justify-center transition-colors duration-200">
                <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-elevated ring-4 ring-white/25 group-hover/thumb:scale-110 group-hover/thumb:bg-red-700 transition-all duration-200">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </div>
              </div>

              {/* Category Pill Tag (Top Left) */}
              <div
                className={cn(
                  'absolute top-2 left-2 backdrop-blur-sm text-[10px] font-extrabold px-2.5 py-0.5 rounded-pill border shadow-subtle',
                  badgeClass
                )}
              >
                {video.category}
              </div>

              {/* Duration Badge (Bottom Right) */}
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md shadow-subtle">
                {video.duration}
              </div>
            </button>
          )}
        </div>

        {/* Ustadz & Label Meta */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-primary-text min-w-0">
            <span className="w-5 h-5 rounded-full bg-pastel-green text-pastel-green-text border border-primary/20 flex items-center justify-center shrink-0">
              <User className="w-3 h-3" />
            </span>
            <span className="truncate">{video.ustadz.split(',')[0]}</span>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-text-muted shrink-0 font-semibold bg-surface-alt px-2 py-0.5 rounded-pill border border-border">
            <Clock className="w-3 h-3" />
            <span>{video.publishedAt}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-extrabold text-text-primary leading-snug group-hover:text-primary-text transition-colors line-clamp-2 min-h-[2.45rem]">
          {video.title}
        </h3>

        {/* Summary Description */}
        <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 min-h-[2.3rem]">
          {video.summary}
        </p>
      </div>

      {/* Action Footer: 2 Tombol Seragam (Sama Tinggi h-10 & Lebar 50/50) */}
      <div className="pt-3 mt-3.5 border-t border-border grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleTogglePlay}
          className={cn(
            'h-10 px-3 rounded-button text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-95',
            isPlaying
              ? 'bg-primary-gradient text-on-primary shadow-subtle'
              : 'bg-pastel-green/70 dark:bg-pastel-green/20 hover:bg-pastel-green text-primary-text border border-primary/25'
          )}
        >
          {isPlaying ? (
            <>
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>Tutup</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Putar Video</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleOpenYouTube}
          className="h-10 px-3 rounded-button bg-surface-alt hover:bg-red-600/10 border border-border hover:border-red-500/40 text-xs font-extrabold text-text-primary hover:text-red-600 inline-flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-95"
          title="Buka langsung video di aplikasi atau situs YouTube"
        >
          <YouTubeIcon className="w-3.5 h-3.5 text-red-600 shrink-0" />
          <span>YouTube</span>
          <ExternalLink className="w-3 h-3 text-text-muted shrink-0" />
        </button>
      </div>
    </Card>
  );
};
