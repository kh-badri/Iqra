'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Coins,
  Copy,
  Info,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import {
  FloatingLightMotes,
  MosqueSkylineAccent,
  ZakatMizanCoinAnimated,
} from '@/features/home/components/HomeIslamicOrnaments';
import type { ZakatCalculatorCategory, ZakatTab } from '../types';
import {
  ASNAF_DELAPAN,
  DEFAULT_GOLD_PRICE_PER_GRAM,
  DEFAULT_RICE_PRICE_PER_KG,
  DEFAULT_SILVER_PRICE_PER_GRAM,
  SYARAT_WAJIB_ZAKAT,
  ZAKAT_PRAYERS,
  ZAKAT_QURAN_DALIL,
  ZAKAT_TYPES_GUIDE,
} from '../zakatData';

const PRICE_STORAGE_KEY = 'iqra_zakat_ref_prices_v1';

function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return 'Rp ' + safe.toLocaleString('id-ID');
}

function parseDigits(raw: string): number {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return 0;
  const n = Number(digits);
  return Number.isFinite(n) ? n : 0;
}

function parseDecimal(raw: string): number {
  const cleaned = raw.replace(/,/g, '.').replace(/[^0-9.]/g, '');
  const n = parseFloat(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function CurrencyField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-extrabold text-text-primary">{label}</label>
      {hint && <p className="text-[11px] text-text-muted leading-snug">{hint}</p>}
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-xs font-extrabold text-primary-text select-none">
          Rp
        </span>
        <input
          type="text"
          inputMode="numeric"
          value={value > 0 ? value.toLocaleString('id-ID') : ''}
          placeholder="0"
          onChange={(e) => onChange(parseDigits(e.target.value))}
          className="w-full h-11 pl-10 pr-3.5 rounded-input bg-surface-alt border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-bold font-mono tabular-nums text-text-primary transition-all"
        />
      </div>
    </div>
  );
}

export function ZakatCalculatorView() {
  const [activeTab, setActiveTab] = React.useState<ZakatTab>('kalkulator');
  const [category, setCategory] = React.useState<ZakatCalculatorCategory>('penghasilan');
  const [showPriceConfig, setShowPriceConfig] = React.useState(false);

  // Harga Acuan Standar (bisa disesuaikan pengguna)
  const [goldPrice, setGoldPrice] = React.useState<number>(DEFAULT_GOLD_PRICE_PER_GRAM);
  const [silverPrice, setSilverPrice] = React.useState<number>(DEFAULT_SILVER_PRICE_PER_GRAM);
  const [ricePrice, setRicePrice] = React.useState<number>(DEFAULT_RICE_PRICE_PER_KG);

  // 1. State Zakat Penghasilan
  const [incomePeriod, setIncomePeriod] = React.useState<'bulanan' | 'tahunan'>('bulanan');
  const [incomeMain, setIncomeMain] = React.useState<number>(10000000);
  const [incomeBonus, setIncomeBonus] = React.useState<number>(0);
  const [incomeDeduction, setIncomeDeduction] = React.useState<number>(0);

  // 2. State Zakat Tabungan & Investasi
  const [savingsCash, setSavingsCash] = React.useState<number>(150000000);
  const [savingsInvest, setSavingsInvest] = React.useState<number>(0);
  const [savingsDebt, setSavingsDebt] = React.useState<number>(0);

  // 3. State Zakat Emas & Perak
  const [metalType, setMetalType] = React.useState<'emas' | 'perak'>('emas');
  const [metalTotalGramStr, setMetalTotalGramStr] = React.useState<string>('100');
  const [metalWornGramStr, setMetalWornGramStr] = React.useState<string>('0');

  // 4. State Zakat Perdagangan
  const [tradeCapital, setTradeCapital] = React.useState<number>(80000000);
  const [tradeStock, setTradeStock] = React.useState<number>(90000000);
  const [tradeReceivable, setTradeReceivable] = React.useState<number>(10000000);
  const [tradeDebt, setTradeDebt] = React.useState<number>(20000000);

  // 5. State Zakat Pertanian
  const [agriCommodity, setAgriCommodity] = React.useState<'gabah' | 'beras'>('gabah');
  const [agriIrrigation, setAgriIrrigation] = React.useState<'alami' | 'biaya'>('alami');
  const [agriHarvestKgStr, setAgriHarvestKgStr] = React.useState<string>('1000');
  const [agriPricePerKg, setAgriPricePerKg] = React.useState<number>(8000);

  // 6. State Zakat Fitrah
  const [fitrahPeople, setFitrahPeople] = React.useState<number>(4);

  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(PRICE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.goldPrice > 0) setGoldPrice(parsed.goldPrice);
        if (parsed.silverPrice > 0) setSilverPrice(parsed.silverPrice);
        if (parsed.ricePrice > 0) setRicePrice(parsed.ricePrice);
      }
    } catch {}
  }, []);

  const updateRefPrices = (nextGold: number, nextSilver: number, nextRice: number) => {
    setGoldPrice(nextGold);
    setSilverPrice(nextSilver);
    setRicePrice(nextRice);
    try {
      localStorage.setItem(
        PRICE_STORAGE_KEY,
        JSON.stringify({ goldPrice: nextGold, silverPrice: nextSilver, ricePrice: nextRice })
      );
    } catch {}
  };

  // Perhitungan Real-Time berdasarkan kategori aktif
  const calcResult = React.useMemo(() => {
    const safeGold = Math.max(100000, goldPrice || DEFAULT_GOLD_PRICE_PER_GRAM);
    const safeSilver = Math.max(1000, silverPrice || DEFAULT_SILVER_PRICE_PER_GRAM);
    const safeRice = Math.max(5000, ricePrice || DEFAULT_RICE_PRICE_PER_KG);
    const nishabGoldYear = 85 * safeGold;
    const nishabGoldMonth = Math.round(nishabGoldYear / 12);

    if (category === 'penghasilan') {
      const netIncome = Math.max(0, incomeMain + incomeBonus - incomeDeduction);
      const nishab = incomePeriod === 'bulanan' ? nishabGoldMonth : nishabGoldYear;
      const isMandatory = netIncome >= nishab;
      const zakatDue = isMandatory ? Math.round(netIncome * 0.025) : 0;
      const recommendedInfaq = !isMandatory && netIncome > 0 ? Math.round(netIncome * 0.025) : 0;

      return {
        title: `Zakat Penghasilan (${incomePeriod === 'bulanan' ? 'Per Bulan' : 'Per Tahun'})`,
        netAssetLabel: 'Penghasilan Dihitung',
        netAssetDisplay: formatRupiah(netIncome),
        nishabLabel:
          incomePeriod === 'bulanan'
            ? 'Nishab Bulanan (85 gr emas ÷ 12)'
            : 'Nishab Tahunan (85 gr emas)',
        nishabDisplay: formatRupiah(nishab),
        rateDisplay: '2,5%',
        isMandatory,
        zakatRupiah: zakatDue,
        extraUnitDisplay: null as string | null,
        recommendedInfaq,
        formulaNote:
          'Rumus: (Penghasilan Utama + Tambahan − Pengurang Pokok) × 2,5% bila mencapai Nishab.',
      };
    }

    if (category === 'tabungan') {
      const netSavings = Math.max(0, savingsCash + savingsInvest - savingsDebt);
      const isMandatory = netSavings >= nishabGoldYear;
      const zakatDue = isMandatory ? Math.round(netSavings * 0.025) : 0;

      return {
        title: 'Zakat Maal (Tabungan, Deposito & Investasi)',
        netAssetLabel: 'Total Harta Simpanan Bersih',
        netAssetDisplay: formatRupiah(netSavings),
        nishabLabel: 'Nishab 85 Gram Emas (Haul 1 Tahun)',
        nishabDisplay: formatRupiah(nishabGoldYear),
        rateDisplay: '2,5%',
        isMandatory,
        zakatRupiah: zakatDue,
        extraUnitDisplay: null,
        recommendedInfaq: !isMandatory && netSavings > 0 ? Math.round(netSavings * 0.025) : 0,
        formulaNote:
          'Rumus: (Tabungan + Deposito/Investasi − Utang Jatuh Tempo) × 2,5% setelah mengendap 1 tahun.',
      };
    }

    if (category === 'emas-perak') {
      const totalGram = parseDecimal(metalTotalGramStr);
      const wornGram = metalType === 'emas' ? parseDecimal(metalWornGramStr) : 0;
      const zakatableGram = Math.max(0, totalGram - wornGram);
      const nishabGram = metalType === 'emas' ? 85 : 595;
      const unitPrice = metalType === 'emas' ? safeGold : safeSilver;
      const isMandatory = zakatableGram >= nishabGram;
      const zakatGram = isMandatory ? zakatableGram * 0.025 : 0;
      const zakatDue = isMandatory ? Math.round(zakatGram * unitPrice) : 0;

      return {
        title: metalType === 'emas' ? 'Zakat Emas & Logam Mulia' : 'Zakat Perak (Dirham)',
        netAssetLabel: `Berat ${metalType === 'emas' ? 'Emas Simpanan' : 'Perak'} Wajib Hitung`,
        netAssetDisplay: `${zakatableGram.toLocaleString('id-ID', { maximumFractionDigits: 2 })} gram (${formatRupiah(zakatableGram * unitPrice)})`,
        nishabLabel: metalType === 'emas' ? 'Nishab Emas (85 gram)' : 'Nishab Perak (595 gram)',
        nishabDisplay: `${nishabGram} gram (${formatRupiah(nishabGram * unitPrice)})`,
        rateDisplay: '2,5%',
        isMandatory,
        zakatRupiah: zakatDue,
        extraUnitDisplay: isMandatory
          ? `Setara ${zakatGram.toLocaleString('id-ID', { maximumFractionDigits: 2 })} gram ${metalType}`
          : null,
        recommendedInfaq: 0,
        formulaNote:
          metalType === 'emas'
            ? 'Emas perhiasan yang dipakai wajar sehari-hari tidak wajib dizakati (Jumhur Ulama); emas simpanan ≥ 85 gr wajib zakat 2,5% setelah 1 tahun.'
            : 'Perak simpanan ≥ 595 gram yang telah mencapai Haul 1 tahun wajib dizakati 2,5%.',
      };
    }

    if (category === 'perdagangan') {
      const netTrade = Math.max(0, tradeCapital + tradeStock + tradeReceivable - tradeDebt);
      const isMandatory = netTrade >= nishabGoldYear;
      const zakatDue = isMandatory ? Math.round(netTrade * 0.025) : 0;

      return {
        title: 'Zakat Perdagangan / Perniagaan',
        netAssetLabel: 'Aset Bersih Perniagaan',
        netAssetDisplay: formatRupiah(netTrade),
        nishabLabel: 'Nishab 85 Gram Emas (Haul 1 Tahun)',
        nishabDisplay: formatRupiah(nishabGoldYear),
        rateDisplay: '2,5%',
        isMandatory,
        zakatRupiah: zakatDue,
        extraUnitDisplay: null,
        recommendedInfaq: !isMandatory && netTrade > 0 ? Math.round(netTrade * 0.025) : 0,
        formulaNote:
          'Rumus: (Modal/Kas + Nilai Stok Barang + Piutang Lancar − Utang Jatuh Tempo) × 2,5%.',
      };
    }

    if (category === 'pertanian') {
      const harvestKg = parseDecimal(agriHarvestKgStr);
      const nishabKg = agriCommodity === 'gabah' ? 653 : 524;
      const rate = agriIrrigation === 'alami' ? 0.1 : 0.05;
      const isMandatory = harvestKg >= nishabKg;
      const zakatKg = isMandatory ? harvestKg * rate : 0;
      const zakatDue = isMandatory ? Math.round(zakatKg * Math.max(0, agriPricePerKg)) : 0;

      return {
        title: 'Zakat Pertanian / Hasil Panen',
        netAssetLabel: `Total Panen (${agriCommodity === 'gabah' ? 'Gabah Kering' : 'Beras'})`,
        netAssetDisplay: `${harvestKg.toLocaleString('id-ID', { maximumFractionDigits: 1 })} kg`,
        nishabLabel: `Nishab 5 Wasaq (${nishabKg} kg ${agriCommodity})`,
        nishabDisplay: `${nishabKg} kg`,
        rateDisplay: agriIrrigation === 'alami' ? '10% (Alami)' : '5% (Irigasi Berbiaya)',
        isMandatory,
        zakatRupiah: zakatDue,
        extraUnitDisplay: isMandatory
          ? `Wajib Zakat Panen: ${zakatKg.toLocaleString('id-ID', { maximumFractionDigits: 2 })} kg ${agriCommodity}`
          : null,
        recommendedInfaq: 0,
        formulaNote:
          'Ditunaikan setiap kali panen tanpa menunggu 1 tahun (QS. Al-An’am: 141). Tarif 10% bila tadah hujan, atau 5% bila memakai pompa/irigasi berbiaya.',
      };
    }

    // Zakat Fitrah
    const safePeople = Math.max(1, Math.min(50, Math.round(fitrahPeople || 1)));
    const totalKg = safePeople * 2.5;
    const totalLiter = safePeople * 3.5;
    const zakatDue = Math.round(totalKg * safeRice);

    return {
      title: `Zakat Fitrah (${safePeople} Jiwa)`,
      netAssetLabel: 'Jumlah Anggota Keluarga / Jiwa',
      netAssetDisplay: `${safePeople} Jiwa`,
      nishabLabel: 'Takaran Standar BAZNAS & Kemenag RI',
      nishabDisplay: '2,5 kg atau 3,5 liter beras / jiwa',
      rateDisplay: `${formatRupiah(Math.round(2.5 * safeRice))} / jiwa`,
      isMandatory: true,
      zakatRupiah: zakatDue,
      extraUnitDisplay: `Atau berupa beras: ${totalKg.toLocaleString('id-ID')} kg (${totalLiter.toLocaleString('id-ID')} liter)`,
      recommendedInfaq: 0,
      formulaNote:
        'Wajib bagi setiap jiwa muslim yang memiliki kelebihan makanan pada malam & Hari Raya Idul Fitri, ditunaikan sebelum Sholat Idul Fitri.',
    };
  }, [
    category,
    goldPrice,
    silverPrice,
    ricePrice,
    incomePeriod,
    incomeMain,
    incomeBonus,
    incomeDeduction,
    savingsCash,
    savingsInvest,
    savingsDebt,
    metalType,
    metalTotalGramStr,
    metalWornGramStr,
    tradeCapital,
    tradeStock,
    tradeReceivable,
    tradeDebt,
    agriCommodity,
    agriIrrigation,
    agriHarvestKgStr,
    agriPricePerKg,
    fitrahPeople,
  ]);

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {}
  };

  const categoryButtons: { id: ZakatCalculatorCategory; label: string; shortDesc: string }[] = [
    { id: 'penghasilan', label: 'Penghasilan', shortDesc: 'Gaji & Profesi' },
    { id: 'tabungan', label: 'Tabungan', shortDesc: 'Deposito & Saham' },
    { id: 'emas-perak', label: 'Emas & Perak', shortDesc: '85gr / 595gr' },
    { id: 'perdagangan', label: 'Perdagangan', shortDesc: 'Usaha & Toko' },
    { id: 'pertanian', label: 'Pertanian', shortDesc: 'Panen 5% / 10%' },
    { id: 'fitrah', label: 'Zakat Fitrah', shortDesc: '2,5 kg / Jiwa' },
  ];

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
          <span>Standar BAZNAS, MUI &amp; Kemenag RI</span>
        </span>
      </div>

      {/* Hero Card Modern Ringkas dengan Animasi Mizan & Koin Dinar Emas */}
      <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white p-4 sm:p-6 shadow-elevated border border-emerald-500/30">
        <FloatingLightMotes />
        <MosqueSkylineAccent className="absolute -bottom-1 right-0 opacity-30" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill bg-amber-400/20 border border-amber-300/35 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider">
              <span>⚖️ Penyucian &amp; Keberkahan Harta</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight leading-snug">
              Kalkulator &amp; Panduan Zakat
            </h1>
            <p className="text-[11.5px] sm:text-xs text-emerald-100/90 leading-relaxed max-w-xl">
              Hitung zakat penghasilan, tabungan, emas, usaha, pertanian, dan fitrah secara akurat lengkap dengan panduan fiqh &amp; 8 asnaf.
            </p>
          </div>

          <div className="shrink-0">
            <ZakatMizanCoinAnimated width={108} className="sm:scale-110" />
          </div>
        </div>

        {/* Info Ringkas Nishab Emas Aktif + Tombol Ubah Harga Acuan */}
        <div className="relative z-10 mt-3.5 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-emerald-100/85">Acuan Emas:</span>
            <strong className="font-mono text-amber-300 tabular-nums">
              {formatRupiah(goldPrice)}/gr
            </strong>
            <span className="text-white/40">•</span>
            <span className="text-emerald-100/85">Nishab 85 gr:</span>
            <strong className="font-mono text-white tabular-nums">
              {formatRupiah(goldPrice * 85)}
            </strong>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab('kalkulator');
              setShowPriceConfig((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-white/15 hover:bg-white/25 border border-white/20 text-[11px] font-bold text-white transition-colors active:scale-95"
          >
            <SlidersHorizontal className="w-3 h-3" />
            <span>{showPriceConfig ? 'Tutup Harga Acuan' : 'Sesuaikan Harga Emas/Beras'}</span>
          </button>
        </div>
      </div>

      {/* Tab Utama */}
      <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-card bg-surface border border-border shadow-subtle">
        {[
          { id: 'kalkulator' as ZakatTab, label: 'Kalkulator Zakat', icon: Calculator },
          { id: 'jenis-fiqh' as ZakatTab, label: 'Jenis & Fiqh Zakat', icon: Coins },
          { id: 'asnaf-doa' as ZakatTab, label: '8 Asnaf & Doa Niat', icon: Users },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-2 rounded-button text-[11px] sm:text-xs font-extrabold transition-all active:scale-95 ${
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

      {/* ── TAB 1: KALKULATOR ZAKAT INTERAKTIF ─────────────────────────── */}
      {activeTab === 'kalkulator' && (
        <div className="space-y-4 animate-fade-in">
          {/* Panel Penyesuaian Harga Emas, Perak & Beras */}
          {showPriceConfig && (
            <Card className="p-4 bg-pastel-green/30 border-primary/35 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-xs sm:text-sm font-extrabold text-text-primary">
                    Pengaturan Harga Acuan Pasar Hari Ini
                  </h2>
                  <p className="text-[11px] text-text-secondary">
                    Sesuaikan dengan harga emas murni 24K / SK BAZNAS atau beras konsumsi keluarga Anda
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateRefPrices(
                      DEFAULT_GOLD_PRICE_PER_GRAM,
                      DEFAULT_SILVER_PRICE_PER_GRAM,
                      DEFAULT_RICE_PRICE_PER_KG
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-surface border border-border text-[11px] font-bold text-text-secondary hover:text-text-primary"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Default</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <CurrencyField
                  label="Harga Emas Murni / gram"
                  value={goldPrice}
                  onChange={(v) => updateRefPrices(v, silverPrice, ricePrice)}
                />
                <CurrencyField
                  label="Harga Perak / gram"
                  value={silverPrice}
                  onChange={(v) => updateRefPrices(goldPrice, v, ricePrice)}
                />
                <CurrencyField
                  label="Harga Beras Konsumsi / kg"
                  value={ricePrice}
                  onChange={(v) => updateRefPrices(goldPrice, silverPrice, v)}
                />
              </div>
            </Card>
          )}

          {/* Pilihan 6 Kategori Kalkulator Zakat */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {categoryButtons.map((cb) => {
              const active = category === cb.id;
              return (
                <button
                  key={cb.id}
                  type="button"
                  onClick={() => setCategory(cb.id)}
                  className={`p-3 rounded-card border text-left transition-all active:scale-95 ${
                    active
                      ? 'bg-pastel-green border-primary ring-1 ring-primary/35 shadow-subtle'
                      : 'bg-surface border-border hover:border-primary/30'
                  }`}
                >
                  <div className="text-xs font-extrabold text-text-primary">{cb.label}</div>
                  <div className="text-[10.5px] text-text-muted mt-0.5 truncate">{cb.shortDesc}</div>
                </button>
              );
            })}
          </div>

          {/* Layout Form Input (Kiri) + Kartu Hasil Perhitungan (Kanan) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <Card className="lg:col-span-7 p-4 sm:p-5 bg-surface border-border shadow-card space-y-4">
              {/* 1. Form Zakat Penghasilan */}
              {category === 'penghasilan' && (
                <>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-sm font-extrabold text-text-primary">
                      Input Zakat Penghasilan / Profesi
                    </h2>
                    <div className="inline-flex p-0.5 rounded-pill bg-surface-alt border border-border">
                      {(['bulanan', 'tahunan'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setIncomePeriod(p)}
                          className={`px-3 py-1 rounded-pill text-[11px] font-extrabold capitalize transition-all ${
                            incomePeriod === p
                              ? 'bg-primary-gradient text-on-primary shadow-subtle'
                              : 'text-text-secondary'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <CurrencyField
                    label={`Penghasilan / Gaji Utama (${incomePeriod === 'bulanan' ? 'Per Bulan' : 'Per Tahun'})`}
                    hint="Gaji pokok, tunjangan tetap, atau pendapatan profesi"
                    value={incomeMain}
                    onChange={setIncomeMain}
                  />
                  <CurrencyField
                    label="Bonus, THR, atau Penghasilan Halal Lainnya"
                    value={incomeBonus}
                    onChange={setIncomeBonus}
                  />
                  <CurrencyField
                    label="Pengurang: Utang Jatuh Tempo / Kebutuhan Pokok Dasar (Opsional)"
                    hint="Kosongkan (0) bila Anda memilih menghitung dari penghasilan kotor/bruto (lebih utama)."
                    value={incomeDeduction}
                    onChange={setIncomeDeduction}
                  />
                </>
              )}

              {/* 2. Form Zakat Tabungan */}
              {category === 'tabungan' && (
                <>
                  <h2 className="text-sm font-extrabold text-text-primary">
                    Input Zakat Maal (Tabungan, Deposito &amp; Investasi)
                  </h2>
                  <CurrencyField
                    label="Saldo Tabungan & Uang Tunai (Telah Mencapai Haul 1 Tahun)"
                    hint="Tidak termasuk bunga bank konvensional"
                    value={savingsCash}
                    onChange={setSavingsCash}
                  />
                  <CurrencyField
                    label="Nilai Deposito, Saham Syariah, Reksadana & Piutang Lancar"
                    value={savingsInvest}
                    onChange={setSavingsInvest}
                  />
                  <CurrencyField
                    label="Utang Pribadi yang Jatuh Tempo Saat Ini (Pengurang)"
                    value={savingsDebt}
                    onChange={setSavingsDebt}
                  />
                </>
              )}

              {/* 3. Form Zakat Emas & Perak */}
              {category === 'emas-perak' && (
                <>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-sm font-extrabold text-text-primary">
                      Input Zakat Emas &amp; Perak (Haul 1 Tahun)
                    </h2>
                    <div className="inline-flex p-0.5 rounded-pill bg-surface-alt border border-border">
                      {(['emas', 'perak'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMetalType(m)}
                          className={`px-3 py-1 rounded-pill text-[11px] font-extrabold capitalize transition-all ${
                            metalType === m
                              ? 'bg-primary-gradient text-on-primary shadow-subtle'
                              : 'text-text-secondary'
                          }`}
                        >
                          {m === 'emas' ? 'Emas (85 gr)' : 'Perak (595 gr)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold text-text-primary">
                      Total Berat {metalType === 'emas' ? 'Emas' : 'Perak'} yang Dimiliki (Gram)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={metalTotalGramStr}
                      onChange={(e) => setMetalTotalGramStr(e.target.value)}
                      placeholder="Contoh: 100"
                      className="w-full h-11 px-3.5 rounded-input bg-surface-alt border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-bold font-mono tabular-nums text-text-primary"
                    />
                  </div>

                  {metalType === 'emas' && (
                    <div className="space-y-1">
                      <label className="block text-xs font-extrabold text-text-primary">
                        Bagian Perhiasan yang Dipakai Wajar Harian (Gram — Opsional)
                      </label>
                      <p className="text-[11px] text-text-muted leading-snug">
                        Menurut Jumhur Ulama, perhiasan wanita yang dipakai wajar tidak wajib zakat. Isi 0 bila seluruhnya berupa emas batangan/simpanan.
                      </p>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={metalWornGramStr}
                        onChange={(e) => setMetalWornGramStr(e.target.value)}
                        placeholder="0"
                        className="w-full h-11 px-3.5 rounded-input bg-surface-alt border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-bold font-mono tabular-nums text-text-primary"
                      />
                    </div>
                  )}
                </>
              )}

              {/* 4. Form Zakat Perdagangan */}
              {category === 'perdagangan' && (
                <>
                  <h2 className="text-sm font-extrabold text-text-primary">
                    Input Zakat Perdagangan / Usaha (Haul 1 Tahun)
                  </h2>
                  <CurrencyField
                    label="Kas Usaha & Modal yang Diputar"
                    value={tradeCapital}
                    onChange={setTradeCapital}
                  />
                  <CurrencyField
                    label="Nilai Stok Barang Dagangan Saat Ini"
                    hint="Aset tetap seperti ruko, meja, mesin & kendaraan operasional tidak ikut dihitung"
                    value={tradeStock}
                    onChange={setTradeStock}
                  />
                  <CurrencyField
                    label="Piutang Dagang Lancar"
                    value={tradeReceivable}
                    onChange={setTradeReceivable}
                  />
                  <CurrencyField
                    label="Utang Usaha Jangka Pendek / Jatuh Tempo (Pengurang)"
                    value={tradeDebt}
                    onChange={setTradeDebt}
                  />
                </>
              )}

              {/* 5. Form Zakat Pertanian */}
              {category === 'pertanian' && (
                <>
                  <h2 className="text-sm font-extrabold text-text-primary">
                    Input Zakat Pertanian / Hasil Panen
                  </h2>

                  <div className="grid grid-cols-2 gap-2">
                    {([
                      { id: 'gabah', label: 'Gabah Kering (Nishab 653 kg)' },
                      { id: 'beras', label: 'Beras Bersih (Nishab 524 kg)' },
                    ] as const).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setAgriCommodity(c.id)}
                        className={`p-2.5 rounded-button border text-xs font-extrabold transition-all ${
                          agriCommodity === c.id
                            ? 'bg-pastel-green border-primary text-primary-text'
                            : 'bg-surface-alt border-border text-text-secondary'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold text-text-primary">
                      Sistem Pengairan Lahan
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAgriIrrigation('alami')}
                        className={`p-2.5 rounded-button border text-left transition-all ${
                          agriIrrigation === 'alami'
                            ? 'bg-pastel-green border-primary text-primary-text'
                            : 'bg-surface-alt border-border text-text-secondary'
                        }`}
                      >
                        <div className="text-xs font-extrabold">Tadah Hujan / Alami (10%)</div>
                        <div className="text-[10.5px] opacity-85">Tanpa biaya pompa/beli air</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAgriIrrigation('biaya')}
                        className={`p-2.5 rounded-button border text-left transition-all ${
                          agriIrrigation === 'biaya'
                            ? 'bg-pastel-green border-primary text-primary-text'
                            : 'bg-surface-alt border-border text-text-secondary'
                        }`}
                      >
                        <div className="text-xs font-extrabold">Irigasi Berbiaya (5%)</div>
                        <div className="text-[10.5px] opacity-85">Memakai mesin pompa / beli air</div>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold text-text-primary">
                      Jumlah Hasil Panen (Kilogram)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={agriHarvestKgStr}
                      onChange={(e) => setAgriHarvestKgStr(e.target.value)}
                      placeholder="Contoh: 1000"
                      className="w-full h-11 px-3.5 rounded-input bg-surface-alt border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-bold font-mono tabular-nums text-text-primary"
                    />
                  </div>

                  <CurrencyField
                    label={`Harga Jual ${agriCommodity === 'gabah' ? 'Gabah' : 'Beras'} per Kg (Konversi Nilai Rupiah)`}
                    value={agriPricePerKg}
                    onChange={setAgriPricePerKg}
                  />
                </>
              )}

              {/* 6. Form Zakat Fitrah */}
              {category === 'fitrah' && (
                <>
                  <h2 className="text-sm font-extrabold text-text-primary">
                    Input Zakat Fitrah Keluarga (Ramadhan)
                  </h2>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-extrabold text-text-primary">
                      Jumlah Jiwa / Anggota Keluarga yang Dibayarkan
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFitrahPeople((p) => Math.max(1, p - 1))}
                        className="w-11 h-11 rounded-button bg-surface-alt border border-border font-extrabold text-lg text-text-primary hover:border-primary/40 active:scale-95"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={fitrahPeople}
                        onChange={(e) => setFitrahPeople(Math.max(1, Number(e.target.value) || 1))}
                        className="w-24 h-11 text-center rounded-input bg-surface-alt border border-border font-extrabold font-mono text-base text-text-primary tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() => setFitrahPeople((p) => Math.min(50, p + 1))}
                        className="w-11 h-11 rounded-button bg-surface-alt border border-border font-extrabold text-lg text-text-primary hover:border-primary/40 active:scale-95"
                      >
                        +
                      </button>
                      <span className="text-xs font-bold text-text-secondary">Jiwa</span>
                    </div>
                  </div>

                  <CurrencyField
                    label="Harga Beras yang Dikonsumsi Sehari-hari (per Kg)"
                    hint="Standar zakat fitrah: 2,5 kg beras per jiwa. Ubah sesuai kualitas beras konsumsi rumah tangga Anda."
                    value={ricePrice}
                    onChange={(v) => updateRefPrices(goldPrice, silverPrice, v)}
                  />
                </>
              )}
            </Card>

            {/* Kartu Hasil Perhitungan Zakat */}
            <Card className="lg:col-span-5 p-4 sm:p-5 bg-surface border-border shadow-elevated space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                  Hasil Perhitungan
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-pill border ${
                    calcResult.isMandatory
                      ? 'bg-pastel-green text-primary-text border-primary/35'
                      : 'bg-pastel-yellow text-amber-800 dark:text-amber-300 border-amber-400/35'
                  }`}
                >
                  {calcResult.isMandatory ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Wajib Zakat</span>
                    </>
                  ) : (
                    <>
                      <Info className="w-3.5 h-3.5" />
                      <span>Belum Mencapai Nishab</span>
                    </>
                  )}
                </span>
              </div>

              <div className="p-4 rounded-card bg-gradient-to-br from-emerald-900 to-teal-950 text-white space-y-1.5 shadow-card border border-emerald-500/30">
                <div className="text-[11px] text-emerald-200 font-semibold">
                  {calcResult.isMandatory
                    ? 'Nominal Zakat yang Wajib Dikeluarkan:'
                    : 'Kewajiban Zakat Saat Ini:'}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-amber-300 tracking-tight">
                  {formatRupiah(calcResult.zakatRupiah)}
                </div>
                {calcResult.extraUnitDisplay && (
                  <div className="text-xs font-bold text-emerald-100 pt-0.5">
                    {calcResult.extraUnitDisplay}
                  </div>
                )}
                {!calcResult.isMandatory && calcResult.recommendedInfaq > 0 && (
                  <div className="pt-1.5 mt-1.5 border-t border-white/15 text-[11.5px] text-emerald-100/90 leading-snug">
                    💡 Harta Anda belum mencapai batas Nishab sehingga belum wajib zakat, namun sangat dianjurkan <strong>Infaq / Sedekah Sunnah</strong> (misal 2,5% ={' '}
                    <strong className="text-amber-200 font-mono">
                      {formatRupiah(calcResult.recommendedInfaq)}
                    </strong>
                    ).
                  </div>
                )}
              </div>

              {/* Rincian Angka Transparan */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-border/70">
                  <span className="text-text-secondary">{calcResult.netAssetLabel}</span>
                  <span className="font-bold font-mono text-text-primary text-right tabular-nums">
                    {calcResult.netAssetDisplay}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-border/70">
                  <span className="text-text-secondary">{calcResult.nishabLabel}</span>
                  <span className="font-bold font-mono text-text-primary text-right tabular-nums">
                    {calcResult.nishabDisplay}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5">
                  <span className="text-text-secondary">Kadar / Tarif Zakat</span>
                  <span className="font-extrabold text-primary-text tabular-nums">
                    {calcResult.rateDisplay}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-button bg-surface-alt border border-border text-[11px] text-text-secondary leading-relaxed">
                {calcResult.formulaNote}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('asnaf-doa')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary-text hover:underline"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Baca Doa Niat Zakat →</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(
                      'calc-summary',
                      `${calcResult.title}\n• ${calcResult.netAssetLabel}: ${calcResult.netAssetDisplay}\n• ${calcResult.nishabLabel}: ${calcResult.nishabDisplay}\n• Status: ${
                        calcResult.isMandatory ? 'Wajib Zakat' : 'Belum Mencapai Nishab'
                      }\n• Total Zakat: ${formatRupiah(calcResult.zakatRupiah)}${
                        calcResult.extraUnitDisplay ? ` (${calcResult.extraUnitDisplay})` : ''
                      }`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-surface-alt hover:bg-pastel-green border border-border text-xs font-bold text-text-primary transition-colors active:scale-95"
                >
                  {copiedKey === 'calc-summary' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" />
                      <span>Ringkasan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Hasil</span>
                    </>
                  )}
                </button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ── TAB 2: PENJELASAN ZAKAT, SYARAT & JENIS-JENISNYA ──────────── */}
      {activeTab === 'jenis-fiqh' && (
        <div className="space-y-4 animate-fade-in">
          {/* Pengertian & Dalil Al-Qur'an */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3.5">
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-extrabold text-text-primary">
                Apa Itu Zakat &amp; Hikmah Disyariatkannya?
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed">
                Secara bahasa, <strong>Zakat (الزَّكَاةُ)</strong> bermakna <em>suci, tumbuh, berkah, dan berkembang</em>. Secara syariat, zakat adalah kadar harta tertentu yang wajib dikeluarkan oleh seorang muslim apabila telah mencapai syarat (Nishab &amp; Haul) untuk diserahkan kepada 8 golongan yang berhak menerimanya (Mustahik). Zakat bukan mengurangi harta, melainkan membersihkan harta dari hak orang lain dan menumbuhkan keberkahannya.
              </p>
            </div>

            <div className="p-4 rounded-card bg-pastel-green/35 border border-primary/25 space-y-2.5">
              <div className="text-[11px] font-extrabold text-primary-text uppercase tracking-wider">
                Dalil Kewajiban Zakat · {ZAKAT_QURAN_DALIL.surah}
              </div>
              <p
                dir="rtl"
                className="font-arabic text-xl sm:text-2xl text-text-primary text-right leading-[2.35]"
              >
                {ZAKAT_QURAN_DALIL.arabic}
              </p>
              <p className="text-xs italic font-semibold text-primary-text leading-relaxed">
                {ZAKAT_QURAN_DALIL.latin}
              </p>
              <p className="text-xs text-text-secondary leading-relaxed">
                &ldquo;{ZAKAT_QURAN_DALIL.translation}&rdquo;
              </p>
            </div>
          </Card>

          {/* 5 Syarat Wajib Zakat */}
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
            <h3 className="text-sm font-extrabold text-text-primary">
              5 Syarat Umum Wajib Zakat Maal
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SYARAT_WAJIB_ZAKAT.map((s) => (
                <div
                  key={s.title}
                  className="p-3 rounded-card bg-surface-alt border border-border space-y-1"
                >
                  <div className="text-xs font-extrabold text-text-primary">{s.title}</div>
                  <p className="text-[11.5px] text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* 7 Jenis Zakat Lengkap */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-text-primary px-0.5">
              Jenis-Jenis Zakat dalam Syariat Islam
            </h3>
            {ZAKAT_TYPES_GUIDE.map((zg) => (
              <Card key={zg.id} className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-text-primary">{zg.title}</h4>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-pill bg-pastel-green text-primary-text">
                        Kadar: {zg.rateLabel}
                      </span>
                      <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-pill bg-surface-alt border border-border text-text-secondary">
                        Nishab: {zg.nishabLabel}
                      </span>
                      <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-pill bg-surface-alt border border-border text-text-secondary">
                        Waktu: {zg.haulLabel}
                      </span>
                    </div>
                  </div>
                  <span dir="rtl" className="font-arabic text-base text-primary-text shrink-0">
                    {zg.arabicTitle}
                  </span>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">{zg.description}</p>

                <div className="space-y-1.5 pt-1 border-t border-border/60">
                  {zg.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-text-primary leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB 3: 8 GOLONGAN PENERIMA (ASNAF) & DOA NIAT ZAKAT ───────── */}
      {activeTab === 'asnaf-doa' && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
            <div>
              <h2 className="text-sm font-extrabold text-text-primary">
                8 Golongan Penerima Zakat (Asnaf · QS. At-Taubah: 60)
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Allah Ta&apos;ala menetapkan secara khusus siapa saja yang berhak menerima penyaluran dana zakat.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ASNAF_DELAPAN.map((a) => (
                <div
                  key={a.number}
                  className="p-3.5 rounded-card bg-surface-alt border border-border space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-primary-gradient text-on-primary font-extrabold text-xs flex items-center justify-center">
                        {a.number}
                      </span>
                      <h3 className="text-xs font-extrabold text-text-primary">{a.name}</h3>
                    </div>
                    <span dir="rtl" className="font-arabic text-sm text-primary-text">
                      {a.arabic}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-text-secondary leading-relaxed">
                    {a.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-3">
            <h2 className="text-sm font-extrabold text-text-primary px-0.5">
              Bacaan Niat &amp; Doa Zakat
            </h2>
            {ZAKAT_PRAYERS.map((zp) => (
              <Card key={zp.id} className="p-4 sm:p-5 bg-surface border-border shadow-card space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-extrabold text-text-primary">
                    {zp.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        zp.id,
                        `${zp.arabic}\n${zp.latin}\n"${zp.translation}"`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-surface-alt hover:bg-pastel-green border border-border text-[11px] font-bold text-text-primary transition-colors active:scale-95 shrink-0"
                  >
                    {copiedKey === zp.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 rounded-card bg-surface-alt/70 border border-border">
                  <p
                    dir="rtl"
                    className="font-arabic text-xl sm:text-2xl text-text-primary text-right leading-[2.35]"
                  >
                    {zp.arabic}
                  </p>
                </div>

                <p className="text-xs italic font-semibold text-primary-text leading-relaxed">
                  {zp.latin}
                </p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  &ldquo;{zp.translation}&rdquo;
                </p>
                <div className="text-[10.5px] text-text-muted font-medium pt-1 border-t border-border/60">
                  Catatan: {zp.note}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
