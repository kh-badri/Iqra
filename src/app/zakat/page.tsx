import type { Metadata } from 'next';
import { ZakatCalculatorView } from '@/features/zakat/components/ZakatCalculatorView';

export const metadata: Metadata = {
  title: 'Kalkulator & Panduan Zakat Lengkap - Iqra',
  description:
    'Kalkulator zakat penghasilan, zakat maal tabungan, emas & perak, perdagangan, pertanian, dan zakat fitrah sesuai standar BAZNAS, MUI, dan Kemenag RI lengkap dengan 8 asnaf & niat zakat.',
};

export default function ZakatPage() {
  return <ZakatCalculatorView />;
}
