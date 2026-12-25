export type RamadhanCategory =
  | 'ibadah'
  | 'puasa'
  | 'ilmu'
  | 'akhlak'
  | 'kesehatan';

export type RamadhanIconKey =
  | 'clock'
  | 'moon'
  | 'sun'
  | 'sparkles'
  | 'flame'
  | 'shield'
  | 'bookOpen'
  | 'library'
  | 'tv'
  | 'heartHandshake'
  | 'users'
  | 'smile'
  | 'activity'
  | 'bedDouble'
  | 'star';

export interface RamadhanTask {
  id: string;
  title: string;
  hint: string;
  category: RamadhanCategory;
  xp: number;
  icon: RamadhanIconKey;
  isCustom?: boolean;
}

export interface RamadhanCategoryMeta {
  id: RamadhanCategory;
  label: string;
  shortLabel: string;
  bg: string;
  text: string;
  barColor: string;
}

export interface RamadhanDayLog {
  completedIds: string[];
  updatedAt: number;
}

export interface RamadhanStorageState {
  logs: Record<string, RamadhanDayLog>;
  customTasks: RamadhanTask[];
  version: 1;
  updatedAt?: number;
  resetAt?: number;
}

export interface RamadhanLevel {
  level: number;
  name: string;
  arabic: string;
  minXp: number;
  badgeColor: string;
  desc: string;
}

export interface RamadhanLevelInfo {
  current: RamadhanLevel;
  next: RamadhanLevel | null;
  totalXp: number;
  xpInLevel: number;
  xpForNext: number;
  progressPct: number;
}

export interface RamadhanBadge {
  id: string;
  title: string;
  desc: string;
  unlocked: boolean;
  progressLabel: string;
  tone: 'emerald' | 'yellow' | 'purple' | 'cyan' | 'orange' | 'pink';
}

export type TrendDirection = 'up' | 'flat' | 'down';

export interface DailySeriesPoint {
  ymd: string;
  dayShort: string;
  dateNum: number;
  isToday: boolean;
  completed: number;
  total: number;
  pct: number;
  xp: number;
}

export interface CategoryStat {
  category: RamadhanCategoryMeta;
  completedCount: number;
  possibleCount: number;
  pct: number;
}

export interface RamadhanProgressReport {
  todayPct: number;
  todayCompleted: number;
  totalTasks: number;
  todayXp: number;
  yesterdayPct: number;
  yesterdayXp: number;
  deltaDayPct: number;
  dayTrend: TrendDirection;
  weekAvgPct: number;
  prevWeekAvgPct: number;
  deltaWeekPct: number;
  weekTrend: TrendDirection;
  activeDaysCount: number;
  dailySeries: DailySeriesPoint[];
  categoryStats: CategoryStat[];
  strongestCategory: CategoryStat | null;
  weakestCategory: CategoryStat | null;
  missedHabits: Array<{ task: RamadhanTask; doneIn7Days: number }>;
  conclusionTitle: string;
  conclusionBody: string;
  suggestions: string[];
}

export interface RamadhanCountdown {
  daysRemaining: number;
  isRamadhanNow: boolean;
  ramadhanDay: number;
  targetYear: number;
  targetDateFormatted: string;
  phase: 'persiapan' | 'rajab' | 'syaban' | 'ramadhan';
  phaseLabel: string;
  phaseMessage: string;
}
