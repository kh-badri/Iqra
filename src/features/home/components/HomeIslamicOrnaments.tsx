import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Ornamen Geometris Islami Bintang 8 Sudut (Rub el Hizb / Khatam)
 * Pure inline SVG sangat ringan (~1 KB), hanya memakai animasi CSS transform (GPU 60fps).
 */
export function IslamicStarPattern({
  className,
  size = 180,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      {/* Dua persegi tumpang tindih membentuk Rub el Hizb */}
      <rect
        x="24"
        y="24"
        width="72"
        height="72"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="24"
        y="24"
        width="72"
        height="72"
        rx="4"
        transform="rotate(45 60 60)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Lingkaran dalam & bingkai titik pusat */}
      <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
      {/* Bintang luar halus */}
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
    </svg>
  );
}

/**
 * Aksen Bulan Sabit & Bintang Kecil yang Berkelip Halus
 */
export function CrescentStarsMark({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <path
        d="M21.5 6.5A11.5 11.5 0 1 0 29.5 24.5A9.2 9.2 0 1 1 21.5 6.5Z"
        fill="currentColor"
        className="animate-crescent-sway origin-center"
      />
      <path
        d="M27.5 7.5L28.5 10.2L31.2 11.2L28.5 12.2L27.5 15L26.5 12.2L23.8 11.2L26.5 10.2L27.5 7.5Z"
        fill="currentColor"
        className="animate-star-twinkle origin-center"
      />
      <circle
        cx="22"
        cy="17"
        r="1.3"
        fill="currentColor"
        className="animate-star-twinkle delay-200"
      />
    </svg>
  );
}
