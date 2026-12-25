export type ZakatTab = 'kalkulator' | 'jenis-fiqh' | 'asnaf-doa';

export type ZakatCalculatorCategory =
  | 'penghasilan'
  | 'tabungan'
  | 'emas-perak'
  | 'perdagangan'
  | 'pertanian'
  | 'fitrah';

export interface ZakatTypeGuide {
  id: string;
  title: string;
  arabicTitle: string;
  nishabLabel: string;
  haulLabel: string;
  rateLabel: string;
  description: string;
  highlights: string[];
}

export interface AsnafItem {
  number: number;
  name: string;
  arabic: string;
  description: string;
}

export interface ZakatPrayerItem {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  note: string;
}
