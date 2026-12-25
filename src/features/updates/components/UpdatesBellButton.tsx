'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  Bell,
  X,
  CheckCheck,
  Sparkles,
  ArrowRight,
  Wrench,
  TrendingUp,
  MessageSquarePlus,
} from 'lucide-react';
import { useAuthStore } from '@/features/auth/authStore';
import {
  CrescentStarsMark,
  FloatingLightMotes,
} from '@/features/home/components/HomeIslamicOrnaments';
import {
  APP_UPDATES,
  CURRENT_APP_VERSION,
  SEEN_UPDATES_STORAGE_KEY,
  type UpdateItemType,
} from '../appUpdates';
import { cn } from '@/lib/utils';

// Lazy-load tab Masukan agar Firebase SDK tidak membebani bundle awal seluruh halaman
const UpdatesFeedbackTab = dynamic(() => import('./UpdatesFeedbackTab'), {
  ssr: false,
  loading: () => (
    <div className="space-y-3 py-4">
      <div className="h-14 rounded-2xl animate-shimmer-wave" />
      <div className="h-24 rounded-2xl animate-shimmer-wave" />
      <div className="h-10 rounded-button animate-shimmer-wave" />
    </div>
  ),
});

type ModalTab = 'updates' | 'masukan';

function readSeenIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SEEN_UPDATES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeSeenIds(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SEEN_UPDATES_STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent('iqraUpdatesSeenChanged', { detail: ids }));
  } catch {}
}

const TYPE_META: Record<
  UpdateItemType,
  { label: string; badgeClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  new: {
    label: 'Fitur Baru',
    badgeClass: 'bg-pastel-green text-pastel-green-text border-primary/25',
    icon: Sparkles,
  },
  improved: {
    label: 'Peningkatan',
    badgeClass: 'bg-pastel-blue text-pastel-blue-text border-blue-400/25',
    icon: TrendingUp,
  },
  fix: {
    label: 'Perbaikan',
    badgeClass: 'bg-pastel-yellow text-pastel-yellow-text border-amber-400/25',
    icon: Wrench,
  },
};

export function UpdatesBellButton({ className }: { className?: string }) {
  const { openAuthModal } = useAuthStore();
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<ModalTab>('updates');
  const [viewedUpdates, setViewedUpdates] = React.useState(false);
  const [seenIds, setSeenIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    setSeenIds(readSeenIds());
    setMounted(true);

    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<string[]>).detail;
      if (Array.isArray(detail)) setSeenIds(detail);
      else setSeenIds(readSeenIds());
    };
    window.addEventListener('iqraUpdatesSeenChanged', onSync);
    return () => window.removeEventListener('iqraUpdatesSeenChanged', onSync);
  }, []);

  const seenSet = React.useMemo(() => new Set(seenIds), [seenIds]);
  const unreadCount = mounted
    ? APP_UPDATES.filter((item) => !seenSet.has(item.id)).length
    : 0;

  const markAllRead = React.useCallback(() => {
    const allIds = APP_UPDATES.map((item) => item.id);
    setSeenIds(allIds);
    writeSeenIds(allIds);
  }, []);

  const handleOpen = () => {
    setActiveTab('updates');
    setViewedUpdates(true);
    setOpen(true);
  };

  const handleClose = React.useCallback(() => {
    setOpen(false);
    if (viewedUpdates && unreadCount > 0) {
      markAllRead();
    }
  }, [viewedUpdates, unreadCount, markAllRead]);

  const handleRequestLogin = () => {
    // Tutup modal lonceng dulu agar modal login Google tampil paling depan
    setOpen(false);
    setTimeout(() => openAuthModal(), 80);
  };

  // Tutup dengan tombol Escape & kunci scroll latar saat modal terbuka
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, handleClose]);

  const badgeText = unreadCount > 9 ? '9+' : String(unreadCount);

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className={cn(
          'relative w-9 h-9 rounded-button bg-surface-alt border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-border/40 transition-transform duration-150 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0',
          className
        )}
        aria-label={
          unreadCount > 0
            ? `Informasi update terbaru (${unreadCount} belum dibaca)`
            : 'Informasi update dan masukan'
        }
        title={
          unreadCount > 0
            ? `${unreadCount} info update terbaru & masukan`
            : 'Info update & masukan'
        }
      >
        <Bell
          className={cn(
            'w-4 h-4',
            unreadCount > 0 ? 'text-primary-text animate-bell-gentle' : 'text-text-secondary'
          )}
        />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-pill bg-red-600 text-white text-[10px] font-extrabold leading-none flex items-center justify-center ring-2 ring-surface shadow-subtle tabular-nums"
          >
            {badgeText}
          </span>
        )}
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-4 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-label="Info Update & Masukan Pengguna Iqra"
            onClick={handleClose}
          >
            <div
              className="w-full sm:max-w-lg max-h-[88vh] bg-surface border border-border rounded-t-[26px] sm:rounded-card shadow-elevated flex flex-col overflow-hidden animate-slide-up"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bernuansa Islami Ringan */}
              <div className="relative overflow-hidden p-4 border-b border-border bg-gradient-to-br from-pastel-green/35 via-surface to-pastel-yellow/25 dark:from-pastel-green/15 dark:via-surface dark:to-pastel-cyan/10 shrink-0 space-y-3">
                <FloatingLightMotes className="opacity-45" />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-surface/90 dark:bg-surface-alt border border-primary/25 flex items-center justify-center shrink-0 shadow-subtle">
                      <CrescentStarsMark size={28} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-sm sm:text-base font-extrabold text-text-primary leading-tight">
                          Info &amp; Masukan
                        </h2>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-primary-gradient text-on-primary">
                          {CURRENT_APP_VERSION}
                        </span>
                      </div>
                      <p className="text-[11px] text-text-secondary mt-0.5 truncate">
                        {activeTab === 'updates'
                          ? unreadCount > 0
                            ? `${unreadCount} pembaruan baru untukmu`
                            : 'Semua pembaruan sudah dibaca'
                          : 'Kirim ide, kritik & koreksi ke cloud'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {activeTab === 'updates' && unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllRead}
                        className="h-8 px-2.5 rounded-pill bg-surface/90 border border-border hover:border-primary/40 text-[11px] font-bold text-primary-text inline-flex items-center gap-1 transition-colors"
                        title="Tandai semua sudah dibaca"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Tandai</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-8 h-8 rounded-full bg-surface/90 hover:bg-surface-alt border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
                      aria-label="Tutup panel"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 2 Tab Pill: Info Update & Masukan */}
                <div className="relative z-10 grid grid-cols-2 p-1 bg-surface-alt/90 rounded-pill border border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('updates');
                      setViewedUpdates(true);
                    }}
                    className={cn(
                      'h-9 px-3 rounded-pill text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98]',
                      activeTab === 'updates'
                        ? 'bg-primary-gradient text-on-primary shadow-subtle'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    <Bell className="w-3.5 h-3.5 shrink-0" />
                    <span>Info Update</span>
                    {unreadCount > 0 && (
                      <span
                        className={cn(
                          'min-w-[17px] h-[17px] px-1 rounded-pill text-[10px] font-extrabold leading-none flex items-center justify-center tabular-nums',
                          activeTab === 'updates'
                            ? 'bg-red-600 text-white'
                            : 'bg-red-600 text-white'
                        )}
                      >
                        {badgeText}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('masukan')}
                    className={cn(
                      'h-9 px-3 rounded-pill text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98]',
                      activeTab === 'masukan'
                        ? 'bg-primary-gradient text-on-primary shadow-subtle'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 shrink-0" />
                    <span>Masukan</span>
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {activeTab === 'updates' ? (
                  <div className="space-y-3 animate-fade-in">
                    {APP_UPDATES.map((item) => {
                      const isUnread = !seenSet.has(item.id);
                      const meta = TYPE_META[item.type];
                      const Icon = meta.icon;

                      return (
                        <div
                          key={item.id}
                          className={cn(
                            'rounded-2xl border p-3.5 sm:p-4 space-y-2 transition-colors',
                            isUnread
                              ? 'bg-pastel-green/20 dark:bg-pastel-green/10 border-primary/35'
                              : 'bg-surface-alt/55 border-border'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={cn(
                                  'inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-pill border',
                                  meta.badgeClass
                                )}
                              >
                                <Icon className="w-3 h-3" />
                                <span>{meta.label}</span>
                              </span>
                              <span className="text-[10px] font-mono font-bold text-text-muted">
                                {item.version}
                              </span>
                              {isUnread && (
                                <span className="w-2 h-2 rounded-full bg-red-600 inline-block" title="Baru" />
                              )}
                            </div>
                            <span className="text-[10px] font-semibold text-text-muted">
                              {item.date}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-xs sm:text-sm font-extrabold text-text-primary leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-[11px] sm:text-xs text-text-secondary mt-1 leading-relaxed">
                              {item.summary}
                            </p>
                          </div>

                          {item.href && (
                            <div className="pt-1">
                              <Link
                                href={item.href}
                                onClick={handleClose}
                                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary-text hover:underline"
                              >
                                <span>{item.ctaLabel || 'Lihat Fitur'}</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <UpdatesFeedbackTab onRequestLogin={handleRequestLogin} />
                )}
              </div>

              {/* Footer */}
              <div className="p-3.5 border-t border-border bg-surface flex items-center justify-between gap-2 shrink-0 safe-bottom">
                <span className="text-[11px] text-text-muted font-medium truncate">
                  Semoga bermanfaat &amp; menjadi amal kebaikan.
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="h-9 px-4 rounded-button bg-surface-alt hover:bg-border/60 border border-border text-text-primary text-xs font-extrabold active:scale-95 transition-all shrink-0"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
