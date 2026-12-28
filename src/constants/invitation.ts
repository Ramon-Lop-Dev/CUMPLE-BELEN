// Nicaragua Timezone (UTC-6): Jueves 31 de diciembre de 2026, 6:00 p. m.
export const EVENT_DATE_ISO = '2026-12-31T18:00:00-06:00';
export const EVENT_DATE = new Date(EVENT_DATE_ISO);
export const EVENT_CELEBRATION_WINDOW_MS = 6 * 60 * 60 * 1000;

export const IMAGES = {
  gardenHeroBg: '/images/jardin.png',
  rositaWalking: '/images/rosita-caminando.png',
  cardRibbonBg: '/images/tarjeta.png',
  rositaCharacter: '/images/rosita.png',
  envelopeOpen: '/images/sobre-abierto.png',
  envelopeClosed: '/images/sobre-cerrado.png',
} as const;

export const INVITATION_COPY = {
  honoree: 'Odalys Lopez',
  envelopeHint: 'Toca el sobre para abrir',
  subtitle: 'Ven a disfrutar este día tan especial conmigo',
  month: 'Diciembre',
  weekday: 'Jueves',
  day: '31',
  time: '6:00 p. m.',
  year: '2026',
  address:
    'Km 16.5 carretera a Xiloa, del Minisuper El Punto 1 c al oeste, ½ c al norte. Frente al Motel El Planetario.',
  closing: '¡Te espero!',
  countdownKicker: 'Falta muy poco',
  countdownTitle: 'La cuenta regresiva para un día especial ha comenzado...',
  celebrationActive: '¡Hoy celebramos los 22 años de Odalys!',
  celebrationPast: 'Un recuerdo inolvidable de los 22 años de Odalys.',
  replayLabel: 'Volver a ver la invitación',
} as const;

export const CHIME_MELODY_HZ = [
  440.0, 523.25, 659.25, 587.33, 523.25, 659.25, 783.99, 659.25,
] as const;

export const PETAL_COLORS = ['#C9828D', '#F5D5DA', '#8F1D35', '#C5A059'] as const;
