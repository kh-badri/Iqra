import { formatYMD, getHijriDetails } from '@/features/calendar/calendarService';
import {
  CATEGORY_MAP,
  DEFAULT_RAMADHAN_TASKS,
  RAMADHAN_CATEGORIES,
  RAMADHAN_LEVELS,
  STORAGE_KEY,
} from './ramadhanData';
import type {
  CategoryStat,
  DailySeriesPoint,
  RamadhanBadge,
  RamadhanCountdown,
  RamadhanLevelInfo,
  RamadhanProgressReport,
  RamadhanStorageState,
  RamadhanTask,
  TrendDirection,
} from './types';

const DAY_SHORTS = ['Ahd', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function createEmptyState(): RamadhanStorageState {
  return {
    logs: {},
    customTasks: [],
    version: 1,
  };
}

export function loadRamadhanState(): RamadhanStorageState {
  if (typeof window === 'undefined') return createEmptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<RamadhanStorageState>;
    return {
      logs: parsed.logs && typeof parsed.logs === 'object' ? parsed.logs : {},
      customTasks: Array.isArray(parsed.customTasks) ? parsed.customTasks : [],
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0,
      resetAt: typeof parsed.resetAt === 'number' ? parsed.resetAt : 0,
    };
  } catch {
    return createEmptyState();
  }
}

export function saveRamadhanState(state: RamadhanStorageState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

/**
 * Menggabungkan progres Road To Ramadhan lokal dan cloud secara aman tanpa saling menimpa.
 * - Jika salah satu sisi melakukan reset lebih baru (`resetAt`), sisi tersebut menjadi dasar.
 * - Untuk tiap tanggal `YYYY-MM-DD`, versi dengan `updatedAt` terbaru yang dipakai.
 * - Untuk `customTasks`, digabung berdasarkan `id` agar kebiasaan pribadi di HP & laptop terjaga.
 */
export function mergeRamadhanStates(
  local: RamadhanStorageState,
  remote: RamadhanStorageState
): { merged: RamadhanStorageState; localHasNewer: boolean } {
  const localReset = local.resetAt || 0;
  const remoteReset = remote.resetAt || 0;

  if (remoteReset > localReset) {
    return {
      merged: {
        logs: remote.logs || {},
        customTasks: Array.isArray(remote.customTasks) ? remote.customTasks : [],
        version: 1,
        updatedAt: Math.max(remote.updatedAt || 0, remoteReset),
        resetAt: remoteReset,
      },
      localHasNewer: false,
    };
  }

  if (localReset > remoteReset) {
    return {
      merged: {
        logs: local.logs || {},
        customTasks: Array.isArray(local.customTasks) ? local.customTasks : [],
        version: 1,
        updatedAt: Math.max(local.updatedAt || 0, localReset),
        resetAt: localReset,
      },
      localHasNewer: true,
    };
  }

  const mergedLogs: RamadhanStorageState['logs'] = {};
  const allDates = new Set([
    ...Object.keys(local.logs || {}),
    ...Object.keys(remote.logs || {}),
  ]);

  let localHasNewer = false;

  for (const ymd of Array.from(allDates)) {
    const l = local.logs?.[ymd];
    const r = remote.logs?.[ymd];
    if (l && !r) {
      mergedLogs[ymd] = l;
      localHasNewer = true;
    } else if (r && !l) {
      mergedLogs[ymd] = r;
    } else if (l && r) {
      const lTime = l.updatedAt || 0;
      const rTime = r.updatedAt || 0;
      if (lTime > rTime) {
        mergedLogs[ymd] = l;
        localHasNewer = true;
      } else if (rTime > lTime) {
        mergedLogs[ymd] = r;
      } else {
        const union = Array.from(new Set([...(l.completedIds || []), ...(r.completedIds || [])]));
        mergedLogs[ymd] = { completedIds: union, updatedAt: lTime };
        if (union.length > (r.completedIds || []).length) localHasNewer = true;
      }
    }
  }

  const taskMap = new Map<string, RamadhanTask>();
  for (const t of remote.customTasks || []) {
    if (t && t.id) taskMap.set(t.id, t);
  }
  for (const t of local.customTasks || []) {
    if (t && t.id && !taskMap.has(t.id)) {
      taskMap.set(t.id, t);
      localHasNewer = true;
    }
  }

  const maxUpdated = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  if ((local.updatedAt || 0) > (remote.updatedAt || 0)) {
    localHasNewer = true;
  }

  return {
    merged: {
      logs: mergedLogs,
      customTasks: Array.from(taskMap.values()),
      version: 1,
      updatedAt: maxUpdated,
      resetAt: Math.max(localReset, remoteReset),
    },
    localHasNewer,
  };
}

export function getAllTasks(state: RamadhanStorageState): RamadhanTask[] {
  return [...DEFAULT_RAMADHAN_TASKS, ...state.customTasks];
}

export function getRamadhanCountdown(today: Date = new Date()): RamadhanCountdown {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  const currentHijri = getHijriDetails(start);

  const fmt = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  if (currentHijri.month === 9) {
    const remaining = Math.max(0, 30 - currentHijri.day);
    return {
      daysRemaining: remaining,
      isRamadhanNow: true,
      ramadhanDay: currentHijri.day,
      targetYear: currentHijri.year,
      targetDateFormatted: fmt.format(start),
      phase: 'ramadhan',
      phaseLabel: `Ramadhan Hari ke-${currentHijri.day}`,
      phaseMessage: 'Panen amal terbaik! Jaga istiqamah sholat, tilawah, dan sedekah setiap hari.',
    };
  }

  let foundDate: Date | null = null;
  let days = 0;
  let targetYear = currentHijri.year;

  for (let i = 1; i <= 360; i++) {
    const probe = new Date(start);
    probe.setDate(start.getDate() + i);
    const h = getHijriDetails(probe);
    if (h.month === 9 && h.day === 1) {
      foundDate = probe;
      days = i;
      targetYear = h.year;
      break;
    }
  }

  let phase: RamadhanCountdown['phase'] = 'persiapan';
  let phaseLabel = 'Fase Persiapan Dini';
  let phaseMessage = 'Bangun ritme kebaikan sedikit demi sedikit agar terasa ringan saat Ramadhan tiba.';

  if (currentHijri.month === 7) {
    phase = 'rajab';
    phaseLabel = 'Bulan Rajab · Tanam Benih';
    phaseMessage = 'Rajab adalah bulan menanam. Mulai disiplin sholat tepat waktu, dzikir, dan olahraga ringan.';
  } else if (currentHijri.month === 8) {
    phase = 'syaban';
    phaseLabel = "Bulan Sya'ban · Sirami Amal";
    phaseMessage = "Perbanyak puasa sunnah, tilawah Al-Qur'an, dan sholat malam sebagai pemanasan utama.";
  }

  return {
    daysRemaining: days,
    isRamadhanNow: false,
    ramadhanDay: 0,
    targetYear,
    targetDateFormatted: foundDate ? fmt.format(foundDate) : `1 Ramadhan ${targetYear} H`,
    phase,
    phaseLabel,
    phaseMessage,
  };
}

export function getDayXp(completedIds: string[], tasks: RamadhanTask[]): number {
  const map = new Map(tasks.map((t) => [t.id, t.xp]));
  let total = 0;
  for (const id of completedIds) {
    total += map.get(id) || 0;
  }
  return total;
}

export function getTotalXp(logs: RamadhanStorageState['logs'], tasks: RamadhanTask[]): number {
  const map = new Map(tasks.map((t) => [t.id, t.xp]));
  let total = 0;
  for (const log of Object.values(logs)) {
    if (!log || !Array.isArray(log.completedIds)) continue;
    for (const id of log.completedIds) {
      total += map.get(id) || 0;
    }
  }
  return total;
}

export function getLevelInfo(totalXp: number): RamadhanLevelInfo {
  let current = RAMADHAN_LEVELS[0];
  let next: RamadhanLevelInfo['next'] = RAMADHAN_LEVELS[1] || null;

  for (let i = 0; i < RAMADHAN_LEVELS.length; i++) {
    if (totalXp >= RAMADHAN_LEVELS[i].minXp) {
      current = RAMADHAN_LEVELS[i];
      next = RAMADHAN_LEVELS[i + 1] || null;
    }
  }

  if (!next) {
    return {
      current,
      next: null,
      totalXp,
      xpInLevel: totalXp - current.minXp,
      xpForNext: 0,
      progressPct: 100,
    };
  }

  const xpInLevel = Math.max(0, totalXp - current.minXp);
  const xpForNext = Math.max(1, next.minXp - current.minXp);
  const progressPct = Math.min(100, Math.round((xpInLevel / xpForNext) * 100));

  return { current, next, totalXp, xpInLevel, xpForNext, progressPct };
}

export function calculateStreak(
  logs: RamadhanStorageState['logs'],
  tasks: RamadhanTask[],
  today: Date = new Date()
): number {
  if (tasks.length === 0) return 0;
  const threshold = Math.max(1, Math.min(3, Math.ceil(tasks.length * 0.25)));
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);

  let streak = 0;
  for (let i = 0; i < 120; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() - i);
    const ymd = formatYMD(d);
    const doneCount = (logs[ymd]?.completedIds || []).filter((id) =>
      tasks.some((t) => t.id === id)
    ).length;

    if (doneCount >= threshold) {
      streak++;
    } else {
      // Beri kelonggaran bila hari ini belum diisi tetapi kemarin aktif
      if (i === 0) continue;
      break;
    }
  }

  return streak;
}

function countTaskCompletions(logs: RamadhanStorageState['logs'], taskId: string): number {
  let count = 0;
  for (const log of Object.values(logs)) {
    if (log?.completedIds?.includes(taskId)) count++;
  }
  return count;
}

export function computeBadges(
  logs: RamadhanStorageState['logs'],
  totalXp: number,
  streak: number
): RamadhanBadge[] {
  const totalChecked = Object.values(logs).reduce(
    (sum, log) => sum + (log?.completedIds?.length || 0),
    0
  );
  const tahajudCount = countTaskCompletions(logs, 'sholat_malam');
  const sedekahCount = countTaskCompletions(logs, 'sedekah');
  const murajaahCount = countTaskCompletions(logs, 'murajaah_quran');
  const olahragaCount = countTaskCompletions(logs, 'olahraga');
  const puasaCount = countTaskCompletions(logs, 'puasa_sunnah');

  return [
    {
      id: 'first_step',
      title: 'Langkah Pertama',
      desc: 'Centang kebiasaan pertamamu menuju Ramadhan.',
      unlocked: totalChecked >= 1,
      progressLabel: `${Math.min(totalChecked, 1)} / 1`,
      tone: 'emerald',
    },
    {
      id: 'streak_3',
      title: 'Istiqamah 3 Hari',
      desc: 'Aktif mengisi minimal 3 hari berturut-turut.',
      unlocked: streak >= 3,
      progressLabel: `${Math.min(streak, 3)} / 3 hari`,
      tone: 'yellow',
    },
    {
      id: 'streak_7',
      title: 'Istiqamah 7 Hari',
      desc: 'Pertahankan semangat 1 pekan penuh tanpa putus.',
      unlocked: streak >= 7,
      progressLabel: `${Math.min(streak, 7)} / 7 hari`,
      tone: 'orange',
    },
    {
      id: 'tahajud_3',
      title: 'Pejuang Tahajud',
      desc: 'Laksanakan sholat malam sebanyak 3 kali.',
      unlocked: tahajudCount >= 3,
      progressLabel: `${Math.min(tahajudCount, 3)} / 3 kali`,
      tone: 'purple',
    },
    {
      id: 'sedekah_5',
      title: 'Tangan Dermawan',
      desc: 'Catat sedekah atau berbagi kebaikan 5 kali.',
      unlocked: sedekahCount >= 5,
      progressLabel: `${Math.min(sedekahCount, 5)} / 5 kali`,
      tone: 'pink',
    },
    {
      id: 'murajaah_5',
      title: "Sahabat Al-Qur'an",
      desc: 'Tilawah atau murajaah sebanyak 5 hari.',
      unlocked: murajaahCount >= 5,
      progressLabel: `${Math.min(murajaahCount, 5)} / 5 hari`,
      tone: 'emerald',
    },
    {
      id: 'fit_5',
      title: 'Fisik Prima',
      desc: 'Jaga kebugaran olahraga ringan 5 kali.',
      unlocked: olahragaCount >= 5,
      progressLabel: `${Math.min(olahragaCount, 5)} / 5 hari`,
      tone: 'cyan',
    },
    {
      id: 'ready_ramadhan',
      title: 'Siap Ramadhan',
      desc: 'Capai 800 XP atau puasa sunnah 3 kali.',
      unlocked: totalXp >= 800 || puasaCount >= 3,
      progressLabel: totalXp >= 800 ? 'Tercapai!' : `${Math.min(puasaCount, 3)}/3 puasa`,
      tone: 'yellow',
    },
  ];
}

function getTrend(delta: number): TrendDirection {
  if (delta >= 5) return 'up';
  if (delta <= -5) return 'down';
  return 'flat';
}

export function computeProgressReport(
  logs: RamadhanStorageState['logs'],
  tasks: RamadhanTask[],
  countdown: RamadhanCountdown,
  today: Date = new Date()
): RamadhanProgressReport {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  const validIds = new Set(tasks.map((t) => t.id));
  const totalTasks = Math.max(1, tasks.length);

  const getIdsForOffset = (daysAgo: number): string[] => {
    const d = new Date(start);
    d.setDate(start.getDate() - daysAgo);
    const ymd = formatYMD(d);
    return (logs[ymd]?.completedIds || []).filter((id) => validIds.has(id));
  };

  // Hari ini & kemarin
  const todayIds = getIdsForOffset(0);
  const yesterdayIds = getIdsForOffset(1);
  const todayPct = Math.round((todayIds.length / totalTasks) * 100);
  const yesterdayPct = Math.round((yesterdayIds.length / totalTasks) * 100);
  const deltaDayPct = todayPct - yesterdayPct;
  const dayTrend = getTrend(deltaDayPct);
  const todayXp = getDayXp(todayIds, tasks);
  const yesterdayXp = getDayXp(yesterdayIds, tasks);

  // 7 hari terakhir vs 7 hari sebelumnya
  const dailySeries: DailySeriesPoint[] = [];
  let sumWeek = 0;
  let sumPrevWeek = 0;
  let activeDaysCount = 0;

  for (let i = 6; i >= 0; i--) {
    const d = new Date(start);
    d.setDate(start.getDate() - i);
    const ymd = formatYMD(d);
    const ids = (logs[ymd]?.completedIds || []).filter((id) => validIds.has(id));
    const pct = Math.round((ids.length / totalTasks) * 100);
    sumWeek += pct;
    if (ids.length > 0) activeDaysCount++;
    dailySeries.push({
      ymd,
      dayShort: DAY_SHORTS[d.getDay()],
      dateNum: d.getDate(),
      isToday: i === 0,
      completed: ids.length,
      total: tasks.length,
      pct,
      xp: getDayXp(ids, tasks),
    });
  }

  for (let i = 13; i >= 7; i--) {
    const ids = getIdsForOffset(i);
    sumPrevWeek += Math.round((ids.length / totalTasks) * 100);
  }

  const weekAvgPct = Math.round(sumWeek / 7);
  const prevWeekAvgPct = Math.round(sumPrevWeek / 7);
  const deltaWeekPct = weekAvgPct - prevWeekAvgPct;
  const weekTrend = getTrend(deltaWeekPct);

  // Statistik per kategori (7 hari terakhir)
  const daysDenominator = Math.max(1, activeDaysCount || 1);
  const categoryStats: CategoryStat[] = RAMADHAN_CATEGORIES.map((cat) => {
    const catTasks = tasks.filter((t) => t.category === cat.id);
    let completedCount = 0;
    for (const point of dailySeries) {
      const ids = logs[point.ymd]?.completedIds || [];
      completedCount += catTasks.filter((t) => ids.includes(t.id)).length;
    }
    const possibleCount = catTasks.length * daysDenominator;
    const pct = possibleCount > 0 ? Math.min(100, Math.round((completedCount / possibleCount) * 100)) : 0;
    return { category: cat, completedCount, possibleCount, pct };
  }).filter((cs) => cs.possibleCount > 0);

  const sortedCats = [...categoryStats].sort((a, b) => b.pct - a.pct);
  const strongestCategory = activeDaysCount > 0 ? sortedCats[0] || null : null;
  const weakestCategory = activeDaysCount > 0 ? sortedCats[sortedCats.length - 1] || null : null;

  // Kebiasaan paling sering terlewat dalam 7 hari
  const missedHabits = tasks
    .map((task) => {
      let doneIn7Days = 0;
      for (const point of dailySeries) {
        if ((logs[point.ymd]?.completedIds || []).includes(task.id)) doneIn7Days++;
      }
      return { task, doneIn7Days };
    })
    .sort((a, b) => a.doneIn7Days - b.doneIn7Days)
    .slice(0, 3);

  // Kesimpulan & saran otomatis yang jujur dan membumi
  let conclusionTitle = 'Mari Mulai Langkah Pertama!';
  let conclusionBody =
    'Belum ada checklist yang terisi hari ini. Pilih 2–3 kebiasaan paling mudah terlebih dahulu agar terasa ringan dan konsisten.';

  if (activeDaysCount > 0) {
    if (dayTrend === 'up') {
      conclusionTitle = `Alhamdulillah, Meningkat +${deltaDayPct}% dari Kemarin!`;
      conclusionBody =
        todayPct >= 80
          ? 'Performa hari ini sangat baik! Pertahankan ritme tenang ini agar menjadi kebiasaan alami sebelum Ramadhan.'
          : 'Tren harianmu sedang naik. Jaga konsistensi sedikit demi sedikit lebih dicintai Allah daripada banyak namun terputus.';
    } else if (dayTrend === 'down') {
      conclusionTitle = `Ada Penurunan ${deltaDayPct}% dari Kemarin`;
      conclusionBody =
        'Tidak mengapa, semangat memang bisa naik turun. Fokus bangkit hari ini dengan minimal 3 kebiasaan inti sebelum tidur.';
    } else {
      conclusionTitle = `Progres Stabil di ${todayPct}%`;
      conclusionBody =
        'Ritmemu cukup terjaga. Saatnya menambah 1 target ringan baru untuk naik level lebih cepat.';
    }
  }

  const suggestions: string[] = [];

  if (strongestCategory && strongestCategory.pct >= 50) {
    suggestions.push(
      `Pertahankan kekuatanmu di bidang ${strongestCategory.category.shortLabel} (${strongestCategory.pct}%).`
    );
  }

  if (missedHabits[0]) {
    const topMissed = missedHabits[0];
    const hintMap: Record<string, string> = {
      sholat_malam: 'Coba pasang alarm 20 menit sebelum Subuh dan mulai dari 2 rakaat ringan + witir 1 rakaat.',
      puasa_sunnah: 'Jadwalkan puasa Senin atau Kamis minggu ini; siapkan air dan niat sejak malam.',
      murajaah_quran: 'Baca 1 lembar segera selesai sholat Subuh atau Maghrib sebelum membuka media sosial.',
      sedekah: 'Sisihkan nominal kecil setiap pagi atau sedekah senyum & membantu keluarga di rumah.',
      olahraga: 'Lakukan jalan kaki atau peregangan 15 menit sore hari agar stamina tetap prima saat Ramadhan.',
      baca_buku: 'Taruh buku Islami dekat tempat tidur dan baca 2–3 halaman sebelum istirahat malam.',
      simak_kajian: 'Manfaatkan tab Kajian Video di aplikasi ini saat perjalanan atau waktu santai.',
    };
    const customTip =
      hintMap[topMissed.task.id] ||
      `Sisipkan waktu khusus 10 menit agar "${topMissed.task.title}" lebih mudah rutin.`;
    suggestions.push(
      `Perlu ditingkatkan: "${topMissed.task.title}" (baru ${topMissed.doneIn7Days}/7 hari). ${customTip}`
    );
  }

  if (weakestCategory && weakestCategory !== strongestCategory && weakestCategory.pct < 60) {
    suggestions.push(
      `Fokus minggu ini: perkuat kategori ${CATEGORY_MAP[weakestCategory.category.id].label} (${weakestCategory.pct}%).`
    );
  }

  suggestions.push(countdown.phaseMessage);

  return {
    todayPct,
    todayCompleted: todayIds.length,
    totalTasks: tasks.length,
    todayXp,
    yesterdayPct,
    yesterdayXp,
    deltaDayPct,
    dayTrend,
    weekAvgPct,
    prevWeekAvgPct,
    deltaWeekPct,
    weekTrend,
    activeDaysCount,
    dailySeries,
    categoryStats,
    strongestCategory,
    weakestCategory,
    missedHabits,
    conclusionTitle,
    conclusionBody,
    suggestions: suggestions.slice(0, 4),
  };
}
