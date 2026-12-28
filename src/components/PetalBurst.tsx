import type { CSSProperties } from 'react';

export interface PetalParticle {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  color: string;
}

interface PetalBurstProps {
  particles: PetalParticle[];
}

export function PetalBurst({ particles }: PetalBurstProps) {
  return (
    <div
      id="petal-burst"
      className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center"
      aria-hidden="true"
    >
      {particles.map((particle) => {
        const style = {
          position: 'absolute',
          width: '10px',
          height: '10px',
          borderRadius: '9999px 0 9999px 0',
          background: particle.color,
          '--tx': particle.tx,
          '--ty': particle.ty,
          '--rot': particle.rot,
          animation: 'petalBurst 1.1s cubic-bezier(0.22,1,0.36,1) forwards',
        } as CSSProperties;

        return <span key={particle.id} style={style} />;
      })}
    </div>
  );
}
