import { useEffect, useState } from 'react';
import { EVENT_CELEBRATION_WINDOW_MS, EVENT_DATE } from '../constants/invitation';

export type CountdownStatus = 'counting' | 'today' | 'past';

export interface CountdownState {
  status: CountdownStatus;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function computeCountdown(): CountdownState {
  const now = Date.now();
  const diff = EVENT_DATE.getTime() - now;

  if (diff <= 0 && diff > -EVENT_CELEBRATION_WINDOW_MS) {
    return { status: 'today', days: '00', hours: '00', minutes: '00', seconds: '00' };
  }
  if (diff <= -EVENT_CELEBRATION_WINDOW_MS) {
    return { status: 'past', days: '00', hours: '00', minutes: '00', seconds: '00' };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    status: 'counting',
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}

export function useCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>(computeCountdown);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setState(computeCountdown());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return state;
}
