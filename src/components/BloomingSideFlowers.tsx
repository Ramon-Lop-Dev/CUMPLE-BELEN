import type { CSSProperties } from 'react';

interface WatercolorFlowerProps {
  cx: number;
  cy: number;
  r: number;
  variant: 'berry-rose' | 'daisy' | 'blush-blossom';
}

function WatercolorFlower({ cx, cy, r, variant }: WatercolorFlowerProps) {
  if (variant === 'daisy') {
    const petals = [0, 45, 90, 135, 180, 225, 270, 315];
    return (
      <g>
        {/* Soft blush watercolor halo */}
        <circle cx={cx} cy={cy} r={r * 1.15} fill="url(#wc-halo-blush)" opacity="0.45" />
        {petals.map((angle, idx) => (
          <ellipse
            key={angle}
            cx={cx}
            cy={cy - r * 0.56}
            rx={r * (idx % 2 === 0 ? 0.3 : 0.26)}
            ry={r * (idx % 2 === 0 ? 0.56 : 0.5)}
            fill="url(#wc-daisy-petal)"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        ))}
        {/* Painted warm center */}
        <circle cx={cx} cy={cy} r={r * 0.31} fill="url(#wc-gold-center)" />
        <circle cx={cx - r * 0.08} cy={cy - r * 0.09} r={r * 0.11} fill="#FFF9EE" opacity="0.78" />
        <circle cx={cx + r * 0.12} cy={cy + r * 0.08} r={r * 0.06} fill="#9C6B21" opacity="0.45" />
      </g>
    );
  }

  if (variant === 'berry-rose') {
    const outer = [0, 68, 138, 212, 286];
    const mid = [32, 104, 178, 248, 320];
    const inner = [12, 128, 244];
    return (
      <g>
        {/* Translucent watercolor bleed wash */}
        <circle cx={cx} cy={cy} r={r * 1.2} fill="url(#wc-halo-rose)" opacity="0.52" />
        {outer.map((angle, i) => (
          <ellipse
            key={`o-${angle}`}
            cx={cx}
            cy={cy - r * 0.43}
            rx={r * (0.48 + (i % 2) * 0.05)}
            ry={r * 0.52}
            fill="url(#wc-rose-outer)"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        ))}
        {mid.map((angle) => (
          <ellipse
            key={`m-${angle}`}
            cx={cx}
            cy={cy - r * 0.27}
            rx={r * 0.36}
            ry={r * 0.38}
            fill="url(#wc-rose-inner)"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        ))}
        {inner.map((angle) => (
          <path
            key={`i-${angle}`}
            d={`M ${cx - r * 0.22} ${cy - r * 0.06} Q ${cx} ${cy - r * 0.28} ${cx + r * 0.22} ${cy - r * 0.04}`}
            stroke="#8F1D35"
            strokeWidth={Math.max(1.2, r * 0.08)}
            strokeOpacity="0.38"
            strokeLinecap="round"
            fill="none"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        ))}
        <circle cx={cx} cy={cy} r={r * 0.14} fill="#FFEED8" opacity="0.82" />
      </g>
    );
  }

  // Blush 5-petal wild strawberry blossom
  const petals = [0, 72, 144, 216, 288];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 1.15} fill="url(#wc-halo-blush)" opacity="0.48" />
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx={cx}
          cy={cy - r * 0.5}
          rx={r * 0.38}
          ry={r * 0.5}
          fill="url(#wc-blush-petal)"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.22} fill="url(#wc-gold-center)" />
      {/* Tiny painted stamens */}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={cx + Math.cos((a * Math.PI) / 180) * r * 0.27}
          cy={cy + Math.sin((a * Math.PI) / 180) * r * 0.27}
          r={r * 0.045}
          fill="#C5A059"
          opacity="0.7"
        />
      ))}
    </g>
  );
}

interface WatercolorLeafProps {
  x: number;
  y: number;
  angle: number;
  scale?: number;
}

function WatercolorLeaf({ x, y, angle, scale = 1 }: WatercolorLeafProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path
        d="M0 0 C8 -12, 24 -13, 32 0 C24 13, 8 12, 0 0 Z"
        fill="url(#wc-leaf)"
      />
      <path
        d="M2 0 Q14 -2, 28 0"
        stroke="#4F6352"
        strokeWidth="0.9"
        strokeOpacity="0.35"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

interface WatercolorStrawberryProps {
  x: number;
  y: number;
  angle?: number;
  scale?: number;
}

function WatercolorStrawberry({ x, y, angle = 0, scale = 1 }: WatercolorStrawberryProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      {/* Soft rosy glow behind berry */}
      <circle cx="0" cy="4" r="14" fill="url(#wc-halo-rose)" opacity="0.38" />
      <path
        d="M0 -9 C-9 -9, -13 -1, -10 7 C-7 14, -2 18, 0 18 C2 18, 7 14, 10 7 C13 -1, 9 -9, 0 -9 Z"
        fill="url(#wc-berry)"
      />
      {/* Highlight blush wash */}
      <ellipse cx="-3.5" cy="1" rx="3.2" ry="5.5" fill="#FFDCE3" opacity="0.38" transform="rotate(-14 -3.5 1)" />
      {/* Sage painted calyx leaves */}
      <path
        d="M-8 -7 Q-4 -13 0 -9 Q4 -13 8 -7 Q3 -5 0 -7 Q-3 -5 -8 -7 Z"
        fill="url(#wc-leaf-dark)"
      />
      {/* Delicate seeds */}
      <circle cx="-4" cy="0" r="0.95" fill="#FFEED8" opacity="0.9" />
      <circle cx="3.5" cy="0.5" r="0.95" fill="#FFEED8" opacity="0.9" />
      <circle cx="-1.5" cy="6.5" r="0.95" fill="#FFEED8" opacity="0.88" />
      <circle cx="4" cy="7.5" r="0.85" fill="#FFEED8" opacity="0.85" />
      <circle cx="0" cy="12.5" r="0.8" fill="#FFEED8" opacity="0.85" />
    </g>
  );
}

interface SprigClusterProps {
  id: string;
  side: 'left' | 'right';
  top: string;
  duration: string;
  delay: string;
  variant: 'top-corner' | 'berry-sprig' | 'daisy-pair' | 'bottom-corner';
}

function SprigCluster({ side, top, duration, delay, variant }: SprigClusterProps) {
  const isRight = side === 'right';

  const containerStyle = {
    top,
    [side]: '-10px',
    '--cycle-dur': duration,
    '--cycle-delay': delay,
    transformOrigin: isRight ? '85% 50%' : '15% 50%',
  } as CSSProperties;

  return (
    <div
      style={containerStyle}
      className="absolute w-28 h-32 anim-watercolor-cycle pointer-events-none"
    >
      <svg
        viewBox="0 0 112 128"
        fill="none"
        className={`w-full h-full overflow-visible ${isRight ? '-scale-x-100' : ''}`}
        style={{ filter: 'url(#wc-paint)' }}
      >
        {variant === 'top-corner' && (
          <g>
            <path
              d="M6 12 Q34 38 22 86"
              stroke="#6B7F6E"
              strokeWidth="1.6"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <WatercolorLeaf x={14} y={24} angle={18} scale={0.92} />
            <WatercolorLeaf x={22} y={56} angle={46} scale={0.82} />
            <WatercolorLeaf x={10} y={84} angle={-18} scale={0.78} />
            <WatercolorFlower cx={24} cy={40} r={22} variant="berry-rose" />
            <WatercolorFlower cx={48} cy={70} r={13} variant="daisy" />
            <WatercolorFlower cx={20} cy={92} r={12} variant="blush-blossom" />
          </g>
        )}

        {variant === 'berry-sprig' && (
          <g>
            <path
              d="M4 42 Q32 54 24 94"
              stroke="#6B7F6E"
              strokeWidth="1.5"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <WatercolorLeaf x={10} y={40} angle={-14} scale={0.86} />
            <WatercolorLeaf x={20} y={66} angle={28} scale={0.78} />
            <WatercolorFlower cx={34} cy={44} r={14} variant="blush-blossom" />
            <WatercolorStrawberry x={24} y={76} angle={16} scale={0.88} />
            <WatercolorFlower cx={44} cy={92} r={10} variant="daisy" />
          </g>
        )}

        {variant === 'daisy-pair' && (
          <g>
            <path
              d="M4 66 Q28 50 42 74"
              stroke="#6B7F6E"
              strokeWidth="1.5"
              strokeOpacity="0.42"
              strokeLinecap="round"
            />
            <WatercolorLeaf x={12} y={56} angle={-28} scale={0.84} />
            <WatercolorLeaf x={18} y={78} angle={22} scale={0.78} />
            <WatercolorFlower cx={22} cy={48} r={17} variant="daisy" />
            <WatercolorFlower cx={44} cy={76} r={12.5} variant="blush-blossom" />
          </g>
        )}

        {variant === 'bottom-corner' && (
          <g>
            <path
              d="M6 116 Q32 82 22 36"
              stroke="#6B7F6E"
              strokeWidth="1.6"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <WatercolorLeaf x={14} y={96} angle={-24} scale={0.94} />
            <WatercolorLeaf x={20} y={68} angle={14} scale={0.82} />
            <WatercolorStrawberry x={32} y={46} angle={-16} scale={0.8} />
            <WatercolorFlower cx={24} cy={82} r={22} variant="berry-rose" />
            <WatercolorFlower cx={50} cy={98} r={13} variant="daisy" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function BloomingSideFlowers() {
  return (
    <div
      className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-md overflow-hidden pointer-events-none z-20"
      aria-hidden="true"
    >
      {/* Shared Watercolor Paint Filters & Soft Radial Gradients */}
      <svg className="absolute w-0 h-0 overflow-hidden" aria-hidden="true">
        <defs>
          {/* Authentic soft hand-painted watercolor edge filter */}
          <filter id="wc-paint" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.4"
              xChannelSelector="R"
              yChannelSelector="G"
              result="wobbly"
            />
            <feGaussianBlur in="wobbly" stdDeviation="0.45" result="soft" />
            <feMerge>
              <feMergeNode in="soft" />
            </feMerge>
          </filter>

          <radialGradient id="wc-halo-rose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E9A3B2" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#F5D5DA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFF8F7" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="wc-halo-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FADCE2" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#FFE9ED" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FFF8F7" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="wc-rose-outer" cx="50%" cy="68%" r="60%">
            <stop offset="0%" stopColor="#D67C8F" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#F2BEC8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFF2F4" stopOpacity="0.65" />
          </radialGradient>

          <radialGradient id="wc-rose-inner" cx="50%" cy="72%" r="60%">
            <stop offset="0%" stopColor="#A62D48" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#DC8A9B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FADAE0" stopOpacity="0.7" />
          </radialGradient>

          <radialGradient id="wc-blush-petal" cx="50%" cy="75%" r="62%">
            <stop offset="0%" stopColor="#E4A2B0" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#FADCE2" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#FFF9FA" stopOpacity="0.72" />
          </radialGradient>

          <radialGradient id="wc-daisy-petal" cx="50%" cy="80%" r="65%">
            <stop offset="0%" stopColor="#F5DDE2" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#FFFDF9" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#FFF8F7" stopOpacity="0.75" />
          </radialGradient>

          <radialGradient id="wc-gold-center" cx="38%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FFE9B5" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#D9AE5F" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#B47F34" stopOpacity="0.82" />
          </radialGradient>

          <radialGradient id="wc-leaf" cx="30%" cy="40%" r="72%">
            <stop offset="0%" stopColor="#BFD9BE" stopOpacity="0.84" />
            <stop offset="60%" stopColor="#7C987E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#567058" stopOpacity="0.72" />
          </radialGradient>

          <radialGradient id="wc-leaf-dark" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#7F9B82" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#465D49" stopOpacity="0.88" />
          </radialGradient>

          <radialGradient id="wc-berry" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#DF6A7E" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#A92542" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#6E0020" stopOpacity="0.84" />
          </radialGradient>
        </defs>
      </svg>

      {/* Staggered Blooming & Fading Watercolor Sprigs Around the Edges */}
      <SprigCluster id="tl" side="left" top="2%" duration="9.5s" delay="0.2s" variant="top-corner" />
      <SprigCluster id="tr" side="right" top="4%" duration="10.2s" delay="-3.4s" variant="top-corner" />

      <SprigCluster id="ml1" side="left" top="27%" duration="8.8s" delay="-2.1s" variant="berry-sprig" />
      <SprigCluster id="mr1" side="right" top="31%" duration="9.8s" delay="1.2s" variant="daisy-pair" />

      <SprigCluster id="ml2" side="left" top="54%" duration="10.6s" delay="-5.8s" variant="daisy-pair" />
      <SprigCluster id="mr2" side="right" top="56%" duration="9.2s" delay="-4.1s" variant="berry-sprig" />

      <SprigCluster id="bl" side="left" top="77%" duration="10s" delay="-1.2s" variant="bottom-corner" />
      <SprigCluster id="br" side="right" top="79%" duration="9.4s" delay="-6.2s" variant="bottom-corner" />
    </div>
  );
}
