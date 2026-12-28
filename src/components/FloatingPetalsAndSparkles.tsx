import type { CSSProperties } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  drift: 'a' | 'b';
  rotateStart: string;
  opacity: number;
}

interface SparkleConfig {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  kind: 'star' | 'dot';
}

const FALLING_PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 13, duration: '11s', delay: '-1s', color: '#F5D5DA', drift: 'a', rotateStart: '12deg', opacity: 0.9 },
  { id: 2, left: '16%', size: 10, duration: '13.5s', delay: '-5.2s', color: '#E8A8B6', drift: 'b', rotateStart: '-24deg', opacity: 0.8 },
  { id: 3, left: '28%', size: 14, duration: '12s', delay: '-8.4s', color: '#F9DCE1', drift: 'a', rotateStart: '40deg', opacity: 0.88 },
  { id: 4, left: '41%', size: 9, duration: '14.5s', delay: '-2.6s', color: '#C9828D', drift: 'b', rotateStart: '-10deg', opacity: 0.7 },
  { id: 5, left: '53%', size: 12, duration: '10.8s', delay: '-6.8s', color: '#F5D5DA', drift: 'a', rotateStart: '28deg', opacity: 0.85 },
  { id: 6, left: '64%', size: 15, duration: '15s', delay: '-3.5s', color: '#F2C1CB', drift: 'b', rotateStart: '-32deg', opacity: 0.82 },
  { id: 7, left: '75%', size: 10, duration: '11.6s', delay: '-9.1s', color: '#FFDCE3', drift: 'a', rotateStart: '18deg', opacity: 0.9 },
  { id: 8, left: '84%', size: 13, duration: '13.2s', delay: '-4.2s', color: '#E39AAA', drift: 'b', rotateStart: '-18deg', opacity: 0.76 },
  { id: 9, left: '92%', size: 11, duration: '12.4s', delay: '-7.5s', color: '#F5D5DA', drift: 'a', rotateStart: '35deg', opacity: 0.86 },
  { id: 10, left: '22%', size: 12, duration: '16s', delay: '-11s', color: '#F7CFD7', drift: 'b', rotateStart: '50deg', opacity: 0.78 },
  { id: 11, left: '69%', size: 9, duration: '10.5s', delay: '-0.8s', color: '#C9828D', drift: 'a', rotateStart: '-28deg', opacity: 0.68 },
  { id: 12, left: '47%', size: 11, duration: '14s', delay: '-12.3s', color: '#FFDCE3', drift: 'b', rotateStart: '14deg', opacity: 0.85 },
];

const SPARKLES: SparkleConfig[] = [
  { id: 1, top: '9%', left: '12%', size: 12, duration: '3.2s', delay: '0s', color: '#C5A059', kind: 'star' },
  { id: 2, top: '14%', left: '86%', size: 10, duration: '2.8s', delay: '0.9s', color: '#FFEED8', kind: 'star' },
  { id: 3, top: '24%', left: '7%', size: 6, duration: '3.6s', delay: '1.5s', color: '#E5BE73', kind: 'dot' },
  { id: 4, top: '32%', left: '91%', size: 11, duration: '3.1s', delay: '0.4s', color: '#C5A059', kind: 'star' },
  { id: 5, top: '48%', left: '5%', size: 9, duration: '3.8s', delay: '2.1s', color: '#FFEED8', kind: 'star' },
  { id: 6, top: '57%', left: '93%', size: 6, duration: '2.9s', delay: '1.1s', color: '#E5BE73', kind: 'dot' },
  { id: 7, top: '69%', left: '10%', size: 12, duration: '3.4s', delay: '0.6s', color: '#C5A059', kind: 'star' },
  { id: 8, top: '78%', left: '88%', size: 10, duration: '3.5s', delay: '1.8s', color: '#FFEED8', kind: 'star' },
  { id: 9, top: '87%', left: '18%', size: 5, duration: '2.7s', delay: '0.3s', color: '#E5BE73', kind: 'dot' },
  { id: 10, top: '83%', left: '79%', size: 9, duration: '3.3s', delay: '2.4s', color: '#C5A059', kind: 'star' },
];

export function FloatingPetalsAndSparkles() {
  return (
    <div
      className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-md overflow-hidden pointer-events-none z-20"
      aria-hidden="true"
    >
      {/* Slowly Falling Pink Rose Petals */}
      {FALLING_PETALS.map((petal) => {
        const style = {
          left: petal.left,
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 0.78)}px`,
          background: `radial-gradient(circle at 30% 30%, #FFF5F7 0%, ${petal.color} 72%)`,
          borderRadius: '80% 10% 80% 35%',
          opacity: petal.opacity,
          animationDuration: petal.duration,
          animationDelay: petal.delay,
          '--petal-rot-start': petal.rotateStart,
          boxShadow: '0 2px 6px rgba(143, 29, 53, 0.14)',
        } as CSSProperties;

        return (
          <span
            key={petal.id}
            style={style}
            className={`absolute -top-6 will-change-transform ${
              petal.drift === 'a' ? 'anim-petal-drift-a' : 'anim-petal-drift-b'
            }`}
          />
        );
      })}

      {/* Gentle Twinkling Gold Sparkles */}
      {SPARKLES.map((s) => {
        const style: CSSProperties = {
          top: s.top,
          left: s.left,
          width: `${s.size}px`,
          height: `${s.size}px`,
          animationDuration: s.duration,
          animationDelay: s.delay,
        };

        if (s.kind === 'dot') {
          return (
            <span
              key={s.id}
              style={{
                ...style,
                backgroundColor: s.color,
                boxShadow: `0 0 8px ${s.color}`,
              }}
              className="absolute rounded-full anim-sparkle-twinkle"
            />
          );
        }

        return (
          <svg
            key={s.id}
            style={style}
            viewBox="0 0 24 24"
            fill="none"
            className="absolute anim-sparkle-twinkle drop-shadow-[0_0_5px_rgba(255,238,216,0.9)]"
          >
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              fill={s.color}
            />
          </svg>
        );
      })}
    </div>
  );
}
