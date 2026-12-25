'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  Clock,
  Moon,
  Sun,
  Sparkles,
  Flame,
  Shield,
  BookOpen,
  Library,
  Tv,
  HeartHandshake,
  Users,
  Smile,
  Activity,
  BedDouble,
  Star,
  Plus,
  Trash2,
  TrendingUp,
  TrendingDown,
  Minus,
  Award,
  BarChart3,
  ListChecks,
  Trophy,
  RotateCcw,
  X,
  CalendarDays,
  Lightbulb,
  Cloud,
  CloudOff,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/features/auth/authStore';
import { isFirebaseReady } from '@/lib/firebase';
import { syncUploadRamadhanState } from '@/features/sync/syncService';
import {
  formatYMD,
  getFastingsForDate,
  getHijriDetails,
} from '@/features/calendar/calendarService';
import {
  HangingLanternScene,
  MosqueSkylineAccent,
  FloatingLightMotes,
  RamadhanTrophyCrest,
  QuranRehalAnimated,
  BedugMasjidAnimated,
} from '@/features/home/components/HomeIslamicOrnaments';
import {
  RAMADHAN_CATEGORIES,
  RAMADHAN_LEVELS,
} from '../ramadhanData';
import {
  calculateStreak,
  computeBadges,
  computeProgressReport,
  createEmptyState,
  getAllTasks,
  getDayXp,
  getLevelInfo,
  getRamadhanCountdown,
  getTotalXp,
  loadRamadhanState,
  saveRamadhanState,
} from '../ramadhanService';
import type {
  RamadhanCategory,
  RamadhanIconKey,
  RamadhanStorageState,
  RamadhanTask,
  TrendDirection,
} from '../types';
import { cn } from '@/lib/utils';

type TabKey = 'checklist' | 'laporan' | 'level';

const ICON_COMPONENTS: Record<
  RamadhanIconKey,
  React.ComponentType<{ className?: string }>
> = {
  clock: Clock,
  moon: Moon,
  sun: Sun,
  sparkles: Sparkles,
  flame: Flame,
  shield: Shield,
  bookOpen: BookOpen,
  library: Library,
  tv: Tv,
  heartHandshake: HeartHandshake,
  users: Users,
  smile: Smile,
  activity: Activity,
  bedDouble: BedDouble,
  star: Star,
};

const DAY_LABELS = ['Ahd', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

function TrendBadge({ trend, delta }: { trend: TrendDirection; delta: number }) {
  if (trend === 'up') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-pill bg-pastel-green text-pastel-green-text border border-primary/25 tabular-nums">
        <TrendingUp className="w-3.5 h-3.5" />
        <span>+{delta}% Meningkat</span>
      </span>
    );
  }
  if (trend === 'down') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-pill bg-pastel-orange text-pastel-orange-text border border-orange-400/25 tabular-nums">
        <TrendingDown className="w-3.5 h-3.5" />
        <span>{delta}% Menurun</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-pill bg-pastel-blue text-pastel-blue-text border border-blue-400/25 tabular-nums">
      <Minus className="w-3.5 h-3.5" />
      <span>Stabil ({delta >= 0 ? `+${delta}` : delta}%)</span>
    </span>
  );
}

export function RoadToRamadhanView() {
  const [mounted, setMounted] = React.useState(false);
  const [state, setState] = React.useState<RamadhanStorageState>(createEmptyState);
  const [activeTab, setActiveTab] = React.useState<TabKey>('checklist');
  const [selectedYmd, setSelectedYmd] = React.useState<string>('');
  const [todayYmd, setTodayYmd] = React.useState<string>('');

  // Micro-feedback animasi XP & Level Up
  const [xpBurst, setXpBurst] = React.useState<{ taskId: string; xp: number; key: number } | null>(null);
  const [celebration, setCelebration] = React.useState<{ title: string; subtitle: string; key: number } | null>(null);
  const [checkedBounceId, setCheckedBounceId] = React.useState<string | null>(null);

  // Tambah kebiasaan kustom
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [customTitle, setCustomTitle] = React.useState('');
  const [customCat, setCustomCat] = React.useState<RamadhanCategory>('ibadah');
  const [customXp, setCustomXp] = React.useState<number>(15);

  // Konfirmasi reset aman tanpa window.confirm
  const [confirmReset, setConfirmReset] = React.useState(false);

  // Status sinkronisasi Cloud Google / Firebase
  const { user, openAuthModal } = useAuthStore();
  const [syncStatus, setSyncStatus] = React.useState<'local' | 'syncing' | 'synced'>('local');
  const uploadTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleCloudSync = React.useCallback(
    (nextState: RamadhanStorageState) => {
      const authUser = useAuthStore.getState().user;
      if (authUser.isGuest || !authUser.id || !isFirebaseReady()) {
        setSyncStatus('local');
        return;
      }
      setSyncStatus('syncing');
      if (uploadTimerRef.current) clearTimeout(uploadTimerRef.current);
      uploadTimerRef.current = setTimeout(async () => {
        const ok = await syncUploadRamadhanState(authUser.id, nextState);
        setSyncStatus(ok ? 'synced' : 'local');
      }, 450);
    },
    []
  );

  React.useEffect(() => {
    const now = new Date();
    const ymd = formatYMD(now);
    setTodayYmd(ymd);
    setSelectedYmd(ymd);
    setState(loadRamadhanState());
    setMounted(true);

    const authUser = useAuthStore.getState().user;
    if (!authUser.isGuest && authUser.id && isFirebaseReady()) {
      setSyncStatus('synced');
    }

    const onSynced = (e: Event) => {
      const detail = (e as CustomEvent<RamadhanStorageState>).detail;
      if (detail) setState(detail);
      else setState(loadRamadhanState());
      setSyncStatus('synced');
    };
    window.addEventListener('iqraRamadhanSynced', onSynced);
    return () => {
      window.removeEventListener('iqraRamadhanSynced', onSynced);
      if (uploadTimerRef.current) clearTimeout(uploadTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    if (!mounted) return;
    if (!user.isGuest && user.id && isFirebaseReady()) {
      setSyncStatus((prev) => (prev === 'syncing' ? prev : 'synced'));
    } else {
      setSyncStatus('local');
    }
  }, [mounted, user.isGuest, user.id]);

  const allTasks = React.useMemo(() => getAllTasks(state), [state]);

  const countdown = React.useMemo(() => {
    if (!mounted) return null;
    return getRamadhanCountdown(new Date());
  }, [mounted]);

  const totalXp = React.useMemo(() => getTotalXp(state.logs, allTasks), [state.logs, allTasks]);
  const levelInfo = React.useMemo(() => getLevelInfo(totalXp), [totalXp]);
  const streak = React.useMemo(
    () => (mounted ? calculateStreak(state.logs, allTasks, new Date()) : 0),
    [mounted, state.logs, allTasks]
  );
  const badges = React.useMemo(
    () => computeBadges(state.logs, totalXp, streak),
    [state.logs, totalXp, streak]
  );
  const report = React.useMemo(
    () => (mounted && countdown ? computeProgressReport(state.logs, allTasks, countdown, new Date()) : null),
    [mounted, countdown, state.logs, allTasks]
  );

  // Daftar 7 hari terakhir untuk pemilih tanggal
  const dateStrip = React.useMemo(() => {
    if (!mounted) return [];
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    return Array.from({ length: 7 }, (_, idx) => {
      const offset = 6 - idx;
      const d = new Date(base);
      d.setDate(base.getDate() - offset);
      const ymd = formatYMD(d);
      const done = (state.logs[ymd]?.completedIds || []).filter((id) =>
        allTasks.some((t) => t.id === id)
      ).length;
      return {
        ymd,
        dayShort: DAY_LABELS[d.getDay()],
        dateNum: d.getDate(),
        isToday: offset === 0,
        done,
        pct: allTasks.length > 0 ? Math.round((done / allTasks.length) * 100) : 0,
      };
    });
  }, [mounted, state.logs, allTasks]);

  const selectedDateInfo = React.useMemo(() => {
    if (!mounted || !selectedYmd) return null;
    const [y, m, d] = selectedYmd.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const hijri = getHijriDetails(dt);
    const fastings = getFastingsForDate(dt, hijri.day, hijri.month).filter(
      (f) => !f.isProhibited
    );
    const label = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(dt);
    return { dt, hijri, fastings, label };
  }, [mounted, selectedYmd]);

  const selectedCompletedIds = React.useMemo(
    () => state.logs[selectedYmd]?.completedIds || [],
    [state.logs, selectedYmd]
  );

  const selectedValidDone = React.useMemo(
    () => selectedCompletedIds.filter((id) => allTasks.some((t) => t.id === id)),
    [selectedCompletedIds, allTasks]
  );

  const selectedDayPct =
    allTasks.length > 0 ? Math.round((selectedValidDone.length / allTasks.length) * 100) : 0;
  const selectedDayXp = getDayXp(selectedValidDone, allTasks);

  const handleToggleTask = (task: RamadhanTask) => {
    if (!selectedYmd) return;

    let addedXp = false;
    let levelUpInfo: { level: number; name: string; desc: string } | null = null;
    let allDoneToday = false;
    let totalCountToday = 0;

    setState((prev) => {
      const tasksNow = getAllTasks(prev);
      const prevLevel = getLevelInfo(getTotalXp(prev.logs, tasksNow)).current.level;
      const currentIds = new Set(prev.logs[selectedYmd]?.completedIds || []);
      const wasDone = currentIds.has(task.id);

      if (wasDone) {
        currentIds.delete(task.id);
      } else {
        currentIds.add(task.id);
        addedXp = true;
      }

      const nowTs = Date.now();
      const updatedIds = Array.from(currentIds);
      const nextState: RamadhanStorageState = {
        ...prev,
        logs: {
          ...prev.logs,
          [selectedYmd]: { completedIds: updatedIds, updatedAt: nowTs },
        },
        updatedAt: nowTs,
      };
      saveRamadhanState(nextState);
      scheduleCloudSync(nextState);

      if (!wasDone) {
        const nextTotalXp = getTotalXp(nextState.logs, tasksNow);
        const nextLevel = getLevelInfo(nextTotalXp).current;
        const doneNow = updatedIds.filter((id) => tasksNow.some((t) => t.id === id)).length;
        totalCountToday = tasksNow.length;
        allDoneToday = doneNow === tasksNow.length;
        if (nextLevel.level > prevLevel) {
          levelUpInfo = { level: nextLevel.level, name: nextLevel.name, desc: nextLevel.desc };
        }
      }

      return nextState;
    });

    if (addedXp) {
      setCheckedBounceId(task.id);
      setXpBurst({ taskId: task.id, xp: task.xp, key: Date.now() });
      setTimeout(() => setCheckedBounceId((cur) => (cur === task.id ? null : cur)), 320);
      setTimeout(() => setXpBurst((cur) => (cur?.taskId === task.id ? null : cur)), 1000);
    }

    if (levelUpInfo) {
      const lv = levelUpInfo as { level: number; name: string; desc: string };
      setCelebration({
        title: `Naik Peringkat: Lv. ${lv.level} ${lv.name}!`,
        subtitle: lv.desc,
        key: Date.now(),
      });
    } else if (allDoneToday) {
      setCelebration({
        title: 'MasyaAllah, 100% Target Hari Ini Tercapai!',
        subtitle: `Semua ${totalCountToday} kebiasaan positif selesai. Semoga Allah berkahi dan istiqamahkan.`,
        key: Date.now(),
      });
    }
  };

  const handleAddCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = customTitle.trim();
    if (!title) return;
    const newTask: RamadhanTask = {
      id: `custom_${Date.now()}`,
      title,
      hint: 'Kebiasaan pribadi pilihanmu',
      category: customCat,
      xp: customXp,
      icon: 'star',
      isCustom: true,
    };
    setState((prev) => {
      const next: RamadhanStorageState = {
        ...prev,
        customTasks: [...prev.customTasks, newTask],
        updatedAt: Date.now(),
      };
      saveRamadhanState(next);
      scheduleCloudSync(next);
      return next;
    });
    setCustomTitle('');
    setShowAddForm(false);
  };

  const handleDeleteCustomTask = (id: string) => {
    setState((prev) => {
      const cleanedLogs: RamadhanStorageState['logs'] = {};
      for (const [k, v] of Object.entries(prev.logs)) {
        cleanedLogs[k] = {
          ...v,
          completedIds: (v.completedIds || []).filter((cid) => cid !== id),
        };
      }
      const next: RamadhanStorageState = {
        ...prev,
        customTasks: prev.customTasks.filter((t) => t.id !== id),
        logs: cleanedLogs,
        updatedAt: Date.now(),
      };
      saveRamadhanState(next);
      scheduleCloudSync(next);
      return next;
    });
  };

  const handleResetAll = () => {
    const nowTs = Date.now();
    const empty: RamadhanStorageState = {
      ...createEmptyState(),
      updatedAt: nowTs,
      resetAt: nowTs,
    };
    setState(empty);
    saveRamadhanState(empty);
    scheduleCloudSync(empty);
    setConfirmReset(false);
    setCelebration(null);
  };

  if (!mounted || !countdown || !report) {
    return (
      <div className="space-y-4 pb-8">
        <div className="h-44 rounded-card animate-shimmer-wave" />
        <div className="h-12 rounded-pill animate-shimmer-wave max-w-md" />
        <div className="h-72 rounded-card animate-shimmer-wave" />
      </div>
    );
  }

  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-3.5 sm:space-y-5 pb-8 animate-fade-in-up">
      {/* Top Breadcrumb + Status Sinkron Cloud */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary hover:text-primary-text transition-colors h-9 px-3 rounded-pill bg-surface border border-border shadow-subtle"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Beranda</span>
        </Link>

        <div className="flex items-center gap-2 flex-wrap">
          {!user.isGuest && isFirebaseReady() ? (
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-pill bg-pastel-green/70 text-primary-text border border-primary/20"
              title="Progres Road To Ramadhan tersinkron ke akun Google/Firebase"
            >
              <Cloud className={cn('w-3.5 h-3.5', syncStatus === 'syncing' && 'animate-pulse')} />
              <span>{syncStatus === 'syncing' ? 'Menyinkronkan...' : 'Tersinkron Google'}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-pill bg-surface border border-border hover:border-primary/40 text-text-secondary hover:text-primary-text transition-colors shadow-subtle active:scale-95"
              title="Masuk akun Google agar progres tersinkron lintas perangkat"
            >
              <CloudOff className="w-3.5 h-3.5" />
              <span>Lokal · Sinkron Google</span>
            </button>
          )}

          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-3 py-1 rounded-pill bg-pastel-green text-primary-text border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{countdown.phaseLabel}</span>
          </span>
        </div>
      </div>

      {/* ── HERO CARD: Ringkas, Modern & Hemat Ruang di Mobile ── */}
      <div className="relative isolate overflow-hidden rounded-card bg-primary-gradient text-[#0D3B13] shadow-elevated p-3.5 sm:p-5 card-highlight">
        <FloatingLightMotes />
        <HangingLanternScene className="absolute -top-2 -right-2 sm:right-3 w-[102px] sm:w-[152px] h-auto opacity-85 sm:opacity-95" />
        <MosqueSkylineAccent className="absolute bottom-0 right-0 w-[160px] sm:w-[235px] h-auto opacity-75" />

        <div className="relative z-10 space-y-2.5 sm:space-y-3.5">
          {/* Baris Hitung Mundur Padat & Rapi */}
          <div className="pr-20 sm:pr-44">
            {countdown.isRamadhanNow ? (
              <div className="flex items-center gap-2.5">
                <h1 className="text-[32px] sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none shrink-0">
                  H-{countdown.ramadhanDay}
                </h1>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold leading-tight truncate">
                    Ramadhan Hari ke-{countdown.ramadhanDay}
                  </div>
                  <div className="text-[11px] font-semibold opacity-80 truncate">
                    {countdown.daysRemaining} hari tersisa · {countdown.targetYear} H
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="text-[34px] sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none shrink-0">
                  {countdown.daysRemaining}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-base font-extrabold leading-tight">
                    Hari Menuju Ramadhan
                  </div>
                  <div className="text-[10.5px] sm:text-xs font-semibold opacity-80 leading-snug truncate">
                    1 Ramadhan {countdown.targetYear} H · {countdown.targetDateFormatted}
                  </div>
                </div>
              </div>
            )}

            <p className="hidden sm:block text-xs font-semibold opacity-85 max-w-xl leading-snug mt-1.5">
              {countdown.phaseMessage}
            </p>
          </div>

          {/* Kartu Level / XP Ringkas (Hemat Tinggi di Mobile) */}
          <div className="rounded-2xl bg-white/85 dark:bg-white/92 backdrop-blur-sm border border-white/75 p-2.5 sm:p-3.5 shadow-subtle flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 text-[#0D3B13]">
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <RamadhanTrophyCrest level={levelInfo.current.level} size={46} />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[13px] sm:text-base font-extrabold truncate">
                      {levelInfo.current.name}
                    </span>
                    <span dir="rtl" className="font-arabic text-[11px] sm:text-xs font-bold text-[#0F766E] leading-none shrink-0">
                      {levelInfo.current.arabic}
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-extrabold font-mono tabular-nums text-[#0F766E] shrink-0">
                    {totalXp} XP
                  </span>
                </div>

                {/* Progress Bar XP */}
                <div className="w-full h-2 rounded-pill bg-[#0D3B13]/15 overflow-hidden">
                  <div
                    className="h-full rounded-pill bg-gradient-to-r from-emerald-600 via-green-500 to-amber-400 transition-all duration-500 ease-out"
                    style={{ width: `${levelInfo.progressPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold opacity-80 gap-2">
                  <span className="truncate">
                    {levelInfo.next
                      ? `Menuju Lv.${levelInfo.next.level} ${levelInfo.next.name}`
                      : 'Peringkat Tertinggi Tercapai!'}
                  </span>
                  <span className="font-mono tabular-nums shrink-0">
                    {levelInfo.next
                      ? `${levelInfo.xpInLevel}/${levelInfo.xpForNext} XP`
                      : `${levelInfo.progressPct}%`}
                  </span>
                </div>
              </div>
            </div>

            {/* Ringkasan Streak, Hari Ini & Lencana (1 Baris Padat di Mobile) */}
            <div className="grid grid-cols-3 sm:flex items-center gap-1.5 sm:gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-[#0D3B13]/15 pt-2 sm:pt-0 sm:pl-3.5">
              <div className="inline-flex sm:flex-col items-center justify-center gap-1 sm:gap-0 px-1.5 sm:px-2.5 py-1 rounded-lg sm:rounded-xl bg-amber-100/85 border border-amber-300/60">
                <span className="text-[11px] sm:text-sm font-extrabold font-mono tabular-nums inline-flex items-center gap-0.5 text-amber-800 leading-none">
                  <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-500 text-amber-600" />
                  {streak}
                </span>
                <span className="text-[9.5px] sm:text-[10px] font-bold text-amber-900/80 leading-none">Streak</span>
              </div>
              <div className="inline-flex sm:flex-col items-center justify-center gap-1 sm:gap-0 px-1.5 sm:px-2.5 py-1 rounded-lg sm:rounded-xl bg-emerald-100/85 border border-emerald-300/60">
                <span className="text-[11px] sm:text-sm font-extrabold font-mono tabular-nums text-emerald-900 leading-none">
                  {report.todayPct}%
                </span>
                <span className="text-[9.5px] sm:text-[10px] font-bold text-emerald-900/80 leading-none">Hari Ini</span>
              </div>
              <div className="inline-flex sm:flex-col items-center justify-center gap-1 sm:gap-0 px-1.5 sm:px-2.5 py-1 rounded-lg sm:rounded-xl bg-sky-100/85 border border-sky-300/60">
                <span className="text-[11px] sm:text-sm font-extrabold font-mono tabular-nums text-sky-900 leading-none">
                  {unlockedBadgesCount}/{badges.length}
                </span>
                <span className="text-[9.5px] sm:text-[10px] font-bold text-sky-900/80 leading-none">Lencana</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Celebration Banner (Level Up / 100% Harian) ── */}
      {celebration && (
        <div
          key={celebration.key}
          className="relative overflow-hidden rounded-card border border-warning/40 bg-pastel-yellow/80 dark:bg-pastel-yellow/20 p-4 shadow-elevated flex items-center justify-between gap-3 animate-scale-in"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-11 h-11 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5 text-warning animate-check-bounce" />
              <Sparkles className="w-4 h-4 text-warning absolute -top-1 -right-1 animate-star-burst-pop" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-text-primary leading-snug">
                {celebration.title}
              </div>
              <p className="text-xs text-text-secondary mt-0.5 leading-snug">
                {celebration.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCelebration(null)}
            className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center text-text-secondary shrink-0"
            aria-label="Tutup ucapan selamat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── 3 Pill Tabs ── */}
      <div className="grid grid-cols-3 p-1 bg-surface-alt rounded-pill border border-border max-w-lg shadow-subtle">
        {[
          { key: 'checklist' as TabKey, label: 'Checklist', shortLabel: 'Checklist', icon: ListChecks },
          { key: 'laporan' as TabKey, label: 'Laporan', shortLabel: 'Laporan', icon: BarChart3 },
          { key: 'level' as TabKey, label: 'Level & Lencana', shortLabel: 'Level', icon: Award },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'h-9 sm:h-10 px-2 rounded-pill text-[11px] sm:text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98]',
                active
                  ? 'bg-primary-gradient text-on-primary shadow-subtle'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* TAB 1: CHECKLIST HARIAN                                            */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'checklist' && (
        <div className="space-y-4 animate-fade-in">
          {/* Pemilih Tanggal 7 Hari Terakhir */}
          <Card className="p-3.5 sm:p-4 bg-surface border-border shadow-card space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs font-extrabold text-text-primary">
                <CalendarDays className="w-4 h-4 text-primary-text" />
                <span>{selectedDateInfo?.label}</span>
                {selectedYmd === todayYmd && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-pastel-green text-primary-text">
                    Hari Ini
                  </span>
                )}
              </div>
              <span className="text-[11px] font-bold text-text-muted">
                {selectedDateInfo?.hijri.formatted}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {dateStrip.map((item) => {
                const isSelected = item.ymd === selectedYmd;
                return (
                  <button
                    key={item.ymd}
                    type="button"
                    onClick={() => setSelectedYmd(item.ymd)}
                    className={cn(
                      'py-2 px-1 rounded-xl border text-center transition-all duration-150 active:scale-95',
                      isSelected
                        ? 'bg-primary-gradient text-on-primary border-transparent shadow-subtle'
                        : 'bg-surface-alt border-border text-text-secondary hover:border-primary/40'
                    )}
                  >
                    <div className="text-[10px] font-bold opacity-85">{item.dayShort}</div>
                    <div className="text-xs sm:text-sm font-extrabold font-mono tabular-nums leading-tight mt-0.5">
                      {item.dateNum}
                    </div>
                    <div className="mt-1 flex justify-center">
                      <span
                        className={cn(
                          'w-1.5 h-1.5 rounded-full',
                          item.pct >= 70
                            ? isSelected ? 'bg-[#0D3B13]' : 'bg-success'
                            : item.done > 0
                              ? isSelected ? 'bg-[#0D3B13]/60' : 'bg-warning'
                              : isSelected ? 'bg-[#0D3B13]/25' : 'bg-border'
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Banner Puasa Sunnah Otomatis */}
            {selectedDateInfo && selectedDateInfo.fastings.length > 0 && (
              <div className="flex items-center gap-3 rounded-xl bg-pastel-yellow/70 dark:bg-pastel-yellow/15 border border-warning/30 px-3 py-2.5">
                <BedugMasjidAnimated width={38} className="w-[38px] h-auto shrink-0" />
                <div className="text-xs min-w-0">
                  <span className="font-extrabold text-pastel-yellow-text">
                    Jadwal Puasa Sunnah: {selectedDateInfo.fastings.map((f) => f.name).join(' & ')}
                  </span>
                  <p className="text-[11px] text-text-secondary mt-0.5">
                    Kesempatan emas latihan puasa menuju Ramadhan (+35 XP).
                  </p>
                </div>
              </div>
            )}

            {/* Progress Bar Harian */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-text-primary">
                  Progres: <span className="font-mono tabular-nums">{selectedValidDone.length}/{allTasks.length}</span> kebiasaan
                </span>
                <span className="text-primary-text font-mono tabular-nums">
                  {selectedDayPct}% · +{selectedDayXp} XP
                </span>
              </div>
              <div className="w-full h-2.5 rounded-pill bg-surface-alt overflow-hidden border border-border">
                <div
                  className="h-full rounded-pill bg-primary-gradient transition-all duration-300 ease-out"
                  style={{ width: `${selectedDayPct}%` }}
                />
              </div>
            </div>
          </Card>

          {/* Daftar Checklist per Kategori */}
          {RAMADHAN_CATEGORIES.map((cat) => {
            const catTasks = allTasks.filter((t) => t.category === cat.id);
            if (catTasks.length === 0) return null;
            const catDone = catTasks.filter((t) => selectedValidDone.includes(t.id)).length;

            return (
              <div key={cat.id} className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className={cn('text-[11px] font-extrabold px-2.5 py-0.5 rounded-pill border border-black/5 dark:border-white/10', cat.bg, cat.text)}>
                      {cat.label}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-text-muted font-mono tabular-nums">
                    {catDone}/{catTasks.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {catTasks.map((task) => {
                    const checked = selectedValidDone.includes(task.id);
                    const Icon = ICON_COMPONENTS[task.icon] || Star;
                    const showBurst = xpBurst?.taskId === task.id;
                    const isBouncing = checkedBounceId === task.id;

                    return (
                      <div
                        key={task.id}
                        className={cn(
                          'relative rounded-card border transition-all duration-200 shadow-card flex items-center gap-3 p-3.5 min-h-[64px]',
                          checked
                            ? 'bg-pastel-green/30 dark:bg-pastel-green/15 border-primary/45'
                            : 'bg-surface border-border hover:border-primary/35'
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleTask(task)}
                          aria-pressed={checked}
                          className="flex items-center gap-3 flex-1 min-w-0 text-left active:scale-[0.99] transition-transform"
                        >
                          {/* Checkbox Animasi */}
                          <span
                            className={cn(
                              'w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-150',
                              checked
                                ? 'bg-primary-gradient border-transparent text-on-primary shadow-subtle'
                                : 'bg-surface-alt border-border text-transparent',
                              isBouncing && 'animate-check-bounce'
                            )}
                          >
                            <Check className="w-4 h-4 stroke-[3]" />
                          </span>

                          {/* Ikon Kategori */}
                          <span className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', cat.bg, cat.text)}>
                            <Icon className="w-4 h-4" />
                          </span>

                          {/* Judul & Petunjuk */}
                          <div className="min-w-0 flex-1">
                            <div
                              className={cn(
                                'text-xs sm:text-sm font-extrabold leading-snug transition-colors',
                                checked ? 'text-primary-text line-through decoration-primary/50' : 'text-text-primary'
                              )}
                            >
                              {task.title}
                            </div>
                            <div className="text-[11px] text-text-secondary line-clamp-1 mt-0.5">
                              {task.hint}
                            </div>
                          </div>

                          {/* XP Badge */}
                          <span
                            className={cn(
                              'text-[10px] font-extrabold font-mono tabular-nums px-2 py-0.5 rounded-pill shrink-0 border',
                              checked
                                ? 'bg-primary-gradient text-on-primary border-transparent'
                                : 'bg-surface-alt text-text-secondary border-border'
                            )}
                          >
                            +{task.xp} XP
                          </span>
                        </button>

                        {/* Hapus Kebiasaan Kustom */}
                        {task.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomTask(task.id)}
                            className="w-8 h-8 rounded-lg hover:bg-danger/10 text-text-muted hover:text-danger flex items-center justify-center shrink-0 transition-colors"
                            aria-label={`Hapus ${task.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Animasi +XP Melayang Saat Dicentang */}
                        {showBurst && xpBurst && (
                          <span
                            key={xpBurst.key}
                            className="pointer-events-none absolute right-4 -top-1 text-xs font-extrabold px-2 py-0.5 rounded-pill bg-amber-400 text-[#0D3B13] shadow-elevated animate-xp-pop z-20"
                          >
                            +{xpBurst.xp} XP
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Tambah Kebiasaan Kustom */}
          <Card className="p-4 bg-surface border-border shadow-card">
            {!showAddForm ? (
              <button
                type="button"
                onClick={() => setShowAddForm(true)}
                className="w-full h-11 rounded-button border border-dashed border-primary/50 bg-pastel-green/20 hover:bg-pastel-green/40 text-primary-text text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.99]"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kebiasaan Positif Sendiri</span>
              </button>
            ) : (
              <form onSubmit={handleAddCustomTask} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-text-primary">
                    Kebiasaan Baru
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="text-xs font-bold text-text-muted hover:text-text-primary"
                  >
                    Tutup
                  </button>
                </div>

                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  maxLength={60}
                  placeholder="Contoh: Kurangi scroll medsos, hafalan 3 ayat, minum 8 gelas air..."
                  className="w-full h-11 px-3.5 rounded-input bg-surface-alt border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/40"
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={customCat}
                    onChange={(e) => setCustomCat(e.target.value as RamadhanCategory)}
                    className="h-10 px-3 rounded-input bg-surface-alt border border-border text-xs font-bold text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    {RAMADHAN_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  <select
                    value={customXp}
                    onChange={(e) => setCustomXp(Number(e.target.value))}
                    className="h-10 px-3 rounded-input bg-surface-alt border border-border text-xs font-bold text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    <option value={10}>Ringan (+10 XP)</option>
                    <option value={15}>Sedang (+15 XP)</option>
                    <option value={20}>Menantang (+20 XP)</option>
                    <option value={25}>Utama (+25 XP)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto h-10 px-5 rounded-button bg-primary-gradient text-on-primary text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-subtle active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Simpan Kebiasaan</span>
                </button>
              </form>
            )}
          </Card>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* TAB 2: LAPORAN PENINGKATAN / PENURUNAN & SARAN                     */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'laporan' && (
        <div className="space-y-4 animate-fade-in">
          {/* 2 Kartu Perbandingan Tren */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-text-muted">
                Hari Ini vs Kemarin
              </div>
              <div className="flex items-end justify-between gap-2 flex-wrap">
                <div>
                  <span className="text-3xl font-extrabold font-mono tabular-nums text-text-primary">
                    {report.todayPct}%
                  </span>
                  <span className="text-xs text-text-secondary ml-2 font-semibold">
                    (kemarin {report.yesterdayPct}%)
                  </span>
                </div>
                <TrendBadge trend={report.dayTrend} delta={report.deltaDayPct} />
              </div>
              <p className="text-[11px] text-text-secondary">
                {report.todayCompleted} dari {report.totalTasks} kebiasaan selesai ·{' '}
                <strong className="text-primary-text">+{report.todayXp} XP</strong> (kemarin +{report.yesterdayXp} XP)
              </p>
            </Card>

            <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-text-muted">
                Rata-rata 7 Hari vs Pekan Lalu
              </div>
              <div className="flex items-end justify-between gap-2 flex-wrap">
                <div>
                  <span className="text-3xl font-extrabold font-mono tabular-nums text-text-primary">
                    {report.weekAvgPct}%
                  </span>
                  <span className="text-xs text-text-secondary ml-2 font-semibold">
                    (lalu {report.prevWeekAvgPct}%)
                  </span>
                </div>
                <TrendBadge trend={report.weekTrend} delta={report.deltaWeekPct} />
              </div>
              <p className="text-[11px] text-text-secondary">
                Aktif <strong className="text-text-primary">{report.activeDaysCount}/7 hari</strong> pekan ini · Streak saat ini{' '}
                <strong className="text-warning">{streak} hari</strong>
              </p>
            </Card>
          </div>

          {/* Grafik Batang 7 Hari Terakhir (Pure CSS, Ultra Ringan) */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-text-primary">
                  Grafik Konsistensi 7 Hari Terakhir
                </h2>
                <p className="text-xs text-text-secondary">
                  Persentase kebiasaan yang berhasil kamu centang setiap hari.
                </p>
              </div>
              <BarChart3 className="w-5 h-5 text-primary-text shrink-0" />
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-44 pt-6 border-b border-border pb-2">
              {report.dailySeries.map((pt) => (
                <div key={pt.ymd} className="flex flex-col items-center justify-end h-full gap-1.5">
                  <span className="text-[10px] font-extrabold font-mono tabular-nums text-text-secondary">
                    {pt.pct}%
                  </span>
                  <div className="w-full max-w-[34px] flex-1 bg-surface-alt rounded-t-lg overflow-hidden flex items-end border border-border/60">
                    <div
                      className={cn(
                        'w-full rounded-t-lg transition-all duration-500 ease-out',
                        pt.isToday
                          ? 'bg-primary-gradient'
                          : pt.pct >= 70
                            ? 'bg-emerald-500/85'
                            : pt.pct > 0
                              ? 'bg-amber-400/85'
                              : 'bg-transparent'
                      )}
                      style={{ height: `${Math.max(pt.pct > 0 ? 6 : 0, pt.pct)}%` }}
                    />
                  </div>
                  <div className={cn('text-[10px] font-bold leading-tight text-center', pt.isToday ? 'text-primary-text' : 'text-text-muted')}>
                    <div>{pt.dayShort}</div>
                    <div className="font-mono tabular-nums">{pt.dateNum}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Rincian Per Kategori */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3.5">
            <h2 className="text-sm sm:text-base font-extrabold text-text-primary">
              Rincian Per Kategori (7 Hari)
            </h2>
            <div className="space-y-3">
              {report.categoryStats.map((cs) => (
                <div key={cs.category.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-text-primary">{cs.category.label}</span>
                    <span className="font-mono font-extrabold tabular-nums text-text-secondary">
                      {cs.pct}% ({cs.completedCount}/{cs.possibleCount})
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-pill bg-surface-alt overflow-hidden">
                    <div
                      className={cn('h-full rounded-pill transition-all duration-500 ease-out', cs.category.barColor)}
                      style={{ width: `${cs.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Kesimpulan & Saran Peningkatan */}
          <Card className="relative overflow-hidden p-5 bg-surface border border-primary/25 shadow-card space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 flex-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-pill bg-pastel-yellow text-pastel-yellow-text">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Kesimpulan &amp; Saran</span>
                </span>
                <h2 className="text-base sm:text-lg font-extrabold text-text-primary leading-snug pt-0.5">
                  {report.conclusionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {report.conclusionBody}
                </p>
              </div>
              <QuranRehalAnimated width={74} className="w-[58px] sm:w-[74px] h-auto shrink-0" />
            </div>

            <div className="pt-3 border-t border-border space-y-2">
              <div className="text-xs font-extrabold text-text-primary">
                Rekomendasi untuk Ditingkatkan:
              </div>
              <ul className="space-y-2">
                {report.suggestions.map((tip, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed bg-surface-alt/70 border border-border rounded-xl p-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-pastel-green text-primary-text text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* TAB 3: LEVEL, PERINGKAT & LENCANA                                  */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'level' && (
        <div className="space-y-4 animate-fade-in">
          {/* Tangga 7 Peringkat */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-text-primary">
                  Tangga Peringkat Road To Ramadhan
                </h2>
                <p className="text-xs text-text-secondary">
                  Kumpulkan XP dari setiap kebiasaan positif harian untuk naik level.
                </p>
              </div>
              <span className="text-xs font-extrabold font-mono text-primary-text bg-pastel-green px-3 py-1 rounded-pill border border-primary/20 shrink-0">
                {totalXp} XP
              </span>
            </div>

            <div className="space-y-2.5">
              {RAMADHAN_LEVELS.map((lvl) => {
                const isCurrent = lvl.level === levelInfo.current.level;
                const isUnlocked = totalXp >= lvl.minXp;
                return (
                  <div
                    key={lvl.level}
                    className={cn(
                      'rounded-xl border p-3.5 flex items-center gap-3 transition-all',
                      isCurrent
                        ? 'bg-pastel-green/30 dark:bg-pastel-green/15 border-primary ring-2 ring-primary/20 shadow-subtle'
                        : isUnlocked
                          ? 'bg-surface-alt/70 border-primary/25'
                          : 'bg-surface-alt/30 border-border opacity-70'
                    )}
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl bg-gradient-to-br text-white font-extrabold text-xs flex flex-col items-center justify-center leading-none shrink-0 shadow-subtle',
                        isUnlocked ? lvl.badgeColor : 'from-slate-400 to-slate-500 grayscale'
                      )}
                    >
                      <span className="text-[8px] opacity-85">LV</span>
                      <span className="text-sm font-mono">{lvl.level}</span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-extrabold text-text-primary">
                          {lvl.name}
                        </span>
                        <span dir="rtl" className="font-arabic text-xs font-bold text-primary-text">
                          {lvl.arabic}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-primary-gradient text-on-primary">
                            Saat Ini
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-text-secondary mt-0.5 leading-snug">
                        {lvl.desc}
                      </p>
                    </div>

                    <span className="text-[11px] font-extrabold font-mono tabular-nums text-text-muted shrink-0">
                      {lvl.minXp} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* 8 Lencana Pencapaian */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-extrabold text-text-primary">
                Lencana Pencapaian
              </h2>
              <span className="text-xs font-bold text-text-muted font-mono tabular-nums">
                {unlockedBadgesCount} / {badges.length} terbuka
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {badges.map((b) => {
                const toneBg = {
                  emerald: 'bg-pastel-green text-pastel-green-text',
                  yellow: 'bg-pastel-yellow text-pastel-yellow-text',
                  purple: 'bg-pastel-purple text-pastel-purple-text',
                  cyan: 'bg-pastel-cyan text-pastel-cyan-text',
                  orange: 'bg-pastel-orange text-pastel-orange-text',
                  pink: 'bg-pastel-pink text-pastel-pink-text',
                }[b.tone];

                return (
                  <div
                    key={b.id}
                    className={cn(
                      'rounded-card border p-3.5 text-center space-y-2 transition-all',
                      b.unlocked
                        ? 'bg-surface border-primary/35 shadow-card'
                        : 'bg-surface-alt/40 border-border opacity-65'
                    )}
                  >
                    <div
                      className={cn(
                        'w-11 h-11 mx-auto rounded-full flex items-center justify-center shadow-subtle',
                        b.unlocked ? toneBg : 'bg-surface-alt text-text-muted'
                      )}
                    >
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-extrabold text-text-primary leading-snug">
                      {b.title}
                    </div>
                    <p className="text-[10px] text-text-secondary leading-snug line-clamp-2">
                      {b.desc}
                    </p>
                    <span
                      className={cn(
                        'inline-block text-[10px] font-extrabold font-mono px-2 py-0.5 rounded-pill',
                        b.unlocked
                          ? 'bg-primary-gradient text-on-primary'
                          : 'bg-surface-alt text-text-muted border border-border'
                      )}
                    >
                      {b.unlocked ? '✓ Terbuka' : b.progressLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Reset Data (Konfirmasi 2 Langkah Tanpa window.confirm) */}
          <Card className="p-4 bg-surface border-border shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold text-text-primary">
                {!user.isGuest && isFirebaseReady()
                  ? 'Tersimpan Lokal & Tersinkron ke Akun Google'
                  : 'Data Disimpan Lokal di Perangkat'}
              </div>
              <p className="text-[11px] text-text-secondary mt-0.5">
                {!user.isGuest && isFirebaseReady()
                  ? 'Progres checklist, XP, level, dan kebiasaan kustom dicadangkan otomatis ke cloud dan tetap jalan offline.'
                  : 'Masuk dengan akun Google agar progres Road To Ramadhan otomatis tersinkron lintas perangkat.'}
              </p>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="h-9 px-3.5 rounded-button border border-border bg-surface-alt text-xs font-bold text-text-secondary hover:text-danger hover:border-danger/40 inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progres</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="h-9 px-3.5 rounded-button bg-danger text-white text-xs font-extrabold active:scale-95"
                >
                  Ya, Hapus Semua
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="h-9 px-3 rounded-button border border-border bg-surface-alt text-xs font-bold text-text-secondary"
                >
                  Batal
                </button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
