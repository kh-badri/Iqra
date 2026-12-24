import type * as React from 'react';

type ThemeValue = 'light' | 'dark' | 'system';

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
let activeTransitionId = 0;

function resolveIsDark(theme: ThemeValue): boolean {
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyThemeClassDirectly(isDark: boolean) {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(isDark ? 'dark' : 'light');
  root.style.colorScheme = isDark ? 'dark' : 'light';
}

function getOriginFromEvent(event?: React.MouseEvent<HTMLElement>): { x: number; y: number } {
  const fallbackX = window.innerWidth / 2;
  const fallbackY = window.innerHeight / 2;
  if (!event) return { x: fallbackX, y: fallbackY };

  const target = event.currentTarget;
  if (target && typeof target.getBoundingClientRect === 'function') {
    const rect = target.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
      };
    }
  }

  if (event.clientX > 0 || event.clientY > 0) {
    return { x: Math.round(event.clientX), y: Math.round(event.clientY) };
  }

  return { x: fallbackX, y: fallbackY };
}

/**
 * Mengganti tema light/dark/system secara halus (60fps, ringan):
 * - Memakai View Transitions API (circular GPU reveal dari titik klik) pada browser modern.
 * - Fallback kelas sementara `html.theme-switching` agar seluruh permukaan, teks, dan border
 *   berubah serentak tanpa beban transisi permanen saat scroll.
 * - Otomatis instan jika pengguna mengaktifkan `prefers-reduced-motion: reduce`.
 */
export function switchThemeSmoothly(
  nextTheme: ThemeValue,
  setTheme: (theme: string) => void,
  event?: React.MouseEvent<HTMLElement>
) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    setTheme(nextTheme);
    return;
  }

  const root = document.documentElement;
  const prevIsDark = root.classList.contains('dark');
  const nextIsDark = resolveIsDark(nextTheme);

  // Jika tampilan terang/gelap tidak berubah (mis. system sama dengan tema aktif), langsung simpan
  if (prevIsDark === nextIsDark) {
    setTheme(nextTheme);
    return;
  }

  // Hormati preferensi pengguna untuk mengurangi animasi
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    setTheme(nextTheme);
    return;
  }

  const doc = document as DocumentWithVT;

  // Jalur utama: View Transitions API (1x GPU dissolve circular reveal, tanpa patah-patah per elemen)
  if (typeof doc.startViewTransition === 'function') {
    const { x, y } = getOriginFromEvent(event);
    const maxRadius = Math.ceil(
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )
    );

    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-r', `${maxRadius}px`);

    const tid = ++activeTransitionId;
    root.classList.remove('theme-switching');
    root.classList.add('theme-vt-active');

    let transition: ViewTransitionLike | undefined;
    try {
      transition = doc.startViewTransition(() => {
        applyThemeClassDirectly(nextIsDark);
        setTheme(nextTheme);
      });
    } catch {
      root.classList.remove('theme-vt-active');
      applyThemeClassDirectly(nextIsDark);
      setTheme(nextTheme);
      return;
    }

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (tid === activeTransitionId) {
          root.classList.remove('theme-vt-active');
        }
      });
    return;
  }

  // Jalur fallback: fade serentak sementara untuk browser tanpa View Transitions API
  if (fallbackTimer) clearTimeout(fallbackTimer);
  root.classList.add('theme-switching');

  // Paksa reflow tipis agar kelas transisi sudah aktif sebelum warna berganti
  void root.offsetWidth;
  applyThemeClassDirectly(nextIsDark);
  setTheme(nextTheme);

  fallbackTimer = setTimeout(() => {
    root.classList.remove('theme-switching');
    fallbackTimer = null;
  }, 420);
}
