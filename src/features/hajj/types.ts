export type ManasikMode = 'umrah' | 'haji';

export type HajjTab = 'manasik' | 'rukun' | 'miqat-larangan' | 'doa';

export interface ManasikPrayerSnippet {
  label: string;
  arabic: string;
  latin: string;
  translation: string;
  source: string;
}

export interface ManasikStep {
  id: string;
  order: number;
  title: string;
  arabicTitle: string;
  timingBadge: string;
  location: string;
  statusType: 'Rukun' | 'Wajib' | 'Sunnah Muakkadah';
  summary: string;
  details: string[];
  tips?: string;
  dua?: ManasikPrayerSnippet;
}

export interface HajjTypeOption {
  id: 'tamattu' | 'ifrad' | 'qiran';
  name: string;
  arabicName: string;
  badge: string;
  damStatus: string;
  description: string;
  flow: string[];
}

export interface PillarComparisonItem {
  number: number;
  title: string;
  arabic: string;
  explanation: string;
}

export interface MiqatLocationItem {
  name: string;
  modernName: string;
  distanceFromMakkah: string;
  designatedFor: string;
}

export interface IhramProhibitionGroup {
  id: string;
  target: string;
  badge: string;
  items: string[];
}
