'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Copy,
  MapPin,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import {
  FloatingLightMotes,
  KaabaTawafSceneAnimated,
  MosqueSkylineAccent,
} from '@/features/home/components/HomeIslamicOrnaments';
import type { HajjTab, ManasikMode } from '../types';
import {
  HAJJ_STEPS,
  HAJJ_TYPES,
  IHRAM_PROHIBITIONS,
  MANASIK_DUA_COLLECTION,
  MIQAT_LOCATIONS,
  RUKUN_HAJI,
  RUKUN_UMRAH,
  SYARAT_WAJIB_HAJI,
  UMRAH_STEPS,
  WAJIB_HAJI,
  WAJIB_UMRAH,
} from '../hajjData';

const PROGRESS_STORAGE_KEY = 'iqra_manasik_learned_v1';

export function HajjUmrahView() {
  const [mode, setMode] = React.useState<ManasikMode>('umrah');
  const [activeTab, setActiveTab] = React.useState<HajjTab>('manasik');
  const [selectedHajjType, setSelectedHajjType] = React.useState<'tamattu' | 'ifrad' | 'qiran'>('tamattu');
  const [expandedStepIds, setExpandedStepIds] = React.useState<Record<string, boolean>>({
    'umrah-1-ihram': true,
    'haji-1-tarwiyah': true,
  });
  const [learnedSteps, setLearnedSteps] = React.useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        setLearnedSteps(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const toggleLearned = (stepId: string) => {
    setLearnedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetProgress = () => {
    setLearnedSteps({});
    try {
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {}
  };

  const toggleExpand = (stepId: string) => {
    setExpandedStepIds((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const handleCopyDua = async (key: string, arabic: string, latin: string, translation: string) => {
    try {
      await navigator.clipboard.writeText(`${arabic}\n${latin}\n"${translation}"`);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {}
  };

  const currentSteps = mode === 'umrah' ? UMRAH_STEPS : HAJJ_STEPS;
  const completedCount = currentSteps.filter((s) => learnedSteps[s.id]).length;
  const progressPercent = Math.round((completedCount / currentSteps.length) * 100);

  return (
    <div className="space-y-4 sm:space-y-5 pb-8 animate-fade-in-up">
      {/* Navigasi Atas */}
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-primary-text px-3 py-1.5 rounded-pill bg-surface border border-border transition-colors active:scale-95"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Beranda</span>
        </Link>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-primary-text bg-pastel-green px-3 py-1 rounded-pill border border-primary/25">
          <Sparkles className="w-3 h-3" />
          <span>Tuntunan Kemenag RI &amp; Sunnah</span>
        </span>
      </div>

      {/* Hero Card Modern Ringkas dengan Animasi Ka'bah & Orbit Thawaf */}
      <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 text-white p-4 sm:p-6 shadow-elevated border border-emerald-500/30">
        <FloatingLightMotes />
        <MosqueSkylineAccent className="absolute -bottom-1 right-0 opacity-30" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill bg-amber-400/20 border border-amber-300/35 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider">
              <span>🕋 Panduan Manasik Lengkap</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight leading-snug">
              Panduan Ibadah Haji &amp; Umrah
            </h1>
            <p className="text-[11.5px] sm:text-xs text-emerald-100/90 leading-relaxed max-w-xl">
              Pelajari tata cara berurutan, rukun, wajib, miqat, larangan ihram, hingga doa-doa shahih sesuai standar manasik.
            </p>
          </div>

          <div className="shrink-0">
            <KaabaTawafSceneAnimated width={108} className="sm:scale-110" />
          </div>
        </div>

        {/* Switcher Mode Umrah vs Haji + Progress Bar Simulasi Belajar */}
        <div className="relative z-10 mt-3.5 pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-pill bg-black/25 border border-white/15 sm:w-72">
            <button
              type="button"
              onClick={() => setMode('umrah')}
              className={`py-1.5 px-3 rounded-pill text-xs font-extrabold transition-all active:scale-95 ${
                mode === 'umrah'
                  ? 'bg-primary-gradient text-on-primary shadow-subtle'
                  : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              🕋 Manasik Umrah
            </button>
            <button
              type="button"
              onClick={() => setMode('haji')}
              className={`py-1.5 px-3 rounded-pill text-xs font-extrabold transition-all active:scale-95 ${
                mode === 'haji'
                  ? 'bg-primary-gradient text-on-primary shadow-subtle'
                  : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              ⛺ Manasik Haji
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5 text-[11px]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-emerald-100/85 font-semibold">
                Progres Belajar {mode === 'umrah' ? 'Umrah' : 'Haji'}:
              </span>
              <span className="font-mono font-extrabold text-amber-300 tabular-nums">
                {completedCount}/{currentSteps.length} ({progressPercent}%)
              </span>
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                title="Reset progres checklist manasik"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-pill bg-white/10 hover:bg-white/20 text-[10px] font-bold text-emerald-100 transition-colors"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Navigasi Tab Materi */}
      <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-card bg-surface border border-border shadow-subtle">
        {[
          { id: 'manasik' as HajjTab, label: 'Tata Cara', icon: Compass },
          { id: 'rukun' as HajjTab, label: 'Rukun & Wajib', icon: CheckCircle2 },
          { id: 'miqat-larangan' as HajjTab, label: 'Miqat & Ihram', icon: ShieldAlert },
          { id: 'doa' as HajjTab, label: 'Doa Shahih', icon: BookOpen },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1.5 rounded-button text-[11px] sm:text-xs font-extrabold transition-all active:scale-95 ${
                active
                  ? 'bg-primary-gradient text-on-primary shadow-subtle'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-alt'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: TATA CARA (STEP-BY-STEP INTERAKTIF) ─────────────────── */}
      {activeTab === 'manasik' && (
        <div className="space-y-4 animate-fade-in">
          {/* Penjelasan 3 Macam Haji khusus ketika mode === 'haji' */}
          {mode === 'haji' && (
            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h2 className="text-sm font-extrabold text-text-primary">
                    3 Cara Pelaksanaan Ibadah Haji
                  </h2>
                  <p className="text-[11px] text-text-secondary">
                    Pilih salah satu metode pelaksanaan haji untuk melihat perbedaannya
                  </p>
                </div>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-pill bg-pastel-yellow text-amber-800 dark:text-amber-200 border border-amber-400/30">
                  8 – 13 Dzulhijjah
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {HAJJ_TYPES.map((ht) => {
                  const active = selectedHajjType === ht.id;
                  return (
                    <button
                      key={ht.id}
                      type="button"
                      onClick={() => setSelectedHajjType(ht.id)}
                      className={`p-2.5 rounded-button border text-left transition-all active:scale-95 ${
                        active
                          ? 'bg-pastel-green border-primary ring-1 ring-primary/35'
                          : 'bg-surface-alt border-border hover:border-primary/30'
                      }`}
                    >
                      <div className="text-xs font-extrabold text-text-primary">{ht.name}</div>
                      <div className="font-arabic text-xs text-primary-text">{ht.arabicName}</div>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const info = HAJJ_TYPES.find((h) => h.id === selectedHajjType) || HAJJ_TYPES[0];
                return (
                  <div className="p-3.5 rounded-card bg-surface-alt border border-border space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-extrabold text-primary-text">{info.badge}</span>
                      <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-pill bg-surface border border-border text-text-primary">
                        {info.damStatus}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">{info.description}</p>
                    <div className="space-y-1 pt-1">
                      {info.flow.map((fl, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11.5px] text-text-primary">
                          <span className="w-4 h-4 rounded-full bg-primary/15 text-primary-text font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{fl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </Card>
          )}

          {/* Daftar Langkah Manasik Urut */}
          <div className="space-y-3">
            {currentSteps.map((step) => {
              const isExpanded = !!expandedStepIds[step.id];
              const isLearned = !!learnedSteps[step.id];
              const statusColor =
                step.statusType === 'Rukun'
                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                  : step.statusType === 'Wajib'
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                  : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30';

              return (
                <Card
                  key={step.id}
                  className={`p-0 overflow-hidden border transition-all duration-200 shadow-card ${
                    isLearned
                      ? 'border-primary/50 bg-pastel-green/20'
                      : 'border-border bg-surface'
                  }`}
                >
                  {/* Header Langkah */}
                  <div
                    onClick={() => toggleExpand(step.id)}
                    className="p-4 flex items-start justify-between gap-3 cursor-pointer select-none hover:bg-surface-alt/50 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 shadow-subtle ${
                          isLearned
                            ? 'bg-primary-gradient text-on-primary animate-check-bounce'
                            : 'bg-surface-alt text-text-primary border border-border'
                        }`}
                      >
                        {isLearned ? <Check className="w-4 h-4 stroke-[3]" /> : step.order}
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-surface-alt border border-border text-text-secondary">
                            {step.timingBadge}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-pill border ${statusColor}`}
                          >
                            {step.statusType}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-text-primary leading-snug">
                          {step.title}
                        </h3>
                        <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
                          <MapPin className="w-3 h-3 text-primary-text shrink-0" />
                          <span className="truncate">{step.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span dir="rtl" className="font-arabic text-sm text-primary-text hidden sm:block">
                        {step.arabicTitle}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-text-muted transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-primary-text' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {/* Ringkasan selalu tampak */}
                  <div className="px-4 pb-3.5 text-xs text-text-secondary leading-relaxed">
                    {step.summary}
                  </div>

                  {/* Rincian saat dibuka */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-3 border-t border-border/80 space-y-3.5 bg-surface-alt/35 animate-fade-in">
                      <div className="space-y-2">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-text-secondary">
                          Tata Cara &amp; Ketentuan Syar&apos;i:
                        </div>
                        {step.details.map((d, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-text-primary leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>

                      {step.tips && (
                        <div className="p-3 rounded-button bg-pastel-yellow/55 border border-amber-400/35 text-[11.5px] text-text-primary leading-relaxed">
                          <span className="font-extrabold text-amber-800 dark:text-amber-300">
                            💡 Catatan Praktis Jamaah:{' '}
                          </span>
                          {step.tips}
                        </div>
                      )}

                      {step.dua && (
                        <div className="p-3.5 rounded-card bg-surface border border-primary/25 space-y-2.5 shadow-subtle">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-extrabold text-primary-text">
                              🤲 {step.dua.label}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyDua(
                                  step.id,
                                  step.dua!.arabic,
                                  step.dua!.latin,
                                  step.dua!.translation
                                )
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-surface-alt hover:bg-pastel-green border border-border text-[10.5px] font-bold text-text-primary transition-colors active:scale-95"
                            >
                              {copiedKey === step.id ? (
                                <>
                                  <Check className="w-3 h-3 text-success" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Salin</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p
                            dir="rtl"
                            className="font-arabic text-xl sm:text-2xl text-text-primary text-right leading-[2.3]"
                          >
                            {step.dua.arabic}
                          </p>
                          <p className="text-xs italic font-semibold text-primary-text leading-relaxed">
                            {step.dua.latin}
                          </p>
                          <p className="text-xs text-text-secondary leading-relaxed">
                            &ldquo;{step.dua.translation}&rdquo;
                          </p>
                          <div className="text-[10.5px] text-text-muted font-medium">
                            Sumber: {step.dua.source}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => toggleLearned(step.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill text-xs font-extrabold transition-all active:scale-95 ${
                            isLearned
                              ? 'bg-primary-gradient text-on-primary shadow-subtle'
                              : 'bg-surface border border-border text-text-primary hover:border-primary/40'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isLearned ? 'Sudah Dipahami ✓' : 'Tandai Sudah Dipahami'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ── TAB 2: RUKUN, WAJIB & SYARAT ──────────────────────────────── */}
      {activeTab === 'rukun' && (
        <div className="space-y-4 animate-fade-in">
          {/* Pembeda Penting Rukun vs Wajib */}
          <Card className="p-4 bg-pastel-green/35 border-primary/30 space-y-2">
            <h2 className="text-xs sm:text-sm font-extrabold text-text-primary">
              Perbedaan Mendasar Rukun vs Wajib dalam Manasik
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-button bg-surface border border-rose-500/25">
                <div className="font-extrabold text-rose-600 dark:text-rose-300 mb-1">
                  1. Rukun Haji / Umrah
                </div>
                <p className="text-text-secondary leading-relaxed">
                  <strong>Wajib dikerjakan sendiri.</strong> Jika ditinggalkan salah satunya, maka ibadah Haji/Umrah <strong>tidak sah</strong> dan tidak dapat ditebus/diganti dengan membayar Dam.
                </p>
              </div>
              <div className="p-3 rounded-button bg-surface border border-amber-500/25">
                <div className="font-extrabold text-amber-700 dark:text-amber-300 mb-1">
                  2. Wajib Haji / Umrah
                </div>
                <p className="text-text-secondary leading-relaxed">
                  Jika terlewat atau ditinggalkan karena udzur, ibadah Haji/Umrah <strong>tetap sah</strong>, namun <strong>wajib membayar Dam</strong> (denda penyembelihan hewan/puasa) serta berdosa bila sengaja.
                </p>
              </div>
            </div>
          </Card>

          {/* Syarat Wajib */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-2.5">
            <h3 className="text-sm font-extrabold text-text-primary">
              5 Syarat Wajib Haji &amp; Umrah
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SYARAT_WAJIB_HAJI.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-button bg-surface-alt border border-border text-xs text-text-primary"
                >
                  <span className="w-5 h-5 rounded-full bg-pastel-green text-primary-text font-extrabold text-[11px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{s}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Perbandingan Rukun Haji (6) & Rukun Umrah (5) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-text-primary">6 Rukun Haji</h3>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-rose-500/15 text-rose-700 dark:text-rose-300">
                  Penentu Sah Haji
                </span>
              </div>
              <div className="space-y-2">
                {RUKUN_HAJI.map((r) => (
                  <div key={r.number} className="p-3 rounded-button bg-surface-alt border border-border space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-text-primary">
                        {r.number}. {r.title}
                      </span>
                      <span dir="rtl" className="font-arabic text-sm text-primary-text">
                        {r.arabic}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-text-secondary leading-relaxed">{r.explanation}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-text-primary">5 Rukun Umrah</h3>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-pastel-green text-primary-text">
                  Tanpa Wukuf
                </span>
              </div>
              <div className="space-y-2">
                {RUKUN_UMRAH.map((r) => (
                  <div key={r.number} className="p-3 rounded-button bg-surface-alt border border-border space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-text-primary">
                        {r.number}. {r.title}
                      </span>
                      <span dir="rtl" className="font-arabic text-sm text-primary-text">
                        {r.arabic}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-text-secondary leading-relaxed">{r.explanation}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Wajib Haji & Wajib Umrah */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-2.5">
              <h3 className="text-sm font-extrabold text-text-primary">7 Wajib Haji</h3>
              <div className="space-y-2">
                {WAJIB_HAJI.map((w, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-text-primary">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{w}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-2.5">
              <h3 className="text-sm font-extrabold text-text-primary">2 Wajib Umrah</h3>
              <div className="space-y-2">
                {WAJIB_UMRAH.map((w, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-text-primary">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{w}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-3 rounded-button bg-surface-alt border border-border text-[11.5px] text-text-secondary leading-relaxed">
                <strong>Catatan Dam / Fidyah:</strong> Pelanggaran larangan ihram seperti mencukur rambut atau memakai pakaian berjahit karena udzur sakit dikenakan <em>Fidyah Adza</em> (pilihan: puasa 3 hari, memberi makan 6 orang miskin di Tanah Haram masing-masing ½ sha&apos;, atau menyembelih 1 ekor kambing — QS. Al-Baqarah: 196).
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ── TAB 3: MIQAT & LARANGAN IHRAM ─────────────────────────────── */}
      {activeTab === 'miqat-larangan' && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
            <div>
              <h2 className="text-sm font-extrabold text-text-primary">
                Daftar Miqat Makani (Batas Tempat Memulai Niat Ihram)
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Miqat Zamani Umrah berlaku sepanjang tahun, sedangkan Miqat Zamani Haji dimulai sejak 1 Syawal hingga terbit fajar 10 Dzulhijjah.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MIQAT_LOCATIONS.map((m) => (
                <div
                  key={m.name}
                  className="p-3.5 rounded-card bg-surface-alt border border-border space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-extrabold text-text-primary">{m.name}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-pill bg-pastel-green text-primary-text shrink-0">
                      {m.distanceFromMakkah}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-primary-text">{m.modernName}</div>
                  <p className="text-[11.5px] text-text-secondary leading-relaxed">
                    {m.designatedFor}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3.5">
            <div>
              <h2 className="text-sm font-extrabold text-text-primary">
                Larangan Selama Berpakaian &amp; Berniat Ihram
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Berlaku sejak mengucapkan niat ihram di Miqat hingga selesai Tahallul.
              </p>
            </div>
            <div className="space-y-3">
              {IHRAM_PROHIBITIONS.map((group) => (
                <div
                  key={group.id}
                  className="p-3.5 rounded-card bg-surface-alt border border-border space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-extrabold text-text-primary">{group.target}</h3>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                      {group.badge}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {group.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                        <span className="text-rose-500 font-extrabold mt-0.5">✕</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* ── TAB 4: KUMPULAN DOA & DZIKIR MANASIK SHAHIH ───────────────── */}
      {activeTab === 'doa' && (
        <div className="space-y-3 animate-fade-in">
          {MANASIK_DUA_COLLECTION.map((d, idx) => {
            const key = `doa-col-${idx}`;
            return (
              <Card key={key} className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-extrabold text-text-primary">
                    {d.label}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopyDua(key, d.arabic, d.latin, d.translation)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-surface-alt hover:bg-pastel-green border border-border text-[11px] font-bold text-text-primary transition-colors active:scale-95 shrink-0"
                  >
                    {copiedKey === key ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Doa</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 rounded-card bg-surface-alt/70 border border-border">
                  <p
                    dir="rtl"
                    className="font-arabic text-xl sm:text-2xl text-text-primary text-right leading-[2.35]"
                  >
                    {d.arabic}
                  </p>
                </div>

                <p className="text-xs italic font-semibold text-primary-text leading-relaxed">
                  {d.latin}
                </p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  &ldquo;{d.translation}&rdquo;
                </p>
                <div className="text-[10.5px] text-text-muted font-medium pt-1 border-t border-border/60">
                  Rujukan: {d.source}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
