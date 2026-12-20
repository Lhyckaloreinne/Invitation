import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CelebrantSection } from './components/sections/CelebrantSection';
import { ClosingSection } from './components/sections/ClosingSection';
import { CountdownSection } from './components/sections/CountdownSection';
import { DressCodeSection } from './components/sections/DressCodeSection';
import { MemoriesSection } from './components/sections/MemoriesSection';
import { OpeningSection } from './components/sections/OpeningSection';

export default function App() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [celebrantRevealKey, setCelebrantRevealKey] = useState(0);

  const handleExploreInvitation = () => {
    setIsTransitioning(true);
    setCelebrantRevealKey((prev) => prev + 1);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const celebrantElement = document.getElementById('celebrant');
    if (celebrantElement) {
      window.setTimeout(
        () => {
          celebrantElement.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
        },
        prefersReduced ? 0 : 120
      );
    }

    window.setTimeout(
      () => {
        setIsTransitioning(false);
      },
      prefersReduced ? 50 : 480
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen w-full bg-[#FAF7F0] text-[#514536] overflow-x-hidden">
        {/* Soft ivory transition shimmer when exploring from the opening card */}
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.32 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed inset-0 z-40 bg-[#FAF7F0]"
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        {/* Section 1 — Opening Invitation (Interactive Wax-Seal Envelope & Unfolding Card) */}
        <OpeningSection onExploreInvitation={handleExploreInvitation} />

        {/* Section 2 — Celebrant Reveal & Event Details */}
        <CelebrantSection revealKey={celebrantRevealKey} />

        {/* Section 3 — Live Countdown */}
        <CountdownSection />

        {/* Section 4 — Moments & Memories */}
        <MemoriesSection />

        {/* Section 5 — Dress Code */}
        <DressCodeSection />

        {/* Section 6 — Closing Message */}
        <ClosingSection />
      </main>
    </MotionConfig>
  );
}
