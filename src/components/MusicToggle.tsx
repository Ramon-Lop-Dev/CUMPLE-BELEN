interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        id="music-toggle-btn"
        type="button"
        onClick={onToggle}
        aria-label="Activar o desactivar música ambiental"
        aria-pressed={isPlaying}
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest/90 text-light-primary border border-antique-gold shadow-md hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-transform duration-state-change ease-state-change cursor-pointer"
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          {isPlaying ? 'music_note' : 'music_off'}
        </span>
      </button>
    </div>
  );
}
