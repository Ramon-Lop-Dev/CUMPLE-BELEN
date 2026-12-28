import { useEffect, useRef } from 'react';
import { IMAGES, INVITATION_COPY } from '../constants/invitation';
import { useCountdown } from '../hooks/useCountdown';
import { playRemotionTextSequence } from '../utils/animations';
import { SafeImage } from './SafeImage';

interface CountdownSceneProps {
  replayVersion: number;
}

export function CountdownScene({ replayVersion }: CountdownSceneProps) {
  const countdown = useCountdown();
  const sectionRef = useRef<HTMLElement | null>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    playedRef.current = false;
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !playedRef.current) {
            playedRef.current = true;
            playRemotionTextSequence('countdown');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [replayVersion]);

  const items = [
    { id: 'cd-days', value: countdown.days, label: 'Días', delay: '220' },
    { id: 'cd-hours', value: countdown.hours, label: 'Horas', delay: '310' },
    { id: 'cd-minutes', value: countdown.minutes, label: 'Minutos', delay: '400' },
    { id: 'cd-seconds', value: countdown.seconds, label: 'Segundos', delay: '490' },
  ];

  return (
    <section
      id="escena-contador"
      ref={sectionRef}
      className="relative pt-section pb-32 px-gutter-lg bg-transparent text-center overflow-hidden"
    >
      {/* Animated Floating Strawberries & Gold Sparkles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg
          className="absolute top-8 left-5 w-9 h-9 anim-strawberry-float opacity-90"
          viewBox="0 0 36 36"
          fill="none"
        >
          <path
            d="M18 8 C12 8, 8 14, 10 21 C12 27, 16 30, 18 30 C20 30, 24 27, 26 21 C28 14, 24 8, 18 8 Z"
            fill="#C9828D"
          />
          <path
            d="M18 8 C13 8, 10 14, 11.5 20 C13 25, 16.5 27.5, 18 27.5 C19.5 27.5, 23 25, 24.5 20 C26 14, 23 8, 18 8 Z"
            fill="#8F1D35"
            fillOpacity="0.82"
          />
          <path d="M13 9 L18 4 L23 9 L20.5 11 L18 8.5 L15.5 11 Z" fill="#4F6352" />
          <circle cx="15" cy="16" r="0.9" fill="#FFEED8" />
          <circle cx="20.5" cy="15.5" r="0.9" fill="#FFEED8" />
          <circle cx="18" cy="21" r="0.9" fill="#FFEED8" />
        </svg>

        <svg
          className="absolute top-12 right-6 w-8 h-8 anim-strawberry-float opacity-90"
          style={{ animationDelay: '1.4s' }}
          viewBox="0 0 36 36"
          fill="none"
        >
          <path
            d="M18 8 C12 8, 8 14, 10 21 C12 27, 16 30, 18 30 C20 30, 24 27, 26 21 C28 14, 24 8, 18 8 Z"
            fill="#C9828D"
          />
          <path
            d="M18 8 C13 8, 10 14, 11.5 20 C13 25, 16.5 27.5, 18 27.5 C19.5 27.5, 23 25, 24.5 20 C26 14, 23 8, 18 8 Z"
            fill="#8F1D35"
            fillOpacity="0.82"
          />
          <path d="M13 9 L18 4 L23 9 L20.5 11 L18 8.5 L15.5 11 Z" fill="#4F6352" />
          <circle cx="15" cy="16" r="0.9" fill="#FFEED8" />
          <circle cx="20.5" cy="15.5" r="0.9" fill="#FFEED8" />
          <circle cx="18" cy="21" r="0.9" fill="#FFEED8" />
        </svg>

        <svg
          className="absolute bottom-24 left-8 w-7 h-7 anim-strawberry-float opacity-85"
          style={{ animationDelay: '2.2s' }}
          viewBox="0 0 36 36"
          fill="none"
        >
          <path
            d="M18 8 C12 8, 8 14, 10 21 C12 27, 16 30, 18 30 C20 30, 24 27, 26 21 C28 14, 24 8, 18 8 Z"
            fill="#8F1D35"
            fillOpacity="0.85"
          />
          <path d="M13 9 L18 4 L23 9 L20.5 11 L18 8.5 L15.5 11 Z" fill="#4F6352" />
          <circle cx="15" cy="16" r="0.9" fill="#FFEED8" />
          <circle cx="20.5" cy="15.5" r="0.9" fill="#FFEED8" />
        </svg>

        <svg
          className="absolute bottom-20 right-8 w-8 h-8 anim-strawberry-float opacity-85"
          style={{ animationDelay: '0.7s' }}
          viewBox="0 0 36 36"
          fill="none"
        >
          <path
            d="M18 8 C12 8, 8 14, 10 21 C12 27, 16 30, 18 30 C20 30, 24 27, 26 21 C28 14, 24 8, 18 8 Z"
            fill="#8F1D35"
            fillOpacity="0.85"
          />
          <path d="M13 9 L18 4 L23 9 L20.5 11 L18 8.5 L15.5 11 Z" fill="#4F6352" />
          <circle cx="15" cy="16" r="0.9" fill="#FFEED8" />
          <circle cx="20.5" cy="15.5" r="0.9" fill="#FFEED8" />
        </svg>

        <span className="absolute top-6 left-1/4 w-2 h-2 rounded-full bg-antique-gold anim-sparkle" />
        <span
          className="absolute bottom-28 right-1/4 w-2 h-2 rounded-full bg-antique-gold anim-sparkle"
          style={{ animationDelay: '1.3s' }}
        />
      </div>

      {/* Top Strawberry Divider */}
      <div
        className="relative z-10 flex items-center justify-center gap-gutter-sm mb-gutter-sm"
        aria-hidden="true"
      >
        <span className="h-px w-12 bg-antique-gold/60" />
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5 C8 5, 5 9, 7 14 C8.5 18, 11 20, 12 20 C13 20, 15.5 18, 17 14 C19 9, 16 5, 12 5 Z"
            fill="#8F1D35"
          />
          <path d="M9 5 L12 2 L15 5 L13.5 6.5 L12 5 L10.5 6.5 Z" fill="#4F6352" />
          <circle cx="10" cy="10" r="0.7" fill="#FFEED8" />
          <circle cx="14" cy="10" r="0.7" fill="#FFEED8" />
          <circle cx="12" cy="14" r="0.7" fill="#FFEED8" />
        </svg>
        <span className="h-px w-12 bg-antique-gold/60" />
      </div>

      <div className="relative z-10 inline-block max-w-sm mx-auto mb-gutter-xl px-gutter-md py-gutter-sm rounded-2xl bg-light-surface-container-lowest/75 backdrop-blur-sm border border-antique-gold/30 shadow-sm">
        <span
          className="font-display italic text-body-lg text-light-primary block mb-gutter-xs"
          data-remotion-text="countdown"
          data-rm-delay="0"
        >
          {INVITATION_COPY.countdownKicker}
        </span>
        <h2
          className="font-script text-script-lg text-light-primary text-balance leading-snug"
          data-remotion-text="countdown"
          data-rm-delay="120"
        >
          {INVITATION_COPY.countdownTitle}
        </h2>
      </div>

      {/* Live Countdown Grid or Celebration Message */}
      {countdown.status === 'counting' ? (
        <div
          id="countdown-grid"
          className="relative z-10 grid grid-cols-4 divide-x divide-antique-gold/50 max-w-sm mx-auto py-gutter-sm px-gutter-sm bg-light-surface-container-lowest/88 backdrop-blur-md border border-antique-gold/40 rounded-xl shadow-md"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center px-gutter-xs"
              data-remotion-text="countdown"
              data-rm-delay={item.delay}
            >
              <span
                id={item.id}
                className="font-script text-display-lg-mobile text-light-primary leading-none tabular-nums"
              >
                {item.value}
              </span>
              <span className="font-display italic text-body-md text-light-primary mt-gutter-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div
          id="countdown-celebration"
          className="relative z-10 py-gutter-md px-gutter-md inline-block rounded-xl bg-light-surface-container-lowest/85 backdrop-blur-md border border-antique-gold/40 shadow-md"
        >
          <p className="font-script text-display-md-mobile text-light-primary">
            {countdown.status === 'today'
              ? INVITATION_COPY.celebrationActive
              : INVITATION_COPY.celebrationPast}
          </p>
        </div>
      )}

      {/* Rosita Fresita Strolling Along the Countdown Garden */}
      <div
        className="absolute bottom-3 inset-x-0 h-24 pointer-events-none overflow-hidden z-10 text-left"
        aria-hidden="true"
      >
        <div className="anim-rosita-stroll inline-block" style={{ animationDelay: '-9s' }}>
          <SafeImage
            src={IMAGES.rositaWalking}
            alt=""
            className="h-20 w-auto object-contain anim-rosita-step opacity-95 drop-shadow-md select-none"
          />
        </div>
      </div>
    </section>
  );
}
