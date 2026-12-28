import { INVITATION_COPY } from '../constants/invitation';

interface InvitationFooterProps {
  onReplay: () => void;
}

export function InvitationFooter({ onReplay }: InvitationFooterProps) {
  return (
    <footer className="relative py-gutter-xl px-gutter-lg bg-light-surface-container-lowest/78 backdrop-blur-sm border-t border-antique-gold/30 text-center overflow-hidden">
      {/* Slowly Falling Petals */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute top-0 left-10 w-3 h-2 rounded-full bg-pastel-blush anim-petal-fall" />
        <span
          className="absolute top-0 left-1/2 w-2.5 h-2 rounded-full bg-dusty-rose/60 anim-petal-fall"
          style={{ animationDelay: '2.1s' }}
        />
        <span
          className="absolute top-0 right-12 w-3 h-2 rounded-full bg-pastel-blush anim-petal-fall"
          style={{ animationDelay: '3.8s' }}
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-gutter-sm text-antique-gold mb-gutter-md">
          <span className="h-px w-10 bg-antique-gold/50" />
          <span
            className="material-symbols-outlined text-light-primary"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            spa
          </span>
          <span className="h-px w-10 bg-antique-gold/50" />
        </div>

        <button
          id="replay-btn"
          type="button"
          onClick={onReplay}
          className="inline-flex items-center justify-center gap-gutter-xs text-light-primary font-label text-label-sm uppercase tracking-wider underline underline-offset-4 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm cursor-pointer min-h-[44px] px-gutter-sm"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            replay
          </span>
          <span>{INVITATION_COPY.replayLabel}</span>
        </button>
      </div>
    </footer>
  );
}
