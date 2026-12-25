'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Bell, X, CheckCheck, Sparkles, ArrowRight, Wrench, TrendingUp } from 'lucide-react';
import {
  APP_UPDATES,
  CURRENT_APP_VERSION,
  SEEN_UPDATES_STORAGE_KEY,
  type UpdateItemType,
} from '../appUpdates';
import { cn } from '@/lib/utils';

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
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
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

  // Tutup dengan tombol Escape & kunci scroll latar saat modal terbuka
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const seenSet = React.useMemo(() => new Set(seenIds), [seenIds]);
  const unreadCount = mounted
    ? APP_UPDATES.filter((item) => !seenSet.has(item.id)).length
    : 0;

  const markAllRead = () => {
    const allIds = APP_UPDATES.map((item) => item.id);
    setSeenIds(allIds);
    writeSeenIds(allIds);
  };

  const handleClose = () => {
    setOpen(false);
    // Jika pengguna sudah membuka dan membaca panel update, bersihkan badge angka merah
    if (unreadCount > 0) {
      markAllRead();
    }
  };

  const badgeText = unreadCount > 9 ? '9+' : String(unreadCount);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          'relative w-9 h-9 rounded-button bg-surface-alt border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-border/40 transition-transform duration-150 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0',
          className
        )}
        aria-label={
          unreadCount > 0
            ? `Informasi update terbaru (${unreadCount} belum dibaca)`
            : 'Informasi update aplikasi'
        }
        title={
          unreadCount > 0
            ? `${unreadCount} info update terbaru`
            : 'Info update aplikasi'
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
            aria-label="Informasi Update Terbaru Iqra"
            onClick={handleClose}
          >
            <div
              className="w-full sm:max-w-lg max-h-[85vh] bg-surface border border-border rounded-t-[26px] sm:rounded-card shadow-elevated flex flex-col overflow-hidden animate-slide-up"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-3 bg-surface shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-pastel-green text-primary-text border border-primary/20 flex items-center justify-center shrink-0">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-sm sm:text-base font-extrabold text-text-primary leading-tight">
                        Info Update Terbaru
                      </h2>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-pill bg-primary-gradient text-on-primary">
                        {CURRENT_APP_VERSION}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-secondary mt-0.5">
                      {unreadCount > 0
                        ? `${unreadCount} pembaruan baru untukmu`
                        : 'Semua pembaruan sudah dibaca'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllRead}
                      className="h-8 px-2.5 rounded-pill bg-surface-alt border border-border hover:border-primary/40 text-[11px] font-bold text-primary-text inline-flex items-center gap-1 transition-colors"
                      title="Tandai semua sudah dibaca"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Tandai</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-8 h-8 rounded-full bg-surface-alt hover:bg-border/60 border border-border flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
                    aria-label="Tutup panel update"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Changelog List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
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

              {/* Footer */}
              <div className="p-3.5 sm:p-4 border-t border-border bg-surface flex items-center justify-between gap-2 shrink-0 safe-bottom">
                <span className="text-[11px] text-text-muted font-medium">
                  Semoga bermanfaat &amp; menjadi amal kebaikan.
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="h-9 px-4 rounded-button bg-primary-gradient text-on-primary text-xs font-extrabold active:scale-95 transition-transform"
                >
                  Mengerti
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
