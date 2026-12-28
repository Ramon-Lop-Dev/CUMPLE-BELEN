import type { CSSProperties, RefObject } from 'react';
import { IMAGES, INVITATION_COPY } from '../constants/invitation';
import { SafeImage } from './SafeImage';

interface InvitationCardProps {
  sectionRef: RefObject<HTMLElement | null>;
  articleRef: RefObject<HTMLElement | null>;
}

export function InvitationCard({ sectionRef, articleRef }: InvitationCardProps) {
  return (
    <section
      id="escena-invitacion"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center py-section px-gutter-md bg-transparent overflow-hidden invitation-flash-enter"
    >
      {/* Subtle Floating Gold Sparkles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute top-16 left-6 w-2 h-2 rounded-full bg-antique-gold anim-sparkle" />
        <span
          className="absolute top-28 right-8 w-2 h-2 rounded-full bg-gold-soft anim-sparkle"
          style={{ animationDelay: '0.9s' }}
        />
        <span
          className="absolute bottom-20 left-8 w-2 h-2 rounded-full bg-antique-gold anim-sparkle"
          style={{ animationDelay: '1.5s' }}
        />
        <span
          className="absolute bottom-14 right-6 w-2 h-2 rounded-full bg-gold-soft anim-sparkle"
          style={{ animationDelay: '0.4s' }}
        />
      </div>

      <article
        id="invitacion-article"
        ref={articleRef}
        className="relative z-10 rounded-xl border border-antique-gold/60 editorial-paper-shadow overflow-hidden bg-light-surface-container-lowest"
      >
        {/* Watercolor Ribbon, Strawberries & Gingham Stationery Background */}
        <SafeImage
          src={IMAGES.cardRibbonBg}
          alt="Fondo de papelería en acuarela con lazo rosa, fresas, margaritas y borde vichy"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Typography layer */}
        <div
          id="invitacion-content"
          className="relative z-10 pt-28 pb-20 pl-10 pr-6 text-center flex flex-col items-center"
        >
          {/* Rosita Fresita Watercolor Medallion */}
          <div
            className="card-text-enter w-24 h-24 rounded-full overflow-hidden border-2 border-antique-gold/80 shadow-md bg-light-surface-container-lowest mb-gutter-sm"
            style={{ '--stagger': '0.22s' } as CSSProperties}
          >
            <SafeImage
              src={IMAGES.rositaCharacter}
              alt="Ilustración en acuarela de Rosita Fresita con su gorrito de fresas"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Honoree Name */}
          <h2
            className="anim-script-glow font-script text-display-lg-mobile text-light-primary leading-tight text-balance mb-gutter-sm"
            style={{ '--stagger': '0.38s' } as CSSProperties}
          >
            {INVITATION_COPY.honoree}
          </h2>

          {/* Invitation Phrase */}
          <p
            className="card-text-enter font-script text-script-lg text-light-primary/90 leading-snug text-balance mb-gutter-xl"
            style={{ '--stagger': '0.56s' } as CSSProperties}
          >
            {INVITATION_COPY.subtitle}
          </p>

          {/* 3-Column Date & Time Row */}
          <div
            className="card-text-enter w-full max-w-xs grid grid-cols-3 items-center gap-gutter-sm mb-gutter-xl bg-light-surface-container-lowest/85 rounded-lg px-gutter-sm py-gutter-xs"
            style={{ '--stagger': '0.72s' } as CSSProperties}
          >
            <div className="border-y border-dusty-rose/60 py-gutter-xs">
              <p className="font-display text-title-md text-light-primary font-semibold">
                {INVITATION_COPY.month}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                {INVITATION_COPY.weekday}
              </p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="font-display text-display-lg-mobile text-cherry-berry font-bold leading-none tabular-nums">
                {INVITATION_COPY.day}
              </span>
            </div>
            <div className="border-y border-dusty-rose/60 py-gutter-xs">
              <p className="font-display text-title-md text-light-primary font-semibold">
                {INVITATION_COPY.time}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                {INVITATION_COPY.year}
              </p>
            </div>
          </div>

          {/* Address Block */}
          <p
            className="card-text-enter font-display text-body-lg text-light-on-surface leading-relaxed mb-gutter-xl max-w-xs text-pretty"
            style={{ '--stagger': '0.9s' } as CSSProperties}
          >
            {INVITATION_COPY.address}
          </p>

          {/* Closing */}
          <p
            className="anim-script-glow font-script text-display-lg-mobile text-light-primary"
            style={{ '--stagger': '1.08s' } as CSSProperties}
          >
            {INVITATION_COPY.closing}
          </p>
        </div>
      </article>
    </section>
  );
}
