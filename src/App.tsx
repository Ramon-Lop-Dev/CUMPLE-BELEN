/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { BloomingSideFlowers } from './components/BloomingSideFlowers';
import { CountdownScene } from './components/CountdownScene';
import { FloatingPetalsAndSparkles } from './components/FloatingPetalsAndSparkles';
import { GardenScene } from './components/GardenScene';
import { InvitationCard } from './components/InvitationCard';
import { InvitationFooter } from './components/InvitationFooter';
import { MusicToggle } from './components/MusicToggle';
import type { PetalParticle } from './components/PetalBurst';
import { SafeImage } from './components/SafeImage';
import { IMAGES, PETAL_COLORS } from './constants/invitation';
import { useAmbientMusic } from './hooks/useAmbientMusic';

type ActiveView = 'envelope' | 'invitation';

function createPetalParticles(): PetalParticle[] {
  const timestamp = Date.now();
  return Array.from({ length: 14 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 14;
    const dist = 60 + Math.random() * 65;
    return {
      id: timestamp + i,
      tx: `${Math.cos(angle) * dist}px`,
      ty: `${Math.sin(angle) * dist - 30}px`,
      rot: `${Math.round(Math.random() * 360)}deg`,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    };
  });
}

export default function App() {
  const { isPlaying, toggle: toggleMusic } = useAmbientMusic();

  const [skeletonState, setSkeletonState] = useState<'visible' | 'fading' | 'hidden'>('visible');
  const [activeView, setActiveView] = useState<ActiveView>('envelope');
  const [isOpen, setIsOpen] = useState(false);
  const [isCardRising, setIsCardRising] = useState(false);
  const [isEnvelopeExiting, setIsEnvelopeExiting] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [petals, setPetals] = useState<PetalParticle[]>([]);
  const [replayVersion, setReplayVersion] = useState(0);

  const invitacionSectionRef = useRef<HTMLElement | null>(null);
  const invitacionArticleRef = useRef<HTMLElement | null>(null);
  const timeoutsRef = useRef<number[]>([]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const clearScheduledTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setSkeletonState('fading');
    }, 450);

    const hideTimer = window.setTimeout(() => {
      setSkeletonState('hidden');
    }, 900);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      clearScheduledTimeouts();
    };
  }, [clearScheduledTimeouts]);

  const handleOpenEnvelope = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    setPetals(createPetalParticles());

    // 1. Card gently rises out of the open envelope
    scheduleTimeout(() => {
      setIsCardRising(true);
    }, 450);

    // 2. Start flashlight bloom and exit animation on the envelope screen
    scheduleTimeout(() => {
      setIsEnvelopeExiting(true);
      setShowFlash(true);
    }, 1500);

    // 3. At peak flash brightness, hide the envelope screen and unveil the invitation screen
    scheduleTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setActiveView('invitation');
      setIsEnvelopeExiting(false);
    }, 1880);

    // 4. Clean up flashlight overlay after it fades out
    scheduleTimeout(() => {
      setShowFlash(false);
    }, 2500);
  }, [isOpen, scheduleTimeout]);

  const handleReplay = useCallback(() => {
    clearScheduledTimeouts();
    setShowFlash(true);

    scheduleTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setActiveView('envelope');
      setIsCardRising(false);
      setIsOpen(false);
      setIsEnvelopeExiting(false);
      setPetals([]);
      setReplayVersion((v) => v + 1);
    }, 340);

    scheduleTimeout(() => {
      setShowFlash(false);
    }, 980);
  }, [clearScheduledTimeouts, scheduleTimeout]);

  return (
    <div
      className={`${
        activeView === 'envelope' ? 'h-dvh overflow-hidden' : 'min-h-screen overflow-x-hidden'
      } bg-light-surface-container-low text-light-on-surface font-body antialiased`}
    >
      {/* Discreet Floating Ambient Music Toggle (Off by default, no autoplay) */}
      <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />

      {/* Mobile-First Editorial Storybook Column */}
      <main
        className={`${
          activeView === 'envelope' ? 'h-dvh overflow-hidden' : 'min-h-screen overflow-x-hidden'
        } w-full max-w-md mx-auto bg-light-surface shadow-2xl relative`}
      >
        {/* Editorial Shimmer Skeleton Preloader */}
        {skeletonState !== 'hidden' && (
          <div
            id="page-skeleton"
            aria-hidden="true"
            className={`fixed inset-0 z-40 max-w-md mx-auto bg-light-surface flex flex-col items-center justify-center px-gutter-xl gap-gutter-lg ${
              skeletonState === 'fading' ? 'skeleton-fade-out' : ''
            }`}
          >
            <div className="w-72 h-48 rounded-xl skeleton-shimmer border border-antique-gold/30 shadow-lg" />
            <div className="w-36 h-7 rounded-full skeleton-shimmer" />
          </div>
        )}

        {/* Flashlight Reveal Transition Overlay */}
        {showFlash && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-50 max-w-md mx-auto pointer-events-none flashlight-overlay"
          />
        )}

        {/* View 1: Envelope Screen (only visible before opening) */}
        {activeView === 'envelope' && (
          <GardenScene
            isOpen={isOpen}
            isCardRising={isCardRising}
            isExiting={isEnvelopeExiting}
            petals={petals}
            onOpenEnvelope={handleOpenEnvelope}
          />
        )}

        {/* View 2: Invitation Card + Scrollable Countdown & Footer over ONE Unified Garden */}
        {activeView === 'invitation' && (
          <div className="relative">
            {/* Single Seamless Animated Garden Layer (Parallax depth while scrolling) */}
            <div
              className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-md overflow-hidden pointer-events-none z-0"
              aria-hidden="true"
            >
              <SafeImage
                src={IMAGES.gardenHeroBg}
                alt=""
                className="w-full h-full object-cover anim-garden-pan"
              />
              <div className="absolute inset-0 bg-light-surface/16" />
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-light-surface/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-light-surface/55 to-transparent" />
            </div>

            <div className="relative z-10">
              <InvitationCard
                sectionRef={invitacionSectionRef}
                articleRef={invitacionArticleRef}
              />
              <CountdownScene replayVersion={replayVersion} />
              <InvitationFooter onReplay={handleReplay} />
            </div>

            {/* Blooming Watercolor Flowers Hugging the Screen Margins */}
            <BloomingSideFlowers />

            {/* Continuous Falling Pink Petals & Twinkling Sparkles */}
            <FloatingPetalsAndSparkles />
          </div>
        )}
      </main>
    </div>
  );
}
