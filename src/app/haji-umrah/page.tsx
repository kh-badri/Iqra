import type { Metadata } from 'next';
import { HajjUmrahView } from '@/features/hajj/components/HajjUmrahView';

export const metadata: Metadata = {
  title: 'Panduan Haji & Umrah Lengkap - Iqra',
  description:
    'Tuntunan manasik Haji dan Umrah lengkap sesuai Kemenag RI & Sunnah: tata cara berurutan, rukun, wajib, syarat, miqat, larangan ihram, dan doa-doa shahih.',
};

export default function HajiUmrahPage() {
  return <HajjUmrahView />;
}
