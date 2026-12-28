import { useCallback, useEffect, useRef, useState } from 'react';
import { CHIME_MELODY_HZ } from '../constants/invitation';

export function useAmbientMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const playingRef = useRef(false);

  const playChime = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || !playingRef.current) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = CHIME_MELODY_HZ[noteIdxRef.current % CHIME_MELODY_HZ.length];
    noteIdxRef.current += 1;

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.15);
  }, []);

  const stop = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const toggle = useCallback(() => {
    if (!playingRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current && AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume();
      }
      playingRef.current = true;
      setIsPlaying(true);
      playChime();
      timerRef.current = window.setInterval(playChime, 800);
    } else {
      stop();
    }
  }, [playChime, stop]);

  useEffect(() => {
    return () => {
      stop();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stop]);

  return { isPlaying, toggle };
}
