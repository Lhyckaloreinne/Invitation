import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { GoldDivider } from '../shared/GoldDivider';
import { GoldenFifty } from '../shared/GoldenFifty';
import { WatercolorFloral } from '../shared/WatercolorFloral';

export function ClosingSection() {
  const prefersReducedMotion = useReducedMotion();
  const easeLuxury: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const handleReturnTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="closing"
      aria-label="Closing Message"
      className="relative w-full section-closing-suite pt-24 pb-44 sm:pt-32 sm:pb-56 lg:pb-64 px-5 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-hairline" aria-hidden="true" />

      {/* Graceful side floral accents framing the closing stationery spread on wider viewports */}
      <WatercolorFloral
        variant="side-spray"
        delay={0.2}
        className="hidden md:block absolute -left-8 top-24 w-48 lg:w-56 opacity-80"
      />
      <WatercolorFloral
        variant="side-spray"
        flipX
        delay={0.26}
        className="hidden md:block absolute -right-8 top-24 w-48 lg:w-56 opacity-80"
      />

      {/* Full romantic watercolor floral bouquet meadow blooming along the entire bottom edge */}
      <WatercolorFloral
        variant="bottom-bouquet"
        animateFloat
        delay={0.18}
        className="absolute -bottom-2 sm:-bottom-3 left-1/2 -translate-x-1/2 w-[124%] max-w-[940px] sm:w-[96%] md:w-[88%] opacity-95"
      />

      {/* Open Luxury Stationery Finale Composition */}
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center">
        {/* Hand-tied ivory rose & champagne peony centerpiece bouquet */}
        <WatercolorFloral
          variant="bouquet-editorial"
          animateFloat
          delay={0.08}
          className="w-44 sm:w-56 h-auto mb-3"
        />

        {/* Subtle Golden 50 signature visual */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.12, ease: easeLuxury }}
          className="mb-3"
        >
          <GoldenFifty variant="closing" className="scale-90 sm:scale-100" />
        </motion.div>

        {/* Main closing message */}
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.2, ease: easeLuxury }}
          className="font-serif text-2xl sm:text-4xl md:text-[2.65rem] font-normal tracking-[0.08em] leading-[1.3] text-[#514536]"
        >
          THANK YOU FOR BEING PART OF THIS SPECIAL MILESTONE.
        </motion.h2>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.65 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.28, ease: easeLuxury }}
          className="my-7 sm:my-8 w-full"
        >
          <GoldDivider variant="botanical" />
        </motion.div>

        {/* Supporting message */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.36, ease: easeLuxury }}
          className="font-sans text-xs sm:text-sm font-medium tracking-[0.32em] uppercase text-[#B08B4F]"
        >
          SEE YOU THERE!
        </motion.p>

        {/* Personal wedding-stationery calligraphy signature */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.44, ease: easeLuxury }}
          className="mt-7 sm:mt-8 flex flex-col items-center"
        >
          <p className="font-sans text-[10px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#8B7B68]">
            WITH LOVE,
          </p>
          <p className="mt-1 font-script text-[3.5rem] sm:text-[4.5rem] text-[#514536] leading-tight">
            Lorena.
          </p>
          <span className="sr-only">WITH LOVE, LORENA.</span>
        </motion.div>

        {/* Quiet return-to-top stationery link */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.56 }}
          className="mt-6"
        >
          <button
            type="button"
            onClick={handleReturnTop}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-[#B08B4F] hover:text-[#514536] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F]"
          >
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
