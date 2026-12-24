'use client';

import * as React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  GraduationCap,
  Bookmark,
  Users,
  Tv,
  ArrowRight,
  Scroll,
  PlayCircle,
  NotebookPen,
  Sparkles,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { db } from '@/lib/db';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  QuranRehalAnimated,
  MimbarDakwahAnimated,
  TasbihAnimated,
  FloatingLightMotes,
} from '@/features/home/components/HomeIslamicOrnaments';
import { cn } from '@/lib/utils';

const VideoListView = dynamic(
  () => import('@/features/video/components/VideoListView').then((m) => m.VideoListView),
  {
    ssr: false,
    loading: () => (
      <div className="w-full min-h-[380px] bg-surface flex items-center justify-center rounded-card border border-border shadow-card">
        <div className="flex flex-col items-center gap-2.5 text-text-secondary text-xs">
          <Tv className="w-8 h-8 animate-pulse text-primary" />
          <span className="font-semibold">Memuat koleksi kajian YouTube...</span>
        </div>
      </div>
    ),
  }
);

export type BelajarTab = 'modul' | 'kajian';

interface BelajarMainViewProps {
  initialTab?: BelajarTab;
}

export function BelajarMainView({ initialTab = 'modul' }: BelajarMainViewProps = {}) {
  const [activeTab, setActiveTab] = React.useState<BelajarTab>(initialTab);

  const prophetProgress = useLiveQuery(
    () => db.prophetProgress.where('read').equals(1).count(),
    []
  );

  const tajwidProgress = useLiveQuery(
    () => db.tajwidProgress.where('completed').equals(1).count(),
    []
  );

  const modules: Array<{
    title: string;
    arabic: string;
    desc: string;
    href?: string;
    onClick?: () => void;
    actionLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
    stats: string;
    bg: string;
    textColor: string;
  }> = [
    {
      title: 'Catatan Belajar & Murid',
      arabic: 'دفتر الملاحظات',
      desc: 'Pantau progres belajar santri & diri sendiri, posisi terakhir, serta evaluasi bacaan harian.',
      href: '/catatan/',
      actionLabel: 'Buka Catatan',
      icon: NotebookPen,
      badge: 'Tracking',
      stats: 'Diri & Murid',
      bg: 'bg-pastel-blue',
      textColor: 'text-pastel-blue-text',
    },
    {
      title: 'Belajar Hadits Shahih',
      arabic: 'الحديث النبوي',
      desc: 'Pelajari 600+ hadits shahih dari Shahih Bukhari dan Shahih Muslim beserta perawi dan sanad.',
      href: '/hadits/',
      actionLabel: 'Buka Hadits',
      icon: Bookmark,
      badge: '600+ Hadits',
      stats: 'Bukhari & Muslim',
      bg: 'bg-pastel-purple',
      textColor: 'text-pastel-purple-text',
    },
    {
      title: 'Sirah Nabawiyyah',
      arabic: 'السيرة النبوية',
      desc: 'Kronologi 17 bab perjalanan agung kehidupan Rasulullah ﷺ dari kelahiran hingga wafat.',
      href: '/sirah/',
      actionLabel: 'Baca Sirah',
      icon: Scroll,
      badge: '17 Bab',
      stats: 'Ar-Rahiq Al-Makhtum',
      bg: 'bg-pastel-orange',
      textColor: 'text-pastel-orange-text',
    },
    {
      title: 'Belajar Tajwid Interaktif',
      arabic: 'علم التجويد',
      desc: 'Kurikulum 5 level standar Mushaf Kemenag RI lengkap dengan contoh bacaan dan kuis.',
      href: '/tajwid/',
      actionLabel: 'Mulai Tajwid',
      icon: GraduationCap,
      badge: '5 Level',
      stats: `${tajwidProgress || 0} / 22 Materi`,
      bg: 'bg-pastel-green',
      textColor: 'text-pastel-green-text',
    },
    {
      title: 'Kisah Singkat 25 Nabi',
      arabic: 'قصص الأنبياء',
      desc: 'Keteladanan para nabi dari Adam AS hingga Isa AS bersumber dari ayat Al-Qur\'an shahih.',
      href: '/kisah-nabi/',
      actionLabel: 'Baca Kisah',
      icon: Users,
      badge: '25 Kisah',
      stats: `${prophetProgress || 0} / 25 Dibaca`,
      bg: 'bg-pastel-pink',
      textColor: 'text-pastel-pink-text',
    },
    {
      title: 'Video Kajian Asatidz',
      arabic: 'المحاضرات المرئية',
      desc: '131 kajian dalam 16 tema: menikah, tahajud, istikharah, sedekah, haji & umrah, ramadhan, dan lainnya.',
      onClick: () => setActiveTab('kajian'),
      actionLabel: 'Tonton Kajian',
      icon: PlayCircle,
      badge: '131 Video',
      stats: '16 Tema · 6 Channel',
      bg: 'bg-pastel-yellow',
      textColor: 'text-pastel-yellow-text',
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-6 animate-fade-in-up">
      {/* Hero Header Islami Berwarna (Ringan & Responsif) */}
      <div className="relative isolate overflow-hidden rounded-card border border-primary/25 bg-surface shadow-card p-4 sm:p-6">
        <div
          className="absolute inset-0 bg-gradient-to-br from-pastel-green/45 via-transparent to-pastel-yellow/25 dark:from-pastel-green/15 dark:to-pastel-cyan/10 pointer-events-none"
          aria-hidden
        />
        <FloatingLightMotes className="opacity-55" />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="min-w-0 space-y-2 flex-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill bg-pastel-green text-primary-text text-[11px] font-extrabold border border-primary/20">
              {activeTab === 'modul' ? (
                <>
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Kurikulum Syar&apos;i Terstruktur</span>
                </>
              ) : (
                <>
                  <Tv className="w-3.5 h-3.5" />
                  <span>6 Channel Resmi · 131 Video · 16 Tema</span>
                </>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight leading-tight">
              {activeTab === 'modul' ? 'Pusat Belajar Ilmu Islam' : 'Kajian YouTube Terpilih'}
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary max-w-2xl leading-relaxed">
              {activeTab === 'modul'
                ? 'Perdalam ilmu Al-Qur\'an, tajwid, hadits shahih, sirah, dan kajian ulama berdasarkan sumber terpercaya.'
                : 'Koleksi ceramah tematik untuk ibadah, keluarga, rezeki, ketenangan hati, dan tafsir dari asatidz terverifikasi.'}
            </p>
          </div>

          {/* Ikon Islami Animasi Berbeda Tiap Tab */}
          <div className="shrink-0 flex items-center justify-center">
            {activeTab === 'modul' ? (
              <QuranRehalAnimated width={104} className="w-[74px] sm:w-[104px] h-auto" />
            ) : (
              <MimbarDakwahAnimated width={104} className="w-[74px] sm:w-[104px] h-auto" />
            )}
          </div>
        </div>
      </div>

      {/* Segmented Control Tab Bar (Seragam h-11, Halus) */}
      <div className="grid grid-cols-2 p-1 bg-surface-alt rounded-pill border border-border max-w-sm shadow-subtle">
        <button
          type="button"
          onClick={() => setActiveTab('modul')}
          className={cn(
            'h-10 flex items-center justify-center gap-2 rounded-pill text-xs font-extrabold transition-all duration-200 active:scale-[0.98]',
            activeTab === 'modul'
              ? 'bg-primary-gradient text-on-primary shadow-subtle'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span>Modul Belajar</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('kajian')}
          className={cn(
            'h-10 flex items-center justify-center gap-2 rounded-pill text-xs font-extrabold transition-all duration-200 active:scale-[0.98]',
            activeTab === 'kajian'
              ? 'bg-primary-gradient text-on-primary shadow-subtle'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          <Tv className="w-4 h-4 shrink-0" />
          <span>Kajian Video</span>
        </button>
      </div>

      {/* Konten Tab Modul: Grid 3×2 Simetris & Tombol Seragam */}
      {activeTab === 'modul' && (
        <div className="space-y-5 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((m, idx) => {
              const Icon = m.icon;
              const inner = (
                <Card
                  hoverable
                  className="p-5 h-full flex flex-col justify-between bg-surface border border-border hover:border-primary/45 transition-all duration-200 shadow-card group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={cn(
                          'w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-subtle border border-black/5 dark:border-white/10 shrink-0',
                          m.bg,
                          m.textColor
                        )}
                      >
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <div className="text-right min-w-0">
                        <span className="font-arabic text-xs text-text-secondary/80 font-bold block leading-tight">
                          {m.arabic}
                        </span>
                        <span className="inline-block mt-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-pill bg-surface-alt border border-border text-text-secondary">
                          {m.badge}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base font-extrabold text-text-primary group-hover:text-primary-text transition-colors duration-150 tracking-tight leading-snug">
                        {m.title}
                      </h2>
                      <p className="text-xs text-text-secondary mt-1.5 leading-relaxed line-clamp-2 min-h-[2.4rem]">
                        {m.desc}
                      </p>
                    </div>
                  </div>

                  {/* Footer Seragam: Progres + Tombol h-10 Sama Rata */}
                  <div className="pt-3.5 mt-4 border-t border-border space-y-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-text-muted font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="truncate">{m.stats}</span>
                    </div>
                    <div className="w-full h-10 rounded-button bg-surface-alt group-hover:bg-primary-gradient group-hover:text-on-primary border border-border group-hover:border-transparent text-primary-text font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all duration-200">
                      <span>{m.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Card>
              );

              if (m.href) {
                return (
                  <Link
                    key={m.title}
                    href={m.href}
                    className="block h-full select-none animate-fade-in-up"
                    style={{ animationDelay: `${idx * 45}ms` }}
                  >
                    {inner}
                  </Link>
                );
              }
              return (
                <button
                  key={m.title}
                  type="button"
                  onClick={m.onClick}
                  className="block w-full h-full text-left select-none animate-fade-in-up"
                  style={{ animationDelay: `${idx * 45}ms` }}
                >
                  {inner}
                </button>
              );
            })}
          </div>

          {/* Mutiara Nasihat Belajar */}
          <Card className="p-5 border border-border bg-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-card">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-pastel-yellow/70 dark:bg-pastel-yellow/20 flex items-center justify-center shrink-0 border border-warning/20 shadow-subtle">
                <TasbihAnimated width={42} className="w-[42px] h-auto" />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-warning">
                  <Sparkles className="w-3 h-3 fill-warning" />
                  <span>Mutiara Hadits</span>
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-text-primary mt-0.5 leading-snug">
                  &ldquo;Sebaik-baik kalian adalah orang yang belajar Al-Qur&apos;an dan mengajarkannya.&rdquo;
                </h3>
                <p className="text-xs text-text-secondary mt-1">
                  HR. Bukhari no. 5027 dari Utsman bin Affan radhiyallahu &apos;anhu.
                </p>
              </div>
            </div>

            <Link
              href="/tajwid/"
              className="w-full sm:w-auto shrink-0 h-10 inline-flex items-center justify-center gap-1.5 text-xs font-extrabold text-on-primary px-5 rounded-button bg-primary-gradient shadow-subtle hover:opacity-95 transition-all active:scale-95"
            >
              <span>Belajar Tajwid</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>
        </div>
      )}

      {/* Konten Tab Kajian Video */}
      {activeTab === 'kajian' && (
        <div className="animate-fade-in">
          <VideoListView embedded />
        </div>
      )}
    </div>
  );
}
