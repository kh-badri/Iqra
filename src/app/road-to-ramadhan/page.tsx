import type { Metadata } from 'next';
import { RoadToRamadhanView } from '@/features/ramadhan/components/RoadToRamadhanView';

export const metadata: Metadata = {
  title: 'Road To Ramadhan - Iqra',
  description:
    'Checklist harian persiapan menuju Ramadhan: puasa sunnah, sholat malam, murajaah, sedekah, membaca buku, olahraga, lengkap dengan level, lencana, dan laporan progres.',
};

export default function RoadToRamadhanPage() {
  return <RoadToRamadhanView />;
}
