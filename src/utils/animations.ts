export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function playRemotionTextSequence(group: string): void {
  if (prefersReducedMotion()) return;
  const targets = document.querySelectorAll<HTMLElement>(`[data-remotion-text="${group}"]`);
  targets.forEach((el) => {
    const delay = parseInt(el.getAttribute('data-rm-delay') || '0', 10);
    if (typeof el.animate === 'function') {
      el.animate(
        [
          { opacity: 0, transform: 'translateY(22px) scale(0.96)' },
          { opacity: 1, transform: 'translateY(0px) scale(1)' },
        ],
        {
          duration: 720,
          delay,
          easing: 'cubic-bezier(0.22, 1.2, 0.36, 1)',
          fill: 'both',
        }
      );
    }
  });
}
