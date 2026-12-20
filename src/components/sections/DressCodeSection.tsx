import { motion, useReducedMotion } from 'framer-motion';
import { DRESS_CODE_SWATCHES } from '../../config/invitation';
import { GoldDivider } from '../shared/GoldDivider';
import { SectionHeading } from '../shared/SectionHeading';
import { WatercolorFloral } from '../shared/WatercolorFloral';

export function DressCodeSection() {
  const prefersReducedMotion = useReducedMotion();
  const easeLuxury: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <section
      id="dress-code"
      aria-label="Dress Code"
      className="relative w-full section-beige-to-ivory py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-hairline" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px gold-hairline" aria-hidden="true" />

      {/* Delicate watercolor floral details framing the dress code section */}
      <WatercolorFloral
        variant="corner-spray"
        flipX
        delay={0.14}
        className="absolute -top-5 -right-10 sm:-top-6 sm:-right-8 w-44 h-44 sm:w-64 sm:h-64 opacity-85"
      />
      <WatercolorFloral
        variant="side-spray"
        animateFloat
        delay={0.24}
        className="hidden lg:block absolute -left-8 top-1/2 -translate-y-1/2 w-48 opacity-75"
      />
      <WatercolorFloral
        variant="corner-spray"
        flipY
        delay={0.28}
        className="absolute -bottom-5 -left-10 sm:-bottom-6 sm:-left-8 w-44 h-44 sm:w-60 sm:h-60 opacity-85"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeLuxury }}
          className="text-center max-w-2xl mx-auto"
        >
          <WatercolorFloral
            variant="delicate-sprig"
            className="w-40 sm:w-48 h-10 sm:h-12 mx-auto mb-2"
          />

          <SectionHeading
            eyebrow="THE DRESS CODE"
            title="DRESS TO CELEBRATE"
            showDivider={false}
          />

          <p className="mt-5 font-serif text-xl sm:text-2xl md:text-[1.9rem] font-normal tracking-[0.14em] text-[#9A7439]">
            CHAMPAGNE, BEIGE &amp; EARTH TONES
          </p>

          <div className="my-5">
            <GoldDivider variant="botanical" />
          </div>

          <p className="font-serif italic text-lg sm:text-xl text-[#514536]/85">
            Celebrate in your most elegant garden-inspired attire.
          </p>
        </motion.div>

        {/* Wedding Palette Swatch Ribbon with Gradual Staggered Appearance */}
        <div
          className="relative mt-11 sm:mt-14 max-w-2xl mx-auto"
          aria-label="Coordinated dress code color palette"
        >
          <div
            className="hidden sm:block pointer-events-none absolute left-10 right-10 top-6 h-px bg-gradient-to-r from-transparent via-[#D4B477]/75 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-3 sm:grid-cols-6 gap-y-6 gap-x-3 justify-items-center">
            {DRESS_CODE_SWATCHES.map((swatch, idx) => (
              <motion.div
                key={swatch.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.06 * idx, ease: easeLuxury }}
                className="flex flex-col items-center"
              >
                <span
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full ring-2 ring-[#FAF7F0] shadow-[0_6px_16px_rgba(81,69,54,0.14)]"
                  style={{
                    backgroundColor: swatch.hex,
                    boxShadow: `inset 0 0 0 1px ${swatch.borderHex}, 0 6px 16px rgba(81, 69, 54, 0.12)`,
                  }}
                  aria-hidden="true"
                />
                <span className="mt-3 font-sans text-[10px] sm:text-[11px] font-normal tracking-[0.14em] uppercase text-[#514536]/85 text-center">
                  {swatch.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
