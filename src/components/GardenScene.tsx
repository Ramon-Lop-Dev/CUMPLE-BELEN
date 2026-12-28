import { IMAGES, INVITATION_COPY } from '../constants/invitation';
import { PetalBurst, type PetalParticle } from './PetalBurst';
import { SafeImage } from './SafeImage';

interface GardenSceneProps {
  isOpen: boolean;
  isCardRising: boolean;
  isExiting?: boolean;
  petals: PetalParticle[];
  onOpenEnvelope: () => void;
}

export function GardenScene({
  isOpen,
  isCardRising,
  isExiting = false,
  petals,
  onOpenEnvelope,
}: GardenSceneProps) {
  const sectionClasses = [
    'relative h-dvh flex flex-col justify-between overflow-hidden',
    isOpen ? 'envelope-is-open' : '',
    isCardRising ? 'envelope-card-rising' : '',
    isExiting ? 'envelope-exiting' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section id="escena-jardin" className={sectionClasses}>
      {/* Golden-Hour Botanical Garden Parallax Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <SafeImage
          src={IMAGES.gardenHeroBg}
          alt="Jardín mágico en acuarela con casitas de fresa, flores y sendero iluminado"
          className="w-full h-full object-cover anim-garden-pan"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-light-surface/75 via-light-surface/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-light-surface/85 via-light-surface/40 to-transparent" />
      </div>

      {/* Delicate Butterflies & Warm Gold Particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute top-28 left-10 w-2 h-2 rounded-full bg-antique-gold anim-sparkle" />
        <span
          className="absolute top-44 right-12 w-2.5 h-2.5 rounded-full bg-gold-soft anim-sparkle"
          style={{ animationDelay: '1.1s' }}
        />
        <span
          className="absolute bottom-56 left-14 w-2 h-2 rounded-full bg-antique-gold anim-sparkle"
          style={{ animationDelay: '0.6s' }}
        />

        {/* Butterfly 1 */}
        <svg
          className="absolute top-32 left-8 w-8 h-8 anim-butterfly-a text-dusty-rose"
          viewBox="0 0 40 40"
          fill="none"
        >
          <path
            d="M20 20C14 10 4 10 5 18C6 24 14 24 20 20Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
          <path
            d="M20 20C26 10 36 10 35 18C34 24 26 24 20 20Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
          <path d="M20 20C15 22 9 29 13 32C17 34 20 26 20 20Z" fill="#F5D5DA" />
          <path d="M20 20C25 22 31 29 27 32C23 34 20 26 20 20Z" fill="#F5D5DA" />
          <ellipse cx="20" cy="21" rx="1.2" ry="6.5" fill="#574143" />
        </svg>

        {/* Butterfly 2 */}
        <svg
          className="absolute top-60 right-8 w-7 h-7 anim-butterfly-b text-antique-gold"
          viewBox="0 0 40 40"
          fill="none"
        >
          <path
            d="M20 20C14 10 4 10 5 18C6 24 14 24 20 20Z"
            fill="currentColor"
            fillOpacity="0.8"
          />
          <path
            d="M20 20C26 10 36 10 35 18C34 24 26 24 20 20Z"
            fill="currentColor"
            fillOpacity="0.8"
          />
          <path d="M20 20C15 22 9 29 13 32C17 34 20 26 20 20Z" fill="#FFEED8" />
          <path d="M20 20C25 22 31 29 27 32C23 34 20 26 20 20Z" fill="#FFEED8" />
          <ellipse cx="20" cy="21" rx="1.1" ry="6" fill="#574143" />
        </svg>
      </div>

      {/* Rosita Fresita Strolling Along the Garden Path */}
      <div
        className="absolute bottom-6 inset-x-0 h-20 pointer-events-none overflow-hidden z-10"
        aria-hidden="true"
      >
        <div className="anim-rosita-stroll inline-block">
          <SafeImage
            src={IMAGES.rositaWalking}
            alt=""
            className="h-[74px] w-auto object-contain anim-rosita-step opacity-95 drop-shadow-md select-none"
          />
        </div>
      </div>

      {/* Petal Burst Layer on Envelope Open */}
      <PetalBurst particles={petals} />

      {/* Centered Interactive Watercolor Envelope */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-gutter-md pb-12 text-center">
        <button
          id="open-envelope-btn"
          type="button"
          onClick={onOpenEnvelope}
          aria-label="Tocar el sobre para abrir la invitación"
          className="anim-seal-enter relative group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-xl"
        >
          <div className="relative w-[min(260px,70vw)] flex items-center justify-center">
            {/* Rising Real Invitation Card Preview */}
            <div className="envelope-peek-card absolute inset-x-7 top-4 h-36 rounded-lg border border-antique-gold/80 shadow-2xl overflow-hidden bg-light-surface-container-lowest z-30 pointer-events-none flex flex-col items-center justify-center px-gutter-sm text-center">
              <SafeImage
                src={IMAGES.cardRibbonBg}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-95"
              />
              <div className="relative z-10 flex flex-col items-center pt-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-antique-gold/80 bg-light-surface-container-lowest mb-1 shadow-sm">
                  <SafeImage
                    src={IMAGES.rositaCharacter}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-script text-title-lg text-light-primary leading-none">
                  {INVITATION_COPY.honoree}
                </span>
                <span className="mt-1 font-display italic text-[11px] text-light-primary/85 leading-tight">
                  {INVITATION_COPY.subtitle}
                </span>
              </div>
            </div>

            {/* Open Watercolor Envelope */}
            <SafeImage
              src={IMAGES.envelopeOpen}
              alt="Sobre en acuarela abierto con interior de fresas y sello de lacre"
              className="envelope-open-img absolute inset-0 w-full h-auto max-h-[48dvh] object-contain drop-shadow-2xl select-none z-10 pointer-events-none"
            />

            {/* Closed Watercolor Envelope */}
            <SafeImage
              src={IMAGES.envelopeClosed}
              fallback={
                <svg viewBox="0 0 260 180" className="envelope-closed-img relative w-full h-auto z-20 drop-shadow-2xl" aria-hidden="true">
                  <rect x="2" y="2" width="256" height="176" rx="12" fill="#F5D5DA" stroke="#C5A059" strokeWidth="2" />
                  <path d="M4 6 L130 104 L256 6" fill="none" stroke="#C9828D" strokeWidth="3" />
                  <circle cx="130" cy="104" r="20" fill="#8F1D35" />
                </svg>
              }
              alt="Sobre en acuarela rosa pastel con flores y sello de lacre rojo"
              className="envelope-closed-img relative w-full h-auto max-h-[48dvh] object-contain drop-shadow-2xl select-none z-20"
            />
          </div>
        </button>

        <p className="envelope-hint mt-gutter-sm bg-light-surface-container-lowest/90 px-gutter-md py-gutter-xs rounded-full border border-antique-gold/40 font-display italic text-body-md text-light-primary tracking-wider shadow-sm">
          {INVITATION_COPY.envelopeHint}
        </p>
      </div>
    </section>
  );
}
