'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * 1. Colorful Dual-Ring Islamic Medallion (Rub el Hizb / Khatam)
 * Bintang geometris 8 sudut berwarna Zamrud, Toska, & Emas.
 * Dua cincin berputar berlawanan arah menggunakan CSS transform murni (GPU 60fps).
 */
export function ColorfulIslamicMedallion({
  className,
  size = 120,
}: {
  className?: string;
  size?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gradGold = `med-gold-${uid}`;
  const gradEmerald = `med-em-${uid}`;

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
      <defs>
        <linearGradient id={gradGold} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={gradEmerald} x1="0" y1="120" x2="120" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="50%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#6CC51D" />
        </linearGradient>
      </defs>

      {/* Cincin luar Zamrud-Toska berputar searah jarum jam */}
      <g className="animate-medallion-cw" style={{ transformOrigin: '60px 60px' }}>
        <circle
          cx="60"
          cy="60"
          r="53"
          stroke={`url(#${gradEmerald})`}
          strokeWidth="1.5"
          strokeDasharray="6 5"
          strokeOpacity="0.65"
        />
        <rect
          x="23"
          y="23"
          width="74"
          height="74"
          rx="6"
          stroke={`url(#${gradEmerald})`}
          strokeWidth="2"
          fill={`url(#${gradEmerald})`}
          fillOpacity="0.12"
        />
        <rect
          x="23"
          y="23"
          width="74"
          height="74"
          rx="6"
          transform="rotate(45 60 60)"
          stroke={`url(#${gradGold})`}
          strokeWidth="1.8"
          fill={`url(#${gradGold})`}
          fillOpacity="0.12"
        />
        {/* 8 titik emas di ujung bintang */}
        <circle cx="60" cy="7" r="2.8" fill="#F59E0B" />
        <circle cx="60" cy="113" r="2.8" fill="#F59E0B" />
        <circle cx="7" cy="60" r="2.8" fill="#10B981" />
        <circle cx="113" cy="60" r="2.8" fill="#10B981" />
      </g>

      {/* Bintang dalam Emas berputar berlawanan arah */}
      <g className="animate-medallion-ccw" style={{ transformOrigin: '60px 60px' }}>
        <circle cx="60" cy="60" r="27" stroke={`url(#${gradGold})`} strokeWidth="1.6" strokeDasharray="3 3" />
        <path
          d="M60 36L66 54L84 60L66 66L60 84L54 66L36 60L54 54Z"
          fill={`url(#${gradGold})`}
          fillOpacity="0.72"
          stroke="#FFFFFF"
          strokeWidth="0.8"
        />
        <circle cx="60" cy="60" r="7" fill="#0F766E" stroke={`url(#${gradGold})`} strokeWidth="2" />
        <circle cx="60" cy="60" r="2.6" fill="#FEF08A" />
      </g>
    </svg>
  );
}

/**
 * 2. Hanging Fanous Lanterns + Golden Crescent + Twinkling Stars
 * Terinspirasi dari desain UI aplikasi Islami modern (Nusuk / Ramadan Lantern UI).
 * Mengayun halus layaknya pendulum asli + cahaya lentera berdenyut lembut (GPU transform/opacity).
 */
export function HangingLanternScene({
  className,
}: {
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gGold = `lan-gold-${uid}`;
  const gTeal = `lan-teal-${uid}`;
  const gGlow = `lan-glow-${uid}`;
  const gMoon = `lan-moon-${uid}`;

  return (
    <svg
      width="170"
      height="136"
      viewBox="0 0 170 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={gTeal} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <radialGradient id={gGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FACC15" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gMoon} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="55%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Bintang-bintang berkelip ceria */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '34px 26px' }}>
        <path d="M34 19L36 24L41 26L36 28L34 33L32 28L27 26L32 24Z" fill="#FEF08A" />
      </g>
      <g className="animate-star-twinkle-bright delay-120" style={{ transformOrigin: '148px 22px' }}>
        <path d="M148 16L149.6 20.4L154 22L149.6 23.6L148 28L146.4 23.6L142 22L146.4 20.4Z" fill="#FFFFFF" />
      </g>
      <g className="animate-star-twinkle-bright delay-240" style={{ transformOrigin: '92px 18px' }}>
        <path d="M92 13L93.2 16.8L97 18L93.2 19.2L92 23L90.8 19.2L87 18L90.8 16.8Z" fill="#FDE68A" />
      </g>
      <circle cx="58" cy="14" r="1.8" fill="#FFFFFF" className="animate-star-twinkle" />
      <circle cx="114" cy="40" r="1.6" fill="#FEF08A" className="animate-star-twinkle delay-160" />

      {/* Bulan Sabit Emas Berayun Lembut */}
      <g className="animate-crescent-sway" style={{ transformOrigin: '60px 38px' }}>
        <circle cx="58" cy="36" r="19" fill={`url(#${gGlow})`} opacity="0.5" />
        <path
          d="M63 18A17 17 0 1 0 75 46A13.5 13.5 0 1 1 63 18Z"
          fill={`url(#${gMoon})`}
          stroke="#B45309"
          strokeWidth="0.6"
        />
      </g>

      {/* Lentera Fanous 1 (Kecil — Emas & Toska) */}
      <g className="animate-lantern-swing" style={{ transformOrigin: '98px 0px' }}>
        <line x1="98" y1="0" x2="98" y2="28" stroke="#0D3B13" strokeWidth="1.5" strokeOpacity="0.65" />
        <circle cx="98" cy="52" r="21" fill={`url(#${gGlow})`} className="animate-lantern-glow" style={{ transformOrigin: '98px 52px' }} />
        {/* Tutup atas */}
        <path d="M94 28H102L105 36H91L94 28Z" fill={`url(#${gTeal})`} stroke="#0D3B13" strokeWidth="0.5" />
        <circle cx="98" cy="27" r="2.2" fill={`url(#${gGold})`} />
        {/* Kaca berpendar hangat */}
        <path d="M90 36H106L103 60H93L90 36Z" fill="#FEF08A" stroke={`url(#${gGold})`} strokeWidth="1.6" />
        <line x1="95.5" y1="36" x2="96.5" y2="60" stroke="#B45309" strokeWidth="0.9" />
        <line x1="100.5" y1="36" x2="99.5" y2="60" stroke="#B45309" strokeWidth="0.9" />
        {/* Dasar & rumbai emas */}
        <path d="M92 60H104L101 66H95L92 60Z" fill={`url(#${gGold})`} />
        <line x1="98" y1="66" x2="98" y2="73" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="98" cy="74" r="2" fill="#FDE047" />
      </g>

      {/* Lentera Fanous 2 (Utama — Besar, Emas & Zamrud) */}
      <g className="animate-lantern-swing-alt" style={{ transformOrigin: '134px 0px' }}>
        <line x1="134" y1="0" x2="134" y2="38" stroke="#0D3B13" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="134" cy="68" r="28" fill={`url(#${gGlow})`} className="animate-lantern-glow delay-160" style={{ transformOrigin: '134px 68px' }} />
        {/* Kubah atas lentera */}
        <path d="M126 42Q134 31 142 42Z" fill="#0F766E" stroke={`url(#${gGold})`} strokeWidth="1.1" />
        <circle cx="134" cy="35" r="2.8" fill={`url(#${gGold})`} />
        <rect x="123" y="42" width="22" height="4" rx="2" fill={`url(#${gGold})`} />
        {/* Kaca bercahaya */}
        <path d="M124 46H144L140 78H128L124 46Z" fill="#FEF9C3" stroke={`url(#${gGold})`} strokeWidth="2" />
        {/* Kisi-kisi lengkung Islami */}
        <path d="M129 78V55Q134 49 139 55V78" fill="#FDE047" fillOpacity="0.65" stroke="#B45309" strokeWidth="1" />
        <circle cx="134" cy="63" r="4" fill="#FFFFFF" opacity="0.9" />
        {/* Dasar & rumbai */}
        <path d="M126 78H142L139 86H129L126 78Z" fill="#0F766E" stroke={`url(#${gGold})`} strokeWidth="1" />
        <line x1="134" y1="86" x2="134" y2="95" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="134" cy="96.5" r="2.6" fill={`url(#${gGold})`} />
      </g>
    </svg>
  );
}

/**
 * 3. Siluet Kubah & Menara Masjid Berlapis (Emerald, Teal & Gold)
 * Diletakkan lembut di tepi bawah kartu hero untuk nuansa Islami modern.
 */
export function MosqueSkylineAccent({
  className,
}: {
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gDome = `mq-dome-${uid}`;
  const gDomeLight = `mq-domel-${uid}`;

  return (
    <svg
      width="240"
      height="78"
      viewBox="0 0 240 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <linearGradient id={gDome} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F766E" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#064E3B" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={gDomeLight} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Lapisan belakang lembut */}
      <path
        d="M0 78V62H32V52Q46 34 60 52V62H96V48H102V26L106 16L110 26V48H126V44Q154 10 182 44V48H198V22L202 10L206 22V48H218V60H240V78H0Z"
        fill={`url(#${gDome})`}
      />
      {/* Bulan sabit kecil di puncak kubah utama */}
      <path
        d="M154.5 9.5A3.2 3.2 0 1 0 157.8 14A2.5 2.5 0 1 1 154.5 9.5Z"
        fill="#FDE047"
        fillOpacity="0.85"
      />
      {/* Lapisan depan putih transparan */}
      <path
        d="M40 78V66H68V56Q84 40 100 56V66H132V58Q154 34 176 58V66H212V58Q224 44 236 58V66H240V78H40Z"
        fill={`url(#${gDomeLight})`}
      />
    </svg>
  );
}

/**
 * 4. Partikel Cahaya Halus Melayang (Floating Bokeh Motes)
 * Menggunakan transform translateY + opacity saja — ringan & tampak hidup!
 */
export function FloatingLightMotes({ className }: { className?: string }) {
  const motes = [
    { left: '12%', bottom: '12%', size: 6, color: 'bg-yellow-200/80', delay: '0s', duration: '5.5s' },
    { left: '30%', bottom: '20%', size: 4.5, color: 'bg-white/75', delay: '1.2s', duration: '6.2s' },
    { left: '54%', bottom: '10%', size: 7, color: 'bg-amber-200/75', delay: '2.1s', duration: '5.8s' },
    { left: '72%', bottom: '18%', size: 5, color: 'bg-emerald-100/80', delay: '0.6s', duration: '6.6s' },
    { left: '86%', bottom: '14%', size: 4.5, color: 'bg-yellow-100/85', delay: '1.8s', duration: '5.2s' },
  ];

  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)} aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          className={cn('absolute rounded-full animate-mote-rise', m.color)}
          style={{
            left: m.left,
            bottom: m.bottom,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}
    </div>
  );
}

/**
 * 5. Aksen Bulan Sabit & Bintang Berwarna (Emas, Amber & Cyan)
 */
export function CrescentStarsMark({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gMoon = `cs-moon-${uid}`;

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
      <defs>
        <linearGradient id={gMoon} x1="6" y1="6" x2="29" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <g className="animate-crescent-sway" style={{ transformOrigin: '18px 18px' }}>
        <path
          d="M21.5 6.5A11.5 11.5 0 1 0 29.5 24.5A9.2 9.2 0 1 1 21.5 6.5Z"
          fill={`url(#${gMoon})`}
          stroke="#B45309"
          strokeWidth="0.5"
        />
      </g>
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '27.5px 11.2px' }}>
        <path
          d="M27.5 7L28.7 10L31.7 11.2L28.7 12.4L27.5 15.4L26.3 12.4L23.3 11.2L26.3 10Z"
          fill="#14B8A6"
        />
      </g>
      <circle
        cx="22"
        cy="17"
        r="1.6"
        fill="#FACC15"
        className="animate-star-twinkle delay-200"
      />
    </svg>
  );
}
