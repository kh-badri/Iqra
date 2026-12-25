/* eslint-disable @next/next/no-img-element */
'use client';

import * as React from 'react';
import {
  Send,
  Star,
  CheckCircle2,
  AlertCircle,
  LogIn,
  Lightbulb,
  AlertTriangle,
  BookOpen,
  MessageCircle,
  Cloud,
  Sparkles,
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { useAuthStore } from '@/features/auth/authStore';
import { getFirebaseFirestore } from '@/lib/firebase';
import {
  MosqueDomeMoonStarsIcon,
  CrescentStarsMark,
  FloatingLightMotes,
} from '@/features/home/components/HomeIslamicOrnaments';
import { cn } from '@/lib/utils';

type FeedbackCategory = 'saran' | 'kritik' | 'koreksi' | 'lainnya';

const CATEGORIES: Array<{
  id: FeedbackCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: string;
}> = [
  { id: 'saran', label: 'Ide & Saran', icon: Lightbulb, tone: 'text-amber-500' },
  { id: 'kritik', label: 'Kritik', icon: AlertTriangle, tone: 'text-rose-500' },
  { id: 'koreksi', label: 'Koreksi Data', icon: BookOpen, tone: 'text-emerald-500' },
  { id: 'lainnya', label: 'Lainnya', icon: MessageCircle, tone: 'text-sky-500' },
];

const RATING_LABELS: Record<number, string> = {
  5: 'Sangat Bermanfaat',
  4: 'Bagus & Rapi',
  3: 'Cukup Baik',
  2: 'Perlu Ditingkatkan',
  1: 'Kurang Memuaskan',
};

export default function UpdatesFeedbackTab({
  onRequestLogin,
}: {
  onRequestLogin: () => void;
}) {
  const { user, isLoaded, initFromStorage } = useAuthStore();
  const [category, setCategory] = React.useState<FeedbackCategory>('saran');
  const [rating, setRating] = React.useState<number>(5);
  const [ratingBounce, setRatingBounce] = React.useState<number | null>(null);
  const [message, setMessage] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [successInfo, setSuccessInfo] = React.useState<'cloud' | 'server' | 'both' | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!isLoaded) initFromStorage();
  }, [isLoaded, initFromStorage]);

  const handleStarClick = (star: number) => {
    setRating(star);
    setRatingBounce(star);
    setTimeout(() => setRatingBounce((cur) => (cur === star ? null : cur)), 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user.isGuest) {
      onRequestLogin();
      return;
    }

    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setErrorMsg('Mohon tuliskan masukan atau saran minimal 5 karakter.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessInfo(null);

    const payload = {
      userId: user.id,
      name: user.name || 'Pengguna Iqra',
      email: user.email || '',
      picture: user.picture || '',
      category,
      rating,
      message: trimmed,
      createdAt: new Date().toISOString(),
      timestamp: Date.now(),
      source: 'bell-modal',
    };

    let phpOk = false;
    let firestoreOk = false;

    // 1. Kirim ke Cloud Firestore ('feedbacks' — dibaca langsung oleh panel /admin/)
    try {
      const firestore = getFirebaseFirestore();
      if (firestore) {
        await addDoc(collection(firestore, 'feedbacks'), payload);
        firestoreOk = true;
      }
    } catch (err) {
      console.warn('Gagal menyimpan masukan ke Firestore:', err);
    }

    // 2. Kirim juga ke API PHP cPanel (/api/feedback.php)
    try {
      const res = await fetch('/api/feedback.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        phpOk = true;
      }
    } catch (err) {
      console.warn('Gagal menyimpan masukan ke server cPanel:', err);
    }

    setSubmitting(false);

    if (firestoreOk || phpOk) {
      setSuccessInfo(firestoreOk && phpOk ? 'both' : firestoreOk ? 'cloud' : 'server');
      setMessage('');
    } else {
      setErrorMsg('Maaf, masukan gagal terkirim. Pastikan koneksi internet aktif lalu coba lagi.');
    }
  };

  // Gerbang Login Google Wajib
  if (user.isGuest) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-pastel-green/45 via-surface to-pastel-yellow/35 dark:from-pastel-green/15 dark:via-surface-alt/50 dark:to-pastel-cyan/10 p-5 text-center space-y-3.5">
          <FloatingLightMotes className="opacity-55" />

          <div className="relative z-10 flex justify-center">
            <MosqueDomeMoonStarsIcon width={108} className="w-[100px] h-auto" />
          </div>

          <div className="relative z-10 space-y-1.5 max-w-sm mx-auto">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-pill bg-pastel-yellow text-pastel-yellow-text border border-warning/25">
              <Cloud className="w-3 h-3" />
              <span>Tersimpan Langsung ke Cloud</span>
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-text-primary">
              Masuk dengan Google untuk Mengirim Masukan
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Saran fitur, kritik, atau koreksi bacaan Anda sangat berarti bagi pengembangan Iqra. Masuk akun Google dulu agar masukan tersimpan aman ke cloud dan terbebas dari spam.
            </p>
          </div>

          <div className="relative z-10 pt-1">
            <button
              type="button"
              onClick={onRequestLogin}
              className="w-full sm:w-auto h-10 px-6 rounded-pill bg-primary-gradient text-on-primary text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-card hover:opacity-95 transition-all active:scale-95"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk dengan Akun Google</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Tampilan Sukses dengan Animasi Islami Hangat
  if (successInfo) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-pastel-green/25 dark:bg-pastel-green/15 p-6 text-center space-y-3 animate-scale-in">
        <FloatingLightMotes className="opacity-65" />
        <div className="relative z-10 flex items-center justify-center">
          <div className="relative w-14 h-14 rounded-full bg-surface border border-primary/25 shadow-subtle flex items-center justify-center">
            <CrescentStarsMark size={38} />
            <Sparkles className="w-4 h-4 text-warning absolute -top-1 -right-1 animate-star-burst-pop" />
          </div>
        </div>
        <div className="relative z-10 space-y-1">
          <h3 className="text-base font-extrabold text-text-primary">
            Jazakallahu Khairan!
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed max-w-sm mx-auto">
            Masukan Anda telah tersimpan langsung ke{' '}
            <strong className="text-primary-text">
              {successInfo === 'both'
                ? 'Cloud Firestore & Server Iqra'
                : successInfo === 'cloud'
                  ? 'Cloud Firestore'
                  : 'Server Iqra'}
            </strong>{' '}
            dan akan segera ditinjau oleh pengelola.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSuccessInfo(null)}
          className="relative z-10 h-9 px-5 rounded-pill bg-primary-gradient text-on-primary text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-subtle active:scale-95 transition-transform"
        >
          <span>Kirim Masukan Lain</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 animate-fade-in">
      {/* Banner Akun Terhubung */}
      <div className="relative overflow-hidden flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-pastel-green/20 dark:bg-pastel-green/10 border border-primary/25">
        <div className="flex items-center gap-2.5 min-w-0">
          {user.picture ? (
            <img
              src={user.picture}
              alt={user.name || 'Pengguna'}
              className="w-9 h-9 rounded-full object-cover border border-primary/25 shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-primary-gradient text-on-primary text-xs font-extrabold flex items-center justify-center shrink-0">
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
          )}
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-text-primary truncate leading-tight">
              {user.name}
            </div>
            <div className="text-[10.5px] text-text-secondary truncate mt-0.5">
              {user.email}
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-surface border border-primary/25 text-primary-text shrink-0">
          <CheckCircle2 className="w-3 h-3" />
          <span>Cloud Aktif</span>
        </span>
      </div>

      {/* Pilihan Kategori */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-extrabold text-text-secondary block">
          Kategori Masukan
        </span>
        <div className="grid grid-cols-2 gap-2">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  'h-10 px-3 rounded-button border text-xs font-bold flex items-center gap-2 transition-all active:scale-[0.98]',
                  active
                    ? 'bg-pastel-green/40 dark:bg-pastel-green/20 border-primary text-text-primary shadow-subtle'
                    : 'bg-surface-alt/60 border-border text-text-secondary hover:border-primary/40 hover:text-text-primary'
                )}
              >
                <Icon className={cn('w-4 h-4 shrink-0', cat.tone)} />
                <span className="truncate">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rating Bintang */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-extrabold text-text-secondary block">
          Penilaian Aplikasi
        </span>
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-surface-alt/60 border border-border">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleStarClick(star)}
                aria-label={`Beri ${star} bintang`}
                className="p-0.5 transition-transform hover:scale-110 active:scale-95"
              >
                <Star
                  className={cn(
                    'w-5 h-5 transition-colors',
                    star <= rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-border hover:text-amber-300',
                    ratingBounce === star && 'animate-check-bounce'
                  )}
                />
              </button>
            ))}
          </div>
          <span className="text-[11px] font-bold text-text-secondary">
            {RATING_LABELS[rating]}
          </span>
        </div>
      </div>

      {/* Pesan */}
      <div className="space-y-1.5">
        <label htmlFor="bell-feedback-msg" className="text-[11px] font-extrabold text-text-secondary block">
          Pesan Masukan &amp; Saran
        </label>
        <textarea
          id="bell-feedback-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1000}
          placeholder="Ceritakan saran fitur baru, masukan tampilan, atau koreksi bacaan..."
          className="w-full text-xs sm:text-sm p-3 rounded-xl bg-surface-alt/70 border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all resize-none"
          required
        />
        <div className="flex items-center justify-between text-[10.5px] text-text-muted">
          <span className="inline-flex items-center gap-1">
            <Cloud className="w-3 h-3 text-primary-text" />
            <span>Tersimpan ke Cloud &amp; ditinjau Admin</span>
          </span>
          <span className="font-mono tabular-nums">{message.length}/1000</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-2.5 rounded-xl bg-danger/10 border border-danger/25 text-danger text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || message.trim().length < 5}
        className="w-full h-10 rounded-button bg-primary-gradient text-on-primary text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-subtle hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
      >
        {submitting ? (
          <>
            <span className="w-3.5 h-3.5 border-2 border-[#0D3B13]/30 border-t-[#0D3B13] rounded-full animate-spin" />
            <span>Mengirim ke Cloud...</span>
          </>
        ) : (
          <>
            <Send className="w-3.5 h-3.5" />
            <span>Kirim Masukan ke Cloud</span>
          </>
        )}
      </button>
    </form>
  );
}
