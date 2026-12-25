'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * 1. Kubah Masjid Bulan & Bintang (Colorful Mosque Dome with Crescent & Stars)
 * Kubah zamrud-toska dengan menara kembar gading, pintu & jendela berpendar hangat,
 * bulan sabit emas berayun di puncak kubah, dan bintang berkelip.
 * 100% inline SVG + CSS GPU transform/opacity.
 */
export function MosqueDomeMoonStarsIcon({
  className,
  width = 116,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gDome = `md-dome-${uid}`;
  const gGold = `md-gold-${uid}`;
  const gWall = `md-wall-${uid}`;
  const gGlow = `md-glow-${uid}`;
  const gHalo = `md-halo-${uid}`;
  const height = Math.round((width * 84) / 116);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 116 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <linearGradient id={gDome} x1="34" y1="20" x2="82" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="48%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={gWall} x1="0" y1="54" x2="0" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEFCE8" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
        <linearGradient id={gGlow} x1="0" y1="60" x2="0" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <radialGradient id={gHalo} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#10B981" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo cahaya lembut di belakang kubah */}
      <circle cx="58" cy="40" r="36" fill={`url(#${gHalo})`} className="animate-lantern-glow" style={{ transformOrigin: '58px 40px' }} />

      {/* Bintang-bintang berkelip */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '26px 18px' }}>
        <path d="M26 12L27.5 16.5L32 18L27.5 19.5L26 24L24.5 19.5L20 18L24.5 16.5Z" fill="#FDE047" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '92px 17px' }}>
        <path d="M92 12L93.3 15.7L97 17L93.3 18.3L92 22L90.7 18.3L87 17L90.7 15.7Z" fill="#FEF08A" />
      </g>
      <g className="animate-star-twinkle-bright delay-240" style={{ transformOrigin: '69px 9px' }}>
        <path d="M69 5.5L70 8L72.5 9L70 10L69 12.5L68 10L65.5 9L68 8Z" fill="#FFFFFF" />
      </g>
      <circle cx="38" cy="9" r="1.4" fill="#6EE7B7" className="animate-star-twinkle" />
      <circle cx="80" cy="27" r="1.5" fill="#FDE68A" className="animate-star-twinkle delay-120" />

      {/* Menara Kiri */}
      <g>
        <rect x="13" y="42" width="10" height="35" rx="1" fill={`url(#${gWall})`} stroke="#0F766E" strokeWidth="0.7" />
        <rect x="11.5" y="40" width="13" height="3.2" rx="1.2" fill={`url(#${gGold})`} />
        <path d="M13 40Q18 29 23 40Z" fill={`url(#${gDome})`} />
        <line x1="18" y1="29" x2="18" y2="24" stroke={`url(#${gGold})`} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="18" cy="23.5" r="1.5" fill="#FDE047" />
        <path d="M16 55V49Q18 46 20 49V55Z" fill={`url(#${gGlow})`} className="animate-window-warm-glow" />
        <rect x="16" y="61" width="4" height="6" rx="2" fill="#0F766E" fillOpacity="0.45" />
      </g>

      {/* Menara Kanan */}
      <g>
        <rect x="93" y="42" width="10" height="35" rx="1" fill={`url(#${gWall})`} stroke="#0F766E" strokeWidth="0.7" />
        <rect x="91.5" y="40" width="13" height="3.2" rx="1.2" fill={`url(#${gGold})`} />
        <path d="M93 40Q98 29 103 40Z" fill={`url(#${gDome})`} />
        <line x1="98" y1="29" x2="98" y2="24" stroke={`url(#${gGold})`} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="98" cy="23.5" r="1.5" fill="#FDE047" />
        <path d="M96 55V49Q98 46 100 49V55Z" fill={`url(#${gGlow})`} className="animate-window-warm-glow delay-120" />
        <rect x="96" y="61" width="4" height="6" rx="2" fill="#0F766E" fillOpacity="0.45" />
      </g>

      {/* Kubah Samping Kiri & Kanan */}
      <path d="M25 60C25 49 31 44 37 41C43 44 48 49 48 60Z" fill="#0D9488" stroke="#065F46" strokeWidth="0.6" />
      <path d="M68 60C68 49 73 44 79 41C85 44 91 49 91 60Z" fill="#0D9488" stroke="#065F46" strokeWidth="0.6" />

      {/* Kubah Utama */}
      <path
        d="M35 58C35 38 46 28 58 21.5C70 28 81 38 81 58Z"
        fill={`url(#${gDome})`}
        stroke="#065F46"
        strokeWidth="0.8"
      />
      {/* Highlight lengkung kubah */}
      <path d="M44 57C44 43 49 33 56 26C52 34 49 44 49 57Z" fill="#A7F3D0" fillOpacity="0.4" />
      <path d="M58 22V58" stroke="#065F46" strokeOpacity="0.25" strokeWidth="0.9" />
      <path d="M35 55.5H81" stroke={`url(#${gGold})`} strokeWidth="2.2" />

      {/* Puncak Menara Kubah + Bulan Sabit Emas Berayun */}
      <line x1="58" y1="22" x2="58" y2="14.5" stroke={`url(#${gGold})`} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="58" cy="18.2" r="2.2" fill={`url(#${gGold})`} />
      <g className="animate-crescent-sway" style={{ transformOrigin: '58px 10.5px' }}>
        <path
          d="M60.2 4.4A6.2 6.2 0 1 0 62.6 15.2A4.9 4.9 0 1 1 60.2 4.4Z"
          fill={`url(#${gGold})`}
          stroke="#92400E"
          strokeWidth="0.4"
        />
      </g>

      {/* Bangunan Utama Masjid */}
      <rect x="24" y="58" width="68" height="19" rx="1.5" fill={`url(#${gWall})`} stroke="#0F766E" strokeWidth="0.8" />
      <rect x="23" y="57.5" width="70" height="3" rx="1" fill="#0F766E" />
      <rect x="23" y="60.5" width="70" height="1.4" fill={`url(#${gGold})`} />

      {/* Pintu Lengkung Utama Bercahaya Hangat */}
      <path d="M50 77V67.5Q58 60.5 66 67.5V77Z" fill="#0F766E" />
      <path d="M52 77V68.5Q58 63 64 68.5V77Z" fill={`url(#${gGlow})`} className="animate-window-warm-glow" />

      {/* Jendela Lengkung Samping */}
      <path d="M32 73V67.5Q36 63.5 40 67.5V73Z" fill={`url(#${gGlow})`} stroke="#0F766E" strokeWidth="0.8" className="animate-window-warm-glow delay-120" />
      <path d="M76 73V67.5Q80 63.5 84 67.5V73Z" fill={`url(#${gGlow})`} stroke="#0F766E" strokeWidth="0.8" className="animate-window-warm-glow delay-200" />

      {/* Alas Hijau Zamrud */}
      <rect x="8" y="76" width="100" height="4.5" rx="2.25" fill="#0F766E" />
      <rect x="14" y="76" width="88" height="1.5" rx="0.75" fill={`url(#${gGold})`} fillOpacity="0.8" />
    </svg>
  );
}

/**
 * 2. Beduk Masjid Indonesia (Animated Indonesian Mosque Drum)
 * Silinder bedug kayu jati dengan kulit bedug gading, rangka kaki silang,
 * pemukul kayu yang mengayun memukul bedug, dan gelombang suara berdenyut.
 * 100% inline SVG + CSS GPU transform/opacity.
 */
export function BedugMasjidAnimated({
  className,
  width = 64,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gWood = `bd-wood-${uid}`;
  const gStand = `bd-stand-${uid}`;
  const gSkin = `bd-skin-${uid}`;
  const gGold = `bd-gold-${uid}`;
  const height = Math.round((width * 68) / 88);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 88 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gWood} x1="28" y1="16" x2="72" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="42%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#7C2D12" />
        </linearGradient>
        <linearGradient id={gStand} x1="0" y1="36" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <radialGradient id={gSkin} cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="68%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Bayangan lantai */}
      <ellipse cx="48" cy="63.5" rx="30" ry="3" fill="#000000" fillOpacity="0.22" />

      {/* Gelombang suara keluar saat beduk dipukul */}
      <g className="animate-sound-ripple" style={{ transformOrigin: '24px 31px' }}>
        <path d="M16 19C9.5 24.5 9.5 37.5 16 43" stroke="#6CC51D" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M11 13C2 22 2 40 11 49" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Kaki rangka kayu silang belakang */}
      <path d="M35 42L27 62M31 44L41 62M61 42L53 62M57 44L68 62" stroke={`url(#${gStand})`} strokeWidth="4.2" strokeLinecap="round" />
      {/* Balok penghubung bawah */}
      <line x1="29" y1="56" x2="66" y2="56" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" />

      {/* Badan Bedug (berdenyut lembut saat dipukul) */}
      <g className="animate-bedug-drum-pulse" style={{ transformOrigin: '48px 31px' }}>
        {/* Tabung bedug */}
        <path
          d="M27 15.5C36 12.5 58 13.5 68 17C76 20 76 41 68 44C58 47.5 36 48.5 27 45.5Z"
          fill={`url(#${gWood})`}
          stroke="#451A03"
          strokeWidth="1.2"
        />
        {/* Kilau kayu atas */}
        <path
          d="M31 20C42 18 57 18.5 67 21.5"
          stroke="#FEF08A"
          strokeOpacity="0.45"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Sabuk pengikat emas / kuningan */}
        <path d="M39 14.3C42.5 25 42.5 36 39 46.8" stroke={`url(#${gGold})`} strokeWidth="2.4" fill="none" />
        <path d="M58 14.8C61.5 25.5 61.5 36 58 46.2" stroke={`url(#${gGold})`} strokeWidth="2.4" fill="none" />
        {/* Garis aksen zamrud tengah */}
        <path d="M48.5 14C51.5 25 51.5 36 48.5 47" stroke="#10B981" strokeWidth="1.4" strokeOpacity="0.7" fill="none" />

        {/* Kulit bedug (sisi depan) */}
        <ellipse cx="29" cy="30.5" rx="10" ry="15.5" fill={`url(#${gSkin})`} stroke="#92400E" strokeWidth="1.6" />
        <ellipse cx="29" cy="30.5" rx="7.2" ry="11.5" stroke="#B45309" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
        {/* Paku kuningan melingkar */}
        <circle cx="29" cy="17.2" r="1.2" fill="#78350F" />
        <circle cx="29" cy="43.8" r="1.2" fill="#78350F" />
        <circle cx="21.4" cy="24" r="1.2" fill="#78350F" />
        <circle cx="21.4" cy="37" r="1.2" fill="#78350F" />
        <circle cx="36.6" cy="24" r="1.2" fill="#78350F" />
        <circle cx="36.6" cy="37" r="1.2" fill="#78350F" />
      </g>

      {/* Pemukul Bedug (berayun memukul kulit bedug!) */}
      <g className="animate-bedug-mallet-hit" style={{ transformOrigin: '9px 48px' }}>
        <line x1="9" y1="48" x2="25" y2="30" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="9" y1="48" x2="25" y2="30" stroke="#F59E0B" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.5" />
        <circle cx="26.2" cy="28.8" r="4.8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.3" />
        <circle cx="25" cy="27.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
      </g>

      {/* Percikan bintang kecil */}
      <g className="animate-star-twinkle-bright delay-120" style={{ transformOrigin: '78px 15px' }}>
        <path d="M78 10L79.2 13.8L83 15L79.2 16.2L78 20L76.8 16.2L73 15L76.8 13.8Z" fill="#FDE047" />
      </g>
    </svg>
  );
}

/**
 * 3. Al-Qur'an Terbuka di Atas Rehal Kayu (Open Quran on Wooden Rehal Stand)
 * Mushaf terbuka berpinggir emas di atas rehal silang dengan sinar cahaya berdenyut
 * dan bintang kecil berkelip — khusus untuk kartu Ayat Al-Qur'an Hari Ini.
 */
export function QuranRehalAnimated({
  className,
  width = 104,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gWood = `rq-wood-${uid}`;
  const gGold = `rq-gold-${uid}`;
  const gCover = `rq-cover-${uid}`;
  const gPage = `rq-page-${uid}`;
  const gRay = `rq-ray-${uid}`;
  const height = Math.round((width * 80) / 110);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 110 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <linearGradient id={gWood} x1="0" y1="42" x2="110" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="50%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={gCover} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={gPage} x1="0" y1="20" x2="0" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <radialGradient id={gRay} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#34D399" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pancaran cahaya keemasan di atas mushaf */}
      <ellipse cx="55" cy="36" rx="44" ry="30" fill={`url(#${gRay})`} className="animate-lantern-glow" style={{ transformOrigin: '55px 36px' }} />

      {/* Bintang cahaya di atas ayat */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '55px 11px' }}>
        <path d="M55 4L57 9L62 11L57 13L55 18L53 13L48 11L53 9Z" fill="#FEF08A" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '30px 18px' }}>
        <path d="M30 14L31.2 16.8L34 18L31.2 19.2L30 22L28.8 19.2L26 18L28.8 16.8Z" fill="#6EE7B7" />
      </g>
      <g className="animate-star-twinkle-bright delay-240" style={{ transformOrigin: '80px 17px' }}>
        <path d="M80 13L81.2 15.8L84 17L81.2 18.2L80 21L78.8 18.2L76 17L78.8 15.8Z" fill="#FDE047" />
      </g>

      {/* Mushaf & Rehal mengapung lembut */}
      <g className="animate-rehal-float" style={{ transformOrigin: '55px 48px' }}>
        {/* Kaki Rehal Kayu Silang */}
        <path d="M22 44L84 74L75 76L16 47Z" fill={`url(#${gWood})`} stroke="#451A03" strokeWidth="0.6" />
        <path d="M88 44L26 74L35 76L94 47Z" fill={`url(#${gWood})`} stroke="#451A03" strokeWidth="0.6" />
        <circle cx="55" cy="59" r="3" fill={`url(#${gGold})`} stroke="#451A03" strokeWidth="0.5" />

        {/* Sampul Hijau Zamrud di bawah halaman */}
        <path d="M12 40L55 53L98 40L95 45L55 58L15 45Z" fill={`url(#${gCover})`} stroke={`url(#${gGold})`} strokeWidth="0.9" />

        {/* Halaman Kiri */}
        <path
          d="M55 49C43 44 29 41 16 41V24C29 24 43 27 55 32Z"
          fill={`url(#${gPage})`}
          stroke={`url(#${gGold})`}
          strokeWidth="1.2"
        />
        {/* Halaman Kanan */}
        <path
          d="M55 49C67 44 81 41 94 41V24C81 24 67 27 55 32Z"
          fill={`url(#${gPage})`}
          stroke={`url(#${gGold})`}
          strokeWidth="1.2"
        />

        {/* Garis teks kaligrafi lembut pada kedua halaman */}
        <path d="M22 29C31 29.5 40 31.5 48 35" stroke="#065F46" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M22 33.5C31 34 40 36 48 39.5" stroke="#065F46" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M22 38C30 38.4 39 40 46 43" stroke="#B45309" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />

        <path d="M88 29C79 29.5 70 31.5 62 35" stroke="#065F46" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M88 33.5C79 34 70 36 62 39.5" stroke="#065F46" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M88 38C80 38.4 71 40 64 43" stroke="#B45309" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />

        {/* Punggung tengah emas & pita pembatas */}
        <line x1="55" y1="32" x2="55" y2="50" stroke={`url(#${gGold})`} strokeWidth="2.2" />
        <path d="M55 49L51 64L55 61.5L59 64Z" fill="#DC2626" stroke={`url(#${gGold})`} strokeWidth="0.6" />
      </g>
    </svg>
  );
}

/**
 * 4. Untaian Tasbih Mutiara Zamrud & Emas (Animated Prayer Beads)
 * Berayun lembut layaknya tasbih asli dengan rumbai emas & kilau dzikir —
 * khusus untuk kartu Hadits Hari Ini.
 */
export function TasbihAnimated({
  className,
  width = 86,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gBead = `ts-bead-${uid}`;
  const gGold = `ts-gold-${uid}`;
  const height = Math.round((width * 82) / 92);

  // 16 butir tasbih mengelilingi loop oval secara matematis rapi
  const beads = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const cx = 46 + Math.cos(angle) * 23;
    const cy = 31 + Math.sin(angle) * 19;
    const isDivider = i === 0 || i === 5 || i === 11;
    return { cx, cy, isDivider, i };
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 92 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <radialGradient id={gBead} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#065F46" />
        </radialGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Bintang kecil di sisi tasbih */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '16px 22px' }}>
        <path d="M16 17L17.2 20.8L21 22L17.2 23.2L16 27L14.8 23.2L11 22L14.8 20.8Z" fill="#FDE047" />
      </g>
      <g className="animate-star-twinkle-bright delay-200" style={{ transformOrigin: '76px 18px' }}>
        <path d="M76 14L77 17L80 18L77 19L76 22L75 19L72 18L75 17Z" fill="#6EE7B7" />
      </g>

      {/* Tasbih berayun lembut */}
      <g className="animate-tasbih-sway" style={{ transformOrigin: '46px 8px' }}>
        {/* Tali benang emas tipis */}
        <ellipse cx="46" cy="31" rx="23" ry="19" stroke="#F59E0B" strokeWidth="1.2" strokeOpacity="0.65" />

        {/* Butir-butir tasbih */}
        {beads.map((b) => (
          <g key={b.i}>
            <circle
              cx={b.cx}
              cy={b.cy}
              r={b.isDivider ? 4.4 : 3.8}
              fill={b.isDivider ? `url(#${gGold})` : `url(#${gBead})`}
              stroke="#064E3B"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
            <circle cx={b.cx - 1.1} cy={b.cy - 1.1} r="1.1" fill="#FFFFFF" opacity="0.65" />
          </g>
        ))}

        {/* Kilau dzikir berdenyut di butir utama */}
        <circle
          cx={beads[3].cx}
          cy={beads[3].cy}
          r="7.5"
          fill="#FEF08A"
          fillOpacity="0.4"
          className="animate-tasbih-bead-glow"
          style={{ transformOrigin: `${beads[3].cx}px ${beads[3].cy}px` }}
        />

        {/* Kepala Imam Tasbih Emas */}
        <path d="M42.5 50H49.5L48 61H44Z" fill={`url(#${gGold})`} stroke="#92400E" strokeWidth="0.6" />
        <circle cx="46" cy="50" r="3" fill="#10B981" stroke={`url(#${gGold})`} strokeWidth="1" />
        <rect x="42.5" y="61" width="7" height="2.6" rx="1.2" fill={`url(#${gGold})`} />

        {/* Rumbai sutra emas-zamrud */}
        <path d="M44 63.6L38 77" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M45.2 63.6L42.5 78.5" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M46.8 63.6L47.5 79" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M48 63.6L52 77.5" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M48.5 63.6L54.5 76" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 5. Mushaf Tertutup & Pita Pembatas Melambai (Last Read Card Avatar)
 */
export function BookBookmarkAnimated({
  className,
  size = 34,
}: {
  className?: string;
  size?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gCover = `bb-cov-${uid}`;
  const gGold = `bb-gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gCover} x1="8" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Pita pembatas sutra melambai */}
      <g className="animate-ribbon-wave" style={{ transformOrigin: '25px 31px' }}>
        <path d="M23 30V41L25.5 38.5L28 41V30Z" fill="#EF4444" stroke={`url(#${gGold})`} strokeWidth="0.6" />
      </g>

      {/* Halaman gading & sampul */}
      <rect x="10" y="7" width="25" height="28" rx="3" fill="#FEF3C7" stroke={`url(#${gGold})`} strokeWidth="1" />
      <rect x="8.5" y="6" width="23" height="28" rx="2.8" fill={`url(#${gCover})`} stroke={`url(#${gGold})`} strokeWidth="1" />
      <line x1="12" y1="6" x2="12" y2="34" stroke={`url(#${gGold})`} strokeWidth="0.9" />
      <rect x="14.5" y="10" width="14" height="20" rx="1.5" stroke={`url(#${gGold})`} strokeWidth="0.7" strokeDasharray="2 1" fill="none" />
      <circle cx="21.5" cy="20" r="4.2" fill="#064E3B" stroke={`url(#${gGold})`} strokeWidth="0.9" />
      <path d="M21.5 16.5L22.5 19L25 20L22.5 21L21.5 23.5L20.5 21L18 20L20.5 19Z" fill={`url(#${gGold})`} />

      {/* Bintang kecil berkelip */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '34px 8px' }}>
        <path d="M34 4L35 7L38 8L35 9L34 12L33 9L30 8L33 7Z" fill="#FDE047" />
      </g>
    </svg>
  );
}

/**
 * 6. Hanging Fanous Lanterns + Golden Crescent + Twinkling Stars
 * Dipakai di kartu hero Jadwal Sholat (atas kanan).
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

      {/* Lentera Fanous 1 */}
      <g className="animate-lantern-swing" style={{ transformOrigin: '98px 0px' }}>
        <line x1="98" y1="0" x2="98" y2="28" stroke="#0D3B13" strokeWidth="1.5" strokeOpacity="0.65" />
        <circle cx="98" cy="52" r="21" fill={`url(#${gGlow})`} className="animate-lantern-glow" style={{ transformOrigin: '98px 52px' }} />
        <path d="M94 28H102L105 36H91L94 28Z" fill={`url(#${gTeal})`} stroke="#0D3B13" strokeWidth="0.5" />
        <circle cx="98" cy="27" r="2.2" fill={`url(#${gGold})`} />
        <path d="M90 36H106L103 60H93L90 36Z" fill="#FEF08A" stroke={`url(#${gGold})`} strokeWidth="1.6" />
        <line x1="95.5" y1="36" x2="96.5" y2="60" stroke="#B45309" strokeWidth="0.9" />
        <line x1="100.5" y1="36" x2="99.5" y2="60" stroke="#B45309" strokeWidth="0.9" />
        <path d="M92 60H104L101 66H95L92 60Z" fill={`url(#${gGold})`} />
        <line x1="98" y1="66" x2="98" y2="73" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="98" cy="74" r="2" fill="#FDE047" />
      </g>

      {/* Lentera Fanous 2 */}
      <g className="animate-lantern-swing-alt" style={{ transformOrigin: '134px 0px' }}>
        <line x1="134" y1="0" x2="134" y2="38" stroke="#0D3B13" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="134" cy="68" r="28" fill={`url(#${gGlow})`} className="animate-lantern-glow delay-160" style={{ transformOrigin: '134px 68px' }} />
        <path d="M126 42Q134 31 142 42Z" fill="#0F766E" stroke={`url(#${gGold})`} strokeWidth="1.1" />
        <circle cx="134" cy="35" r="2.8" fill={`url(#${gGold})`} />
        <rect x="123" y="42" width="22" height="4" rx="2" fill={`url(#${gGold})`} />
        <path d="M124 46H144L140 78H128L124 46Z" fill="#FEF9C3" stroke={`url(#${gGold})`} strokeWidth="2" />
        <path d="M129 78V55Q134 49 139 55V78" fill="#FDE047" fillOpacity="0.65" stroke="#B45309" strokeWidth="1" />
        <circle cx="134" cy="63" r="4" fill="#FFFFFF" opacity="0.9" />
        <path d="M126 78H142L139 86H129L126 78Z" fill="#0F766E" stroke={`url(#${gGold})`} strokeWidth="1" />
        <line x1="134" y1="86" x2="134" y2="95" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="134" cy="96.5" r="2.6" fill={`url(#${gGold})`} />
      </g>
    </svg>
  );
}

/**
 * 7. Siluet Kubah & Menara Masjid Berwarna (Tepi bawah kartu hero)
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
          <stop offset="0%" stopColor="#0F766E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#064E3B" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={gDomeLight} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <path
        d="M0 78V62H32V52Q46 34 60 52V62H96V48H102V26L106 16L110 26V48H126V44Q154 10 182 44V48H198V22L202 10L206 22V48H218V60H240V78H0Z"
        fill={`url(#${gDome})`}
      />
      <path
        d="M154.5 9.5A3.2 3.2 0 1 0 157.8 14A2.5 2.5 0 1 1 154.5 9.5Z"
        fill="#FDE047"
        fillOpacity="0.95"
      />
      <path
        d="M40 78V66H68V56Q84 40 100 56V66H132V58Q154 34 176 58V66H212V58Q224 44 236 58V66H240V78H40Z"
        fill={`url(#${gDomeLight})`}
      />
    </svg>
  );
}

/**
 * 8. Lengkungan Mihrab & Pelita Gantung (Ornamen Latar Belakang Beranda — Atas Kanan)
 */
export function MihrabArchSilhouette({
  className,
  size = 180,
}: {
  className?: string;
  size?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gArch = `mh-arch-${uid}`;
  const gGold = `mh-gold-${uid}`;
  const h = Math.round((size * 200) / 160);

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 160 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <linearGradient id={gArch} x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0F766E" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <path
        d="M16 196V86C16 48 48 24 80 10C112 24 144 48 144 86V196"
        fill={`url(#${gArch})`}
        stroke={`url(#${gGold})`}
        strokeWidth="1.6"
      />
      <path
        d="M28 196V90C28 58 54 38 80 26C106 38 132 58 132 90V196"
        stroke="#10B981"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />
      {/* Pelita gantung lembut di tengah mihrab */}
      <g className="animate-lantern-swing" style={{ transformOrigin: '80px 26px' }}>
        <line x1="80" y1="26" x2="80" y2="60" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1.3" />
        <path d="M74 60H86L83 78H77L74 60Z" fill="#FDE047" fillOpacity="0.45" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1" />
        <circle cx="80" cy="69" r="14" fill="#FEF08A" fillOpacity="0.18" className="animate-lantern-glow" style={{ transformOrigin: '80px 69px' }} />
      </g>
    </svg>
  );
}

/**
 * 9. Bulan Sabit & Hamparan Bintang Melayang (Ornamen Latar Belakang Beranda — Tengah Kiri)
 */
export function FloatingCrescentStars({
  className,
  size = 156,
}: {
  className?: string;
  size?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gMoon = `fc-moon-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 156 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <defs>
        <linearGradient id={gMoon} x1="20" y1="20" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <g className="animate-crescent-sway" style={{ transformOrigin: '68px 76px' }}>
        <path
          d="M78 30A44 44 0 1 0 108 106A35 35 0 1 1 78 30Z"
          fill={`url(#${gMoon})`}
          stroke="#F59E0B"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
      </g>

      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '108px 46px' }}>
        <path d="M108 36L111 43L118 46L111 49L108 56L105 49L98 46L105 43Z" fill="#34D399" fillOpacity="0.65" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '126px 82px' }}>
        <path d="M126 75L128 80L133 82L128 84L126 89L124 84L119 82L124 80Z" fill="#FDE047" fillOpacity="0.7" />
      </g>
      <circle cx="94" cy="70" r="2.6" fill="#6EE7B7" fillOpacity="0.6" className="animate-star-twinkle" />
      <circle cx="116" cy="112" r="2.2" fill="#FDE68A" fillOpacity="0.65" className="animate-star-twinkle delay-200" />
    </svg>
  );
}

/**
 * 10. Partikel Cahaya Halus Melayang (Floating Bokeh Motes)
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
 * 11. Aksen Bulan Sabit & Bintang Mini (Badge Tema)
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

/**
 * 12. Mimbar Masjid & Gelombang Dakwah (Animated Pulpit & Sound Waves)
 * Dipakai pada header Kajian Video di halaman Belajar / Kajian.
 * 100% inline SVG + CSS GPU transform/opacity (tanpa library tambahan).
 */
export function MimbarDakwahAnimated({
  className,
  width = 104,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gWood = `mm-wood-${uid}`;
  const gDome = `mm-dome-${uid}`;
  const gGold = `mm-gold-${uid}`;
  const gGlow = `mm-glow-${uid}`;
  const height = Math.round((width * 82) / 110);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 110 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gWood} x1="0" y1="30" x2="110" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="50%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={gDome} x1="36" y1="12" x2="74" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={gGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#10B981" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo cahaya lembut */}
      <circle cx="55" cy="40" r="34" fill={`url(#${gGlow})`} className="animate-lantern-glow" style={{ transformOrigin: '55px 40px' }} />

      {/* Gelombang suara dakwah kanan & kiri */}
      <g className="animate-sound-ripple" style={{ transformOrigin: '55px 43px' }}>
        <path d="M24 31C16.5 38 16.5 49 24 56" stroke="#34D399" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M86 31C93.5 38 93.5 49 86 56" stroke="#34D399" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M16 24C6.5 35 6.5 52 16 63" stroke="#FDE047" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
        <path d="M94 24C103.5 35 103.5 52 94 63" stroke="#FDE047" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Bintang-bintang berkelip */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '24px 16px' }}>
        <path d="M24 11L25.4 14.6L29 16L25.4 17.4L24 21L22.6 17.4L19 16L22.6 14.6Z" fill="#FDE047" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '86px 15px' }}>
        <path d="M86 10L87.3 13.7L91 15L87.3 16.3L86 20L84.7 16.3L81 15L84.7 13.7Z" fill="#6EE7B7" />
      </g>

      {/* Kubah atas mimbar & bulan sabit */}
      <g className="animate-rehal-float" style={{ transformOrigin: '55px 46px' }}>
        <path d="M39 34C39 22 47 16 55 12.5C63 16 71 22 71 34Z" fill={`url(#${gDome})`} stroke="#065F46" strokeWidth="0.9" />
        <path d="M46 33C46 24 49.5 18.5 54 15.5C51 21 49.5 26 49.5 33Z" fill="#A7F3D0" fillOpacity="0.4" />
        <line x1="55" y1="12.5" x2="55" y2="7" stroke={`url(#${gGold})`} strokeWidth="1.6" strokeLinecap="round" />
        <g className="animate-crescent-sway" style={{ transformOrigin: '55px 5px' }}>
          <path d="M56.8 1.4A4.2 4.2 0 1 0 58.6 8.8A3.3 3.3 0 1 1 56.8 1.4Z" fill={`url(#${gGold})`} />
        </g>

        {/* Pintu lengkung dalam & tiang mimbar */}
        <rect x="37" y="34" width="36" height="4" rx="1.5" fill={`url(#${gGold})`} />
        <rect x="39" y="38" width="32" height="32" fill="#064E3B" stroke={`url(#${gGold})`} strokeWidth="1" />
        <path d="M43 70V46Q55 37 67 46V70Z" fill="#FEF9C3" fillOpacity="0.2" className="animate-window-warm-glow" />

        {/* Mikrofon emas di tengah mimbar */}
        <line x1="55" y1="53" x2="55" y2="45.5" stroke="#E5E7EB" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="52.2" y="39.5" width="5.6" height="7.5" rx="2.8" fill={`url(#${gGold})`} stroke="#78350F" strokeWidth="0.6" />
        <circle cx="55" cy="42.2" r="1.1" fill="#FEF9C3" opacity="0.9" />

        {/* Podium & anak tangga kayu mimbar */}
        <path d="M33 53H77L74 71H36L33 53Z" fill={`url(#${gWood})`} stroke="#451A03" strokeWidth="1" />
        <rect x="31" y="51.5" width="48" height="3.2" rx="1.4" fill={`url(#${gGold})`} />
        <path d="M48 61H62V71H48Z" fill="#0F766E" stroke={`url(#${gGold})`} strokeWidth="0.9" />
        <path d="M51 64.5H59M51 67.5H59" stroke="#FEF08A" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <rect x="27" y="71" width="56" height="4.5" rx="2" fill="#0F766E" />
      </g>
    </svg>
  );
}

/**
 * 13. Ikon Akses Cepat: Road To Ramadhan
 * Jalan emas berkelok menuju kubah masjid & bulan sabit emas bercahaya dengan bintang berkelip.
 * Sangat ringkas & tajam pada ukuran 30-44px.
 */
export function RoadToRamadhanIcon({
  size = 30,
  className,
}: {
  size?: number | string;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gDome = `rtr-d-${uid}`;
  const gGold = `rtr-g-${uid}`;
  const gRoad = `rtr-r-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gDome} x1="14" y1="12" x2="34" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={gRoad} x1="24" y1="28" x2="24" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Bulan sabit emas berayun */}
      <g className="animate-crescent-sway" style={{ transformOrigin: '33px 11px' }}>
        <path
          d="M34.5 5.2A6.2 6.2 0 1 0 38 15.6A4.9 4.9 0 1 1 34.5 5.2Z"
          fill={`url(#${gGold})`}
          stroke="#92400E"
          strokeWidth="0.4"
        />
      </g>

      {/* Bintang berkelip */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '13px 12px' }}>
        <path d="M13 8L14.2 10.8L17 12L14.2 13.2L13 16L11.8 13.2L9 12L11.8 10.8Z" fill="#F59E0B" />
      </g>

      {/* Kubah masjid di ujung jalan */}
      <path d="M14 29C14 19.5 19.2 14.5 24 11.5C28.8 14.5 34 19.5 34 29Z" fill={`url(#${gDome})`} stroke="#065F46" strokeWidth="0.7" />
      <rect x="11" y="29" width="26" height="5" rx="1.5" fill="#FEFCE8" stroke="#0F766E" strokeWidth="0.7" />
      <rect x="21" y="29.5" width="6" height="4.5" rx="2.5" fill="#FDE047" className="animate-window-warm-glow" />
      <line x1="24" y1="11.5" x2="24" y2="7.5" stroke={`url(#${gGold})`} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="24" cy="7" r="1.4" fill="#FDE047" />

      {/* Jalan emas menuju gerbang masjid */}
      <path d="M21 34H27L38 44H10L21 34Z" fill={`url(#${gRoad})`} stroke="#92400E" strokeWidth="0.6" />
      <line x1="24" y1="35.5" x2="24" y2="38" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.9" />
      <line x1="24" y1="40" x2="24" y2="42.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9" />
    </svg>
  );
}

/**
 * 14. Lencana Peringkat / Level Crest (Road To Ramadhan)
 * Perisai zamrud-emas dengan bulan sabit & bintang berkelip lembut.
 */
export function RamadhanTrophyCrest({
  level,
  size = 64,
  className,
}: {
  level: number;
  size?: number;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gGold = `rtc-g-${uid}`;
  const gCore = `rtc-c-${uid}`;
  const gGlow = `rtc-gl-${uid}`;

  return (
    <div className={cn('relative inline-flex items-center justify-center shrink-0', className)} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={gGold} x1="8" y1="6" x2="64" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id={gCore} x1="16" y1="14" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
          <radialGradient id={gGlow} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="36" cy="36" r="34" fill={`url(#${gGlow})`} className="animate-lantern-glow" style={{ transformOrigin: '36px 36px' }} />

        {/* Bintang 8 sudut berputar pelan */}
        <g className="animate-medallion-cw" style={{ transformOrigin: '36px 36px' }}>
          <rect x="14" y="14" width="44" height="44" rx="8" fill={`url(#${gGold})`} />
          <rect x="14" y="14" width="44" height="44" rx="8" transform="rotate(45 36 36)" fill={`url(#${gGold})`} />
        </g>

        {/* Lingkaran inti zamrud */}
        <circle cx="36" cy="36" r="24" fill={`url(#${gCore})`} stroke="#FEF08A" strokeWidth="2" />

        {/* Bintang kecil di puncak */}
        <g className="animate-star-twinkle-bright" style={{ transformOrigin: '54px 14px' }}>
          <path d="M54 9L55.3 12.7L59 14L55.3 15.3L54 19L52.7 15.3L49 14L52.7 12.7Z" fill="#FEF08A" />
        </g>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none text-white pt-0.5">
        <span className="text-[8px] font-extrabold uppercase tracking-wider text-yellow-200 leading-none mb-0.5">LV</span>
        <span className="text-base font-extrabold font-mono tabular-nums leading-none">{level}</span>
      </div>
    </div>
  );
}

/**
 * 15. Ikon Akses Cepat: Haji & Umrah
 * Ka'bah megah berkiswah emas dengan cincin orbit Thawaf bercahaya, kubah zamrud,
 * bulan sabit emas berayun, dan bintang berkelip.
 */
export function HajjUmrahQuickIcon({
  size = 30,
  className,
}: {
  size?: number | string;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gGold = `huq-g-${uid}`;
  const gKaaba = `huq-k-${uid}`;
  const gOrbit = `huq-o-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={gKaaba} x1="14" y1="12" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={gOrbit} x1="4" y1="30" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="50%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>

      {/* Bulan sabit emas kecil */}
      <g className="animate-crescent-sway" style={{ transformOrigin: '37px 10px' }}>
        <path
          d="M38.2 5.2A5.2 5.2 0 1 0 41.2 13.8A4.1 4.1 0 1 1 38.2 5.2Z"
          fill={`url(#${gGold})`}
        />
      </g>

      {/* Bintang berkelip */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '11px 11px' }}>
        <path d="M11 7.5L12 10L14.5 11L12 12L11 14.5L10 12L7.5 11L10 10Z" fill="#F59E0B" />
      </g>

      {/* Lingkar belakang orbit Thawaf */}
      <ellipse
        cx="24"
        cy="34.5"
        rx="18.5"
        ry="6.2"
        stroke={`url(#${gOrbit})`}
        strokeWidth="2"
        strokeDasharray="4 2.5"
        opacity="0.7"
      />

      {/* Bangunan Ka'bah */}
      <rect
        x="14.5"
        y="14"
        width="19"
        height="21"
        rx="2.2"
        fill={`url(#${gKaaba})`}
        stroke={`url(#${gGold})`}
        strokeWidth="0.9"
      />
      {/* Pita Kiswah Emas (Hizam) */}
      <rect x="14.5" y="18.5" width="19" height="3.2" fill={`url(#${gGold})`} />
      {/* Pintu Emas Ka'bah */}
      <rect
        x="25.5"
        y="24.5"
        width="4.2"
        height="7.5"
        rx="0.9"
        fill={`url(#${gGold})`}
        className="animate-window-warm-glow"
      />
      {/* Pondasi marmer Shadharwan */}
      <rect x="13" y="34" width="22" height="2.4" rx="1.2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.6" />

      {/* Lingkar depan orbit Thawaf + titik cahaya jamaah */}
      <path
        d="M5.5 34.5C5.5 38 13.8 40.8 24 40.8C34.2 40.8 42.5 38 42.5 34.5"
        stroke={`url(#${gOrbit})`}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="14" cy="39.5" r="2" fill="#FEF08A" className="animate-star-twinkle" />
      <circle cx="24" cy="40.8" r="2.2" fill="#34D399" className="animate-star-twinkle delay-120" />
      <circle cx="34" cy="39.5" r="2" fill="#FEF08A" className="animate-star-twinkle delay-200" />
    </svg>
  );
}

/**
 * 16. Ikon Akses Cepat: Kalkulator & Panduan Zakat
 * Koin Dinar Emas berukir bulan-bintang yang mengapung lembut di atas tangan/wadah
 * zamrud keberkahan dengan tunas tumbuh & kilau bintang.
 */
export function ZakatQuickIcon({
  size = 30,
  className,
}: {
  size?: number | string;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gGold = `zkq-g-${uid}`;
  const gGoldInner = `zkq-gi-${uid}`;
  const gEmerald = `zkq-e-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gGold} x1="10" y1="6" x2="38" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={gGoldInner} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="65%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </radialGradient>
        <linearGradient id={gEmerald} x1="8" y1="28" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      {/* Bintang berkah */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '38px 11px' }}>
        <path d="M38 7L39.2 9.8L42 11L39.2 12.2L38 15L36.8 12.2L34 11L36.8 9.8Z" fill="#F59E0B" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '10px 15px' }}>
        <path d="M10 12L10.9 14.1L13 15L10.9 15.9L10 18L9.1 15.9L7 15L9.1 14.1Z" fill="#10B981" />
      </g>

      {/* Koin Dinar Emas Mengapung */}
      <g className="animate-rehal-float" style={{ transformOrigin: '24px 19px' }}>
        <circle cx="24" cy="19" r="11.5" fill={`url(#${gGold})`} stroke="#92400E" strokeWidth="0.9" />
        <circle cx="24" cy="19" r="8.8" fill={`url(#${gGoldInner})`} stroke="#B45309" strokeWidth="0.7" strokeDasharray="2 1.4" />
        {/* Ukiran bulan sabit & tunas di dalam koin */}
        <path
          d="M25.4 13.8A5.2 5.2 0 1 0 28.4 22.4A4.1 4.1 0 1 1 25.4 13.8Z"
          fill="#92400E"
          fillOpacity="0.82"
        />
        <circle cx="26.5" cy="17.8" r="1.3" fill="#047857" />
      </g>

      {/* Mangkuk / Tangan Penyalur & Daun Tumbuh Berkah */}
      <path
        d="M9 34.5C9 33 10.2 32 11.8 32H36.2C37.8 32 39 33 39 34.5C39 39.2 32.5 42.5 24 42.5C15.5 42.5 9 39.2 9 34.5Z"
        fill={`url(#${gEmerald})`}
        stroke="#065F46"
        strokeWidth="0.8"
      />
      {/* Pita emas pada wadah zakat */}
      <path d="M12 35.2H36" stroke={`url(#${gGold})`} strokeWidth="1.6" strokeLinecap="round" />
      {/* Tunas daun kembar simbol harta tumbuh berkah */}
      <path d="M15 32C12 28.5 9 28 8 30.5C10 32.5 12.8 32.8 15 32Z" fill="#10B981" />
      <path d="M33 32C36 28.5 39 28 40 30.5C38 32.5 35.2 32.8 33 32Z" fill="#10B981" />
    </svg>
  );
}

/**
 * 17. Ornamen Hero Haji & Umrah: Ka'bah Masjidil Haram & Pusaran Cahaya Thawaf
 * 100% inline SVG + CSS GPU transform/opacity (super ringan 60fps).
 */
export function KaabaTawafSceneAnimated({
  className,
  width = 118,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gGold = `kts-g-${uid}`;
  const gKaaba = `kts-k-${uid}`;
  const gKaabaSide = `kts-ks-${uid}`;
  const gGlow = `kts-gl-${uid}`;
  const gMinaret = `kts-mn-${uid}`;
  const height = Math.round((width * 88) / 118);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 118 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={gKaaba} x1="38" y1="24" x2="62" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={gKaabaSide} x1="59" y1="24" x2="80" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
        <radialGradient id={gGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#34D399" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gMinaret} x1="0" y1="14" x2="0" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEFCE8" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
      </defs>

      {/* Halo cahaya Baitullah */}
      <circle
        cx="59"
        cy="46"
        r="40"
        fill={`url(#${gGlow})`}
        className="animate-lantern-glow"
        style={{ transformOrigin: '59px 46px' }}
      />

      {/* Bintang-bintang langit Makkah */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '30px 14px' }}>
        <path d="M30 9L31.4 12.6L35 14L31.4 15.4L30 19L28.6 15.4L25 14L28.6 12.6Z" fill="#FEF08A" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '88px 13px' }}>
        <path d="M88 8.5L89.2 11.8L92.5 13L89.2 14.2L88 17.5L86.8 14.2L83.5 13L86.8 11.8Z" fill="#FFFFFF" />
      </g>

      {/* Bulan sabit emas di atas Ka'bah */}
      <g className="animate-crescent-sway" style={{ transformOrigin: '59px 12px' }}>
        <path
          d="M61.5 4.5A7.2 7.2 0 1 0 65.5 17A5.7 5.7 0 1 1 61.5 4.5Z"
          fill={`url(#${gGold})`}
        />
      </g>

      {/* Menara Masjidil Haram Kiri & Kanan */}
      <g opacity="0.92">
        <rect x="13" y="28" width="7.5" height="36" rx="1" fill={`url(#${gMinaret})`} />
        <rect x="11.5" y="26.5" width="10.5" height="2.6" rx="1" fill={`url(#${gGold})`} />
        <path d="M13 26.5Q16.75 18 20.5 26.5Z" fill="#0D9488" />
        <line x1="16.75" y1="18.5" x2="16.75" y2="14" stroke={`url(#${gGold})`} strokeWidth="1.2" strokeLinecap="round" />
        <rect x="15.2" y="36" width="3" height="6" rx="1.5" fill="#FACC15" className="animate-window-warm-glow" />

        <rect x="97.5" y="28" width="7.5" height="36" rx="1" fill={`url(#${gMinaret})`} />
        <rect x="96" y="26.5" width="10.5" height="2.6" rx="1" fill={`url(#${gGold})`} />
        <path d="M97.5 26.5Q101.25 18 105 26.5Z" fill="#0D9488" />
        <line x1="101.25" y1="18.5" x2="101.25" y2="14" stroke={`url(#${gGold})`} strokeWidth="1.2" strokeLinecap="round" />
        <rect x="99.8" y="36" width="3" height="6" rx="1.5" fill="#FACC15" className="animate-window-warm-glow delay-120" />
      </g>

      {/* Lingkaran Mataf Marmer Putih & Cincin Orbit Thawaf Belakang */}
      <ellipse cx="59" cy="65" rx="44" ry="12.5" fill="#FFFFFF" fillOpacity="0.18" stroke="#FEF08A" strokeOpacity="0.45" strokeWidth="1" />
      <ellipse cx="59" cy="65" rx="34" ry="9.2" stroke="#FEF08A" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Bangunan Ka'bah 3D Isometrik */}
      <g className="animate-rehal-float" style={{ transformOrigin: '59px 47px' }}>
        {/* Atap Ka'bah */}
        <path d="M59 24L79 30L59 36L39 30Z" fill="#3F3F46" stroke={`url(#${gGold})`} strokeWidth="0.8" />
        {/* Sisi Kiri */}
        <path d="M39 30L59 36V65L39 58.5Z" fill={`url(#${gKaaba})`} stroke="#000000" strokeWidth="0.5" />
        {/* Sisi Kanan */}
        <path d="M59 36L79 30V58.5L59 65Z" fill={`url(#${gKaabaSide})`} stroke="#000000" strokeWidth="0.5" />

        {/* Sabuk Emas Kiswah (Hizam) */}
        <path d="M39 37.5L59 43.5L79 37.5V41.5L59 47.5L39 41.5Z" fill={`url(#${gGold})`} />

        {/* Ornamen Kaligrafi Emas Kecil & Pintu Ka'bah (Bab Al-Ka'bah) */}
        <rect x="44" y="45" width="4.5" height="3" rx="0.8" transform="skewY(16)" fill={`url(#${gGold})`} opacity="0.9" />
        <path
          d="M64 49.5L70 47.6V59.6L64 61.5Z"
          fill={`url(#${gGold})`}
          className="animate-window-warm-glow"
        />
        {/* Hajar Aswad di sudut tengah bawah */}
        <ellipse cx="59" cy="57" rx="1.8" ry="2.3" fill="#FEF08A" stroke="#92400E" strokeWidth="0.7" />

        {/* Pondasi Marmer Shadharwan */}
        <path d="M37.5 58.5L59 65.5L80.5 58.5L79 57L59 63.5L39 57Z" fill="#F8FAFC" />
      </g>

      {/* Busur Depan Thawaf & Cahaya Jamaah Thawaf */}
      <path
        d="M19 66.5C23 73.5 39.5 77.5 59 77.5C78.5 77.5 95 73.5 99 66.5"
        stroke={`url(#${gGold})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="33" cy="73.5" r="2.2" fill="#FFFFFF" className="animate-star-twinkle" />
      <circle cx="49" cy="76.8" r="2.5" fill="#FEF08A" className="animate-star-twinkle delay-80" />
      <circle cx="68" cy="76.8" r="2.4" fill="#FFFFFF" className="animate-star-twinkle delay-160" />
      <circle cx="84" cy="73.5" r="2.1" fill="#A7F3D0" className="animate-star-twinkle delay-240" />
    </svg>
  );
}

/**
 * 18. Ornamen Hero Zakat: Timbangan Mizan Emas, Koin Dinar & Tunas Keberkahan
 * 100% inline SVG + CSS GPU transform/opacity (super ringan 60fps).
 */
export function ZakatMizanCoinAnimated({
  className,
  width = 116,
}: {
  className?: string;
  width?: number;
}) {
  const uid = React.useId().replace(/:/g, '');
  const gGold = `zmc-g-${uid}`;
  const gCoin = `zmc-c-${uid}`;
  const gEmerald = `zmc-e-${uid}`;
  const gGlow = `zmc-gl-${uid}`;
  const height = Math.round((width * 86) / 116);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 116 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none select-none overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={gCoin} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="60%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </radialGradient>
        <linearGradient id={gEmerald} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <radialGradient id={gGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.55" />
          <stop offset="65%" stopColor="#34D399" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo cahaya berkah */}
      <circle
        cx="58"
        cy="44"
        r="38"
        fill={`url(#${gGlow})`}
        className="animate-lantern-glow"
        style={{ transformOrigin: '58px 44px' }}
      />

      {/* Bintang-bintang kilau */}
      <g className="animate-star-twinkle-bright" style={{ transformOrigin: '22px 16px' }}>
        <path d="M22 11L23.4 14.6L27 16L23.4 17.4L22 21L20.6 17.4L17 16L20.6 14.6Z" fill="#FEF08A" />
      </g>
      <g className="animate-star-twinkle-bright delay-160" style={{ transformOrigin: '95px 15px' }}>
        <path d="M95 10.5L96.2 13.8L99.5 15L96.2 16.2L95 19.5L93.8 16.2L90.5 15L93.8 13.8Z" fill="#FFFFFF" />
      </g>

      {/* Tiang Tengah & Alas Timbangan Mizan */}
      <rect x="40" y="73" width="36" height="5" rx="2.5" fill={`url(#${gGold})`} stroke="#78350F" strokeWidth="0.7" />
      <path d="M46 73L50 67H66L70 73Z" fill="#065F46" stroke={`url(#${gGold})`} strokeWidth="0.9" />
      <rect x="56.2" y="21" width="3.6" height="47" rx="1.8" fill={`url(#${gGold})`} stroke="#78350F" strokeWidth="0.6" />

      {/* Puncak Bulan Sabit di Atas Mizan */}
      <g className="animate-crescent-sway" style={{ transformOrigin: '58px 13px' }}>
        <path
          d="M60.2 6.8A6 6 0 1 0 63.4 17A4.8 4.8 0 1 1 60.2 6.8Z"
          fill={`url(#${gGold})`}
        />
      </g>

      {/* Lengan Mizan & Dua Piringan Timbangan Berayun Halus */}
      <g className="animate-tasbih-sway" style={{ transformOrigin: '58px 25px' }}>
        {/* Palang Mizan */}
        <path d="M22 25C34 22 46 25 58 25C70 25 82 22 94 25" stroke={`url(#${gGold})`} strokeWidth="3" strokeLinecap="round" />
        <circle cx="58" cy="25" r="4.2" fill="#065F46" stroke={`url(#${gGold})`} strokeWidth="1.4" />

        {/* Piringan Kiri: Koin Emas Dinar & Perak Dirham */}
        <line x1="25" y1="25" x2="17" y2="48" stroke="#FEF08A" strokeWidth="1.1" />
        <line x1="25" y1="25" x2="33" y2="48" stroke="#FEF08A" strokeWidth="1.1" />
        {/* Koin-koin emas di piringan kiri */}
        <g className="animate-rehal-float" style={{ transformOrigin: '25px 41px' }}>
          <circle cx="29" cy="42" r="6.2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
          <circle cx="23" cy="40" r="7.5" fill={`url(#${gCoin})`} stroke="#92400E" strokeWidth="0.9" />
          <circle cx="23" cy="40" r="5.2" stroke="#B45309" strokeWidth="0.6" strokeDasharray="1.8 1.2" fill="none" />
          <text x="23" y="42.5" textAnchor="middle" fill="#78350F" fontSize="7" fontWeight="800">ز</text>
        </g>
        <path d="M14 48H36C35 53.5 30.5 56.5 25 56.5C19.5 56.5 15 53.5 14 48Z" fill={`url(#${gGold})`} stroke="#78350F" strokeWidth="0.7" />

        {/* Piringan Kanan: Tunas Pohon Keberkahan & Pahala Berlipat */}
        <line x1="91" y1="25" x2="83" y2="48" stroke="#FEF08A" strokeWidth="1.1" />
        <line x1="91" y1="25" x2="99" y2="48" stroke="#FEF08A" strokeWidth="1.1" />
        <g className="animate-rehal-float" style={{ transformOrigin: '91px 40px' }}>
          <path d="M91 48V34" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M91 41C85 37 83 32 86 30C89.5 30.5 91 35 91 41Z" fill={`url(#${gEmerald})`} stroke="#ECFDF5" strokeWidth="0.5" />
          <path d="M91 39C97 35 99 30 96 28C92.5 28.5 91 33 91 39Z" fill={`url(#${gEmerald})`} stroke="#ECFDF5" strokeWidth="0.5" />
          <circle cx="91" cy="30" r="2.6" fill="#FEF08A" className="animate-star-twinkle" />
        </g>
        <path d="M80 48H102C101 53.5 96.5 56.5 91 56.5C85.5 56.5 81 53.5 80 48Z" fill={`url(#${gGold})`} stroke="#78350F" strokeWidth="0.7" />
      </g>
    </svg>
  );
}
