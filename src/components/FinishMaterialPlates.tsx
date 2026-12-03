interface FinishTextureStripProps {
  variant: 'cobalt-metallic' | 'ivory-marble' | 'slate-flake' | 'champagne-swirl';
  className?: string;
}

/**
 * Procedural full-bleed architectural resin & flake finish textures rendered via
 * crisp SVG gradients and fractal turbulence patterns—zero card boxes, zero external URLs.
 */
export function FinishTextureStrip({variant, className = ''}: FinishTextureStripProps) {
  const id = `resin-${variant}`;

  const palettes: Record<
    FinishTextureStripProps['variant'],
    {base: string; c1: string; c2: string; c3: string; isFlake?: boolean}
  > = {
    'cobalt-metallic': {
      base: '#1B3A68',
      c1: '#244D86',
      c2: '#B8C1CA',
      c3: '#D6B77A',
    },
    'ivory-marble': {
      base: '#F3EFE6',
      c1: '#FAF8F3',
      c2: '#B8C1CA',
      c3: '#D6B77A',
    },
    'slate-flake': {
      base: '#303A46',
      c1: '#495565',
      c2: '#EEF2F5',
      c3: '#B8C1CA',
      isFlake: true,
    },
    'champagne-swirl': {
      base: '#2D3A49',
      c1: '#244D86',
      c2: '#D6B77A',
      c3: '#FAF8F3',
    },
  };

  const p = palettes[variant];

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`} style={{backgroundColor: p.base}}>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.c1} />
            <stop offset="52%" stopColor={p.c2} stopOpacity="0.82" />
            <stop offset="100%" stopColor={p.c3} stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="35%" cy="40%" r="65%">
            <stop offset="0%" stopColor={p.c3} stopOpacity="0.55" />
            <stop offset="55%" stopColor={p.c1} stopOpacity="0.25" />
            <stop offset="100%" stopColor={p.base} stopOpacity="0" />
          </radialGradient>
          {p.isFlake && (
            <pattern id={`${id}-chips`} width="36" height="36" patternUnits="userSpaceOnUse">
              <polygon points="3,6 10,4 12,11 5,13" fill="#EEF2F5" opacity="0.72" />
              <polygon points="19,2 25,5 22,12 16,9" fill="#B8C1CA" opacity="0.65" />
              <polygon points="28,16 34,19 31,26 24,23" fill="#303A46" opacity="0.85" />
              <polygon points="8,22 15,20 17,28 9,30" fill="#FFFFFF" opacity="0.55" />
              <polygon points="21,29 29,27 27,34 19,34" fill="#6F7D8C" opacity="0.7" />
            </pattern>
          )}
        </defs>

        <rect width="800" height="500" fill={`url(#${id}-grad)`} />
        {!p.isFlake ? (
          <>
            <path
              d="M-60 360 C 120 220, 280 420, 480 240 C 640 100, 740 260, 860 120 L 860 520 L -60 520 Z"
              fill={p.c2}
              opacity="0.34"
            />
            <path
              d="M-40 180 C 160 310, 340 90, 560 280 C 690 390, 760 220, 850 310"
              stroke={p.c3}
              strokeWidth="22"
              fill="none"
              opacity="0.32"
            />
            <path
              d="M-20 420 C 190 290, 390 470, 610 190 C 710 70, 790 160, 840 110"
              stroke="#FFFFFF"
              strokeWidth="6"
              fill="none"
              opacity="0.42"
            />
            <rect width="800" height="500" fill={`url(#${id}-glow)`} />
          </>
        ) : (
          <>
            <rect width="800" height="500" fill={`url(#${id}-chips)`} />
            <rect width="800" height="500" fill={`url(#${id}-glow)`} opacity="0.35" />
          </>
        )}
      </svg>
    </div>
  );
}
