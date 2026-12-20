import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { FLORAL_ASSETS } from '../../config/invitation';
import { GoldDivider } from '../shared/GoldDivider';
import { GoldenFifty } from '../shared/GoldenFifty';
import { PrimaryButton } from '../shared/PrimaryButton';
import { WatercolorFloral } from '../shared/WatercolorFloral';

interface OpeningSectionProps {
  onExploreInvitation: () => void;
}

type EnvelopeStage = 'sealed' | 'opening' | 'opened';

function WaxSealFifty() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center select-none">
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-[0_8px_18px_rgba(81,69,54,0.28)]"
        role="img"
        aria-label="Champagne gold 50 wax seal"
      >
        <defs>
          <radialGradient id="waxOuterGrad" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#EBD8AE" />
            <stop offset="38%" stopColor="#D4B477" />
            <stop offset="76%" stopColor="#B08B4F" />
            <stop offset="100%" stopColor="#8E6B36" />
          </radialGradient>
          <radialGradient id="waxInnerGrad" cx="62%" cy="68%" r="70%">
            <stop offset="0%" stopColor="#DFC48D" />
            <stop offset="55%" stopColor="#BC9658" />
            <stop offset="100%" stopColor="#94713A" />
          </radialGradient>
          <linearGradient id="waxFoilText" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FFF7E6" />
            <stop offset="48%" stopColor="#EFE0BE" />
            <stop offset="100%" stopColor="#C8A464" />
          </linearGradient>
        </defs>

        <path
          d="M60 6C71 5 83 10 92 17C102 25 111 36 113 49C116 62 112 77 104 88C96 99 84 109 70 112C56 115 41 112 29 104C18 96 9 84 7 70C5 56 9 41 17 30C25 19 37 10 50 7C53 6 57 6 60 6Z"
          fill="url(#waxOuterGrad)"
        />
        <circle
          cx="60"
          cy="60"
          r="44"
          fill="url(#waxInnerGrad)"
          stroke="#F1E1BE"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle
          cx="60"
          cy="60"
          r="37"
          fill="none"
          stroke="#7C5B2B"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="35.5"
          fill="none"
          stroke="#F6EAD0"
          strokeOpacity="0.4"
          strokeWidth="0.7"
        />

        <text
          x="60"
          y="72"
          textAnchor="middle"
          fill="url(#waxFoilText)"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '40px',
            fontWeight: 500,
            letterSpacing: '-0.03em',
          }}
        >
          50
        </text>
      </svg>
    </div>
  );
}

export function OpeningSection({ onExploreInvitation }: OpeningSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<EnvelopeStage>('sealed');
  const openTimerRef = useRef<number | null>(null);

  const easeLuxury: [number, number, number, number] = [0.22, 1, 0.36, 1];

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;

    if (prefersReducedMotion) {
      setStage('opened');
      return;
    }

    setStage('opening');
    openTimerRef.current = window.setTimeout(() => {
      setStage('opened');
    }, 1050);
  };

  const handleReplayEnvelope = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }
    setStage('sealed');
  };

  const isOpeningOrOpen = stage === 'opening' || stage === 'opened';

  return (
    <section
      id="opening"
      aria-label="Opening Invitation"
      className="relative min-h-[100svh] w-full section-ivory-champagne flex flex-col items-center justify-center px-5 py-20 sm:px-8 sm:py-24 overflow-hidden"
    >
      {/* Top romantic watercolor floral garland framing the opening stationery */}
      <WatercolorFloral
        variant="top-canopy"
        priority
        animateFloat
        className="absolute -top-2 sm:-top-3 left-1/2 -translate-x-1/2 w-[114%] max-w-[780px] sm:w-[92%] md:w-[76%] opacity-95"
      />

      {/* Side delicate watercolor botanical accents on wider screens */}
      <WatercolorFloral
        variant="side-spray"
        delay={0.25}
        className="hidden lg:block absolute -left-6 top-1/2 -translate-y-1/2 w-44 xl:w-52 opacity-75"
      />
      <WatercolorFloral
        variant="side-spray"
        flipX
        delay={0.3}
        className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 w-44 xl:w-52 opacity-75"
      />

      {/* Bottom watercolor floral meadow framing the lower opening edge */}
      <WatercolorFloral
        variant="bottom-bouquet"
        priority
        animateFloat
        delay={0.18}
        className="absolute -bottom-2 sm:-bottom-3 left-1/2 -translate-x-1/2 w-[118%] max-w-[840px] sm:w-[94%] md:w-[80%] opacity-92"
      />

      <div className="relative z-10 w-full max-w-[590px] mx-auto flex flex-col items-center justify-center my-8 sm:my-10">
        <AnimatePresence mode="wait">
          {stage !== 'opened' ? (
            /* STAGE 1 & 2: LUXURY IVORY ENVELOPE WITH WAX SEAL & UNFOLDING FLAP */
            <motion.div
              key="envelope-stage"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12, transition: { duration: 0.45, ease: easeLuxury } }
              }
              transition={{ duration: 0.9, ease: easeLuxury }}
              className="w-full flex flex-col items-center text-center"
            >
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12, ease: easeLuxury }}
                className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#B08B4F]"
              >
                A GOLDEN MILESTONE
              </motion.p>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22, ease: easeLuxury }}
                className="mt-1 font-script text-4xl sm:text-5xl text-[#514536] leading-tight"
              >
                Loren’s 50th Birthday
              </motion.p>

              {/* Interactive Luxury Ivory Envelope */}
              <div className="relative mt-7 sm:mt-9 w-full max-w-[336px] sm:max-w-[440px] envelope-perspective">
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Tap to open Loren's 50th birthday invitation envelope"
                  className="group relative block w-full aspect-[1.46/1] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF7F0]"
                >
                  {/* Envelope Back Pocket & Transparent Floral Liner */}
                  <div className="absolute inset-0 bg-[#F5F0E7] border border-[#D4B477]/65 shadow-[0_22px_54px_rgba(81,69,54,0.14)] overflow-hidden">
                    <div
                      className="absolute inset-2 bg-gradient-to-b from-[#FAF7F0] to-[#F3EAD9] border border-[#E8D5AD]/70 overflow-hidden"
                      aria-hidden="true"
                    >
                      <img
                        src={FLORAL_ASSETS.topCanopy}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain opacity-65"
                      />
                    </div>
                  </div>

                  {/* Emerging Luxury Invitation Card peeking upward as envelope opens */}
                  <motion.div
                    initial={false}
                    animate={
                      stage === 'opening'
                        ? { y: '-42%', opacity: 1, scale: 1 }
                        : { y: '4%', opacity: 0.92, scale: 0.96 }
                    }
                    transition={{ duration: 0.78, delay: stage === 'opening' ? 0.24 : 0, ease: easeLuxury }}
                    className="absolute inset-x-4 sm:inset-x-6 top-3 bottom-3 bg-[#FAF7F0] border border-[#D4B477]/80 shadow-[0_12px_30px_rgba(81,69,54,0.12)] flex flex-col items-center justify-center px-4 text-center z-10 pointer-events-none"
                    aria-hidden="true"
                  >
                    <div className="absolute inset-2 border border-[#B08B4F]/30" />
                    <span className="font-serif text-3xl sm:text-4xl gold-foil-text leading-none">
                      50
                    </span>
                    <span className="mt-1.5 font-sans text-[8px] sm:text-[9px] tracking-[0.26em] uppercase text-[#B08B4F]">
                      THANKFUL, GRATEFUL AND BLESSED
                    </span>
                    <span className="mt-1 font-serif text-base sm:text-xl tracking-[0.1em] text-[#514536]">
                      YOU ARE INVITED
                    </span>
                  </motion.div>

                  {/* Envelope Front Pocket Folds */}
                  <svg
                    viewBox="0 0 440 300"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full z-20"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="envLeftFold" x1="0%" y1="0%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="#F5F0E7" />
                        <stop offset="100%" stopColor="#EFE7D9" />
                      </linearGradient>
                      <linearGradient id="envRightFold" x1="100%" y1="0%" x2="0%" y2="50%">
                        <stop offset="0%" stopColor="#F6F1E8" />
                        <stop offset="100%" stopColor="#EFE7D9" />
                      </linearGradient>
                      <linearGradient id="envBottomFold" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#FAF7F0" />
                        <stop offset="100%" stopColor="#F1E9DC" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 220,158 0,300" fill="url(#envLeftFold)" />
                    <polygon points="440,0 220,158 440,300" fill="url(#envRightFold)" />
                    <polygon points="0,300 220,142 440,300" fill="url(#envBottomFold)" />
                    <path d="M0 300 L220 142 L440 300" stroke="#D4B477" strokeOpacity="0.55" strokeWidth="1" fill="none" />
                    <path d="M0 0 L195 140" stroke="#D4B477" strokeOpacity="0.32" strokeWidth="0.9" fill="none" />
                    <path d="M440 0 L245 140" stroke="#D4B477" strokeOpacity="0.32" strokeWidth="0.9" fill="none" />
                    {/* Crisp left, bottom, and right outer envelope edges (top stays open for emerging card) */}
                    <polyline
                      points="0.5,0 0.5,299.5 439.5,299.5 439.5,0"
                      stroke="#D4B477"
                      strokeOpacity="0.65"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>

                  {/* 3D Animated Top Envelope Flap */}
                  <motion.div
                    initial={false}
                    animate={{
                      rotateX: isOpeningOrOpen ? -176 : 0,
                    }}
                    transition={{
                      duration: 0.72,
                      delay: stage === 'opening' ? 0.08 : 0,
                      ease: easeLuxury,
                    }}
                    style={{
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                      zIndex: stage === 'opening' ? 8 : 30,
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
                  >
                    <svg
                      viewBox="0 0 440 174"
                      preserveAspectRatio="none"
                      className="w-full h-full drop-shadow-[0_6px_12px_rgba(81,69,54,0.09)]"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="envTopFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                          <stop offset="0%" stopColor="#FBF8F1" />
                          <stop offset="100%" stopColor="#F2EADF" />
                        </linearGradient>
                      </defs>
                      <polygon
                        points="0,0 440,0 220,166"
                        fill="url(#envTopFlapGrad)"
                        stroke="#D4B477"
                        strokeOpacity="0.65"
                        strokeWidth="1"
                      />
                      <polyline
                        points="16,8 220,154 424,8"
                        fill="none"
                        stroke="#B08B4F"
                        strokeOpacity="0.36"
                        strokeWidth="0.85"
                      />
                    </svg>
                  </motion.div>

                  {/* Sculpted Champagne-Gold 50 Wax Seal */}
                  <motion.div
                    initial={false}
                    animate={
                      isOpeningOrOpen
                        ? { opacity: 0, scale: 0.82, y: 10 }
                        : { opacity: 1, scale: 1, y: 0 }
                    }
                    whileHover={stage === 'sealed' ? { scale: 1.05 } : undefined}
                    whileTap={stage === 'sealed' ? { scale: 0.96 } : undefined}
                    transition={{ duration: 0.36, ease: easeLuxury }}
                    className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40"
                  >
                    <WaxSealFifty />
                  </motion.div>
                </button>
              </div>

              {/* Refined TAP TO OPEN Prompt */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.34, ease: easeLuxury }}
                className="mt-7 sm:mt-9 flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  className="group inline-flex flex-col items-center justify-center min-h-[48px] px-7 py-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F0]"
                >
                  <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.32em] uppercase text-[#514536] group-hover:text-[#B08B4F] transition-colors duration-200">
                    TAP TO OPEN
                  </span>
                  <span className="mt-2 h-px w-20 bg-gradient-to-r from-transparent via-[#B08B4F] to-transparent transition-all duration-300 group-hover:w-28" />
                </button>
                <p className="mt-1 font-serif italic text-sm sm:text-base text-[#8B7B68]">
                  Tap the golden seal to unfold your invitation
                </p>
              </motion.div>
            </motion.div>
          ) : (
            /* STAGE 3: UNFOLDED LUXURY STATIONERY INVITATION CARD */
            <motion.div
              key="unfolded-card"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.85, ease: easeLuxury }}
              className="relative w-full bg-[#FAF7F0]/96 border border-[#D4B477]/70 px-6 py-10 sm:px-12 sm:py-13 shadow-[0_24px_64px_rgba(81,69,54,0.1)] text-center"
            >
              <div
                className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-[#B08B4F]/32"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Clean alpha-transparent watercolor floral crest */}
                <WatercolorFloral
                  variant="delicate-sprig"
                  delay={0.05}
                  className="w-40 sm:w-48 h-10 sm:h-12 mb-1"
                />

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.14, ease: easeLuxury }}
                >
                  <GoldenFifty variant="opening" className="scale-90 sm:scale-95 -my-2" />
                </motion.div>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.24, ease: easeLuxury }}
                  className="mt-2 font-sans text-[10px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#B08B4F]"
                >
                  THANKFUL, GRATEFUL AND BLESSED
                </motion.p>

                <motion.h1
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.34, ease: easeLuxury }}
                  className="mt-3 sm:mt-4 font-serif text-[2.3rem] sm:text-5xl md:text-[3.4rem] font-normal tracking-[0.11em] leading-[1.1] text-[#514536]"
                >
                  YOU ARE INVITED
                </motion.h1>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.7 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.44, ease: easeLuxury }}
                  className="w-full my-5 sm:my-6"
                >
                  <GoldDivider variant="diamond" />
                </motion.div>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.52, ease: easeLuxury }}
                  className="font-serif italic text-xl sm:text-2xl font-normal text-[#514536]/90 tracking-[0.015em]"
                >
                  To celebrate a beautiful milestone.
                </motion.p>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  className="mt-2 font-script text-3xl sm:text-4xl text-[#B08B4F]"
                >
                  Loren’s 50th
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.68, ease: easeLuxury }}
                  className="mt-7 sm:mt-8"
                >
                  <PrimaryButton onClick={onExploreInvitation} variant="gold">
                    <span>EXPLORE THE INVITATION</span>
                    <ChevronDown
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </PrimaryButton>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={handleReplayEnvelope}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.85 }}
                  className="mt-5 inline-flex items-center gap-1.5 min-h-[40px] px-3 font-sans text-[10px] font-normal tracking-[0.22em] uppercase text-[#8B7B68] hover:text-[#B08B4F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F]"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={1.6} aria-hidden="true" />
                  <span>Close Envelope</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
