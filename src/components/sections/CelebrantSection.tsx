import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { CELEBRANT_PORTRAIT, EVENT_DETAILS } from '../../config/invitation';
import { GoldDivider } from '../shared/GoldDivider';
import { GoldenFifty } from '../shared/GoldenFifty';
import { WatercolorFloral } from '../shared/WatercolorFloral';

interface CelebrantSectionProps {
  revealKey: number;
}

export function CelebrantSection({ revealKey }: CelebrantSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const easeLuxury: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const hasPortraitImage = Boolean(CELEBRANT_PORTRAIT.src) && !imageError;

  return (
    <section
      id="celebrant"
      aria-label="Celebrant Reveal — Celebrating Lorena"
      className="relative w-full section-ivory-to-cream py-24 sm:py-32 lg:py-36 px-5 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-hairline" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px gold-hairline" aria-hidden="true" />

      {/* Subtle ambient side botanical accent on wide desktop screens */}
      <WatercolorFloral
        variant="side-spray"
        flipX
        delay={0.32}
        className="hidden xl:block absolute -right-6 bottom-12 w-48 opacity-65"
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Graceful Page 2 Header above the portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: easeLuxury }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.34em] uppercase text-[#B08B4F]">
            A GOLDEN MILESTONE
          </p>
          <p className="mt-1.5 font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal tracking-[0.1em] text-[#514536]">
            <span className="font-script text-[2.65rem] sm:text-[3.5rem] md:text-[3.9rem] tracking-normal text-[#B08B4F] mr-2">
              Loren
            </span>
            <span className="uppercase">Turns 50</span>
          </p>
          <div className="mt-4">
            <GoldDivider variant="diamond" />
          </div>
        </motion.div>

        <div
          key={revealKey}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center"
        >
          {/* Portrait Editorial Column with Rich Watercolor Floral Framing */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: easeLuxury }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[420px]">
              {/* Large watercolor vertical floral spray framing the left side of the portrait */}
              <WatercolorFloral
                variant="side-spray"
                animateFloat
                delay={0.14}
                className="absolute -left-14 sm:-left-20 -top-8 sm:-top-10 w-36 sm:w-48 opacity-95 z-0"
              />

              {/* Lush mirrored corner rose spray draping gently behind the top-right border */}
              <WatercolorFloral
                variant="corner-spray"
                flipX
                delay={0.24}
                className="absolute -right-12 sm:-right-16 -top-12 sm:-top-14 w-36 h-36 sm:w-48 sm:h-48 opacity-95 z-0"
              />

              {/* Romantic watercolor floral bouquet embracing the lower-left corner */}
              <WatercolorFloral
                variant="bouquet-editorial"
                animateFloat
                delay={0.34}
                className="absolute -left-10 sm:-left-14 -bottom-10 sm:-bottom-12 w-32 sm:w-44 opacity-95 z-20"
              />

              {/* Offset fine antique-gold stationery hairline */}
              <div
                className="pointer-events-none absolute -inset-2.5 sm:-inset-3.5 border border-[#D4B477]/70 z-10"
                aria-hidden="true"
              />

              {/* Primary 4:5 Portrait Container matching photo proportions with zero head cropping */}
              <div className="relative z-10 w-full bg-[#FAF7F0] p-3 sm:p-4 border border-[#B08B4F]/55 shadow-[0_24px_58px_rgba(81,69,54,0.12)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F0E7] border border-[#D4B477]/45">
                  {hasPortraitImage ? (
                    <img
                      src={CELEBRANT_PORTRAIT.src}
                      alt={CELEBRANT_PORTRAIT.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      style={{ objectPosition: CELEBRANT_PORTRAIT.objectPosition ?? 'center top' }}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="relative w-full h-full flex flex-col items-center justify-center px-6 text-center paper-texture">
                      <p className="font-script text-4xl text-[#B08B4F]">Lorena</p>
                      <p className="mt-1 font-sans text-[10px] tracking-[0.26em] uppercase text-[#8B7B68]">
                        Celebrant Portrait
                      </p>
                    </div>
                  )}

                  {/* Subtle warm editorial vignette softening edges */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#514536]/18 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Understated replaceable portrait caption inside the mat margin */}
                {CELEBRANT_PORTRAIT.isTemporaryPlaceholder && (
                  <p className="pt-3 pb-0.5 text-center font-serif italic text-xs sm:text-sm text-[#8B7B68]">
                    Featured Portrait · Loren’s Golden 50th
                  </p>
                )}
              </div>

              {/* Refined wax-seal-inspired Golden 50 emblem */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.34, ease: easeLuxury }}
                className="absolute -bottom-7 -right-4 sm:-bottom-8 sm:-right-7 z-30"
              >
                <GoldenFifty variant="seal" />
              </motion.div>
            </div>
          </motion.div>

          {/* Editorial Celebrant Calligraphy Column */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left pt-6 lg:pt-0 relative z-10">
            {/* Prominent Golden 50 motif */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.14, ease: easeLuxury }}
              className="mb-1 sm:mb-2 lg:-ml-3"
            >
              <GoldenFifty variant="celebrant" />
            </motion.div>

            {/* Small heading */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.26, ease: easeLuxury }}
              className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.34em] uppercase text-[#B08B4F]"
            >
              CELEBRATING
            </motion.p>

            {/* Celebrant's Name in Elegant Calligraphy Script */}
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.36, ease: easeLuxury }}
              className="mt-2 font-script text-[4.5rem] sm:text-[5.75rem] md:text-[6.35rem] font-normal leading-[1.02] text-[#514536] pr-2"
            >
              Loren
            </motion.h2>

            {/* Subtle editorial milestone sub-caption */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.44, ease: easeLuxury }}
              className="mt-1 font-serif italic text-xl sm:text-2xl text-[#8B7B68] tracking-[0.03em]"
            >
              A Decades of Grace and Blessings
            </motion.p>

            {/* Enhanced Luxury Stationery Event Details Card */}
            <motion.div
              id="event-details"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: 0.5, ease: easeLuxury }}
              className="relative mt-7 w-full max-w-md bg-[#FAF7F0]/92 border border-[#D4B477]/75 px-5 py-7 sm:px-8 sm:py-8 shadow-[0_16px_44px_rgba(81,69,54,0.08)] text-center"
            >
              {/* Fine inset double-hairline stationery border */}
              <div
                className="pointer-events-none absolute inset-2 border border-[#B08B4F]/30"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Delicate watercolor botanical sprig crest */}
                <WatercolorFloral
                  variant="delicate-sprig"
                  className="w-32 sm:w-36 h-8 sm:h-9 mb-2 opacity-95"
                />

                <p className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#B08B4F]">
                  THE CELEBRATION
                </p>

                {/* Date & Time Classic Stationery Lockup (clean single-line date, no awkward wrapping) */}
                <div className="mt-5 w-full flex flex-col items-center">
                  <span className="font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-[#8B7B68]">
                    {EVENT_DETAILS.dayOfWeek}
                  </span>
                  <p className="mt-1.5 font-serif text-[1.45rem] min-[390px]:text-[1.6rem] sm:text-[1.85rem] font-normal tracking-[0.05em] sm:tracking-[0.06em] text-[#514536] leading-tight whitespace-nowrap">
                    {EVENT_DETAILS.dateDisplay}
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-2.5 text-[#514536]">
                    <span className="font-serif text-xl sm:text-[1.35rem] font-normal tracking-[0.04em] tabular-nums">
                      {EVENT_DETAILS.timeDisplay}
                    </span>
                    <span className="w-1 h-1 rotate-45 bg-[#B08B4F]" aria-hidden="true" />
                    <span className="font-serif italic text-base sm:text-lg text-[#8B7B68]">
                      {EVENT_DETAILS.timeZoneLabel}
                    </span>
                  </div>
                </div>

                {/* Fine gold divider */}
                <div className="my-5 w-full max-w-[180px]">
                  <GoldDivider variant="diamond" />
                </div>

                {/* Venue */}
                <div className="flex flex-col items-center">
                  <span className="font-sans text-[9.5px] sm:text-[10px] font-medium tracking-[0.28em] uppercase text-[#B08B4F]">
                    VENUE
                  </span>
                  <p className="mt-1.5 font-serif text-[1.35rem] sm:text-[1.55rem] font-normal tracking-[0.02em] text-[#514536] leading-snug">
                    {EVENT_DETAILS.venue}
                  </p>
                  <p className="mt-1 font-serif italic text-[0.95rem] sm:text-[1.05rem] tracking-[0.02em] text-[#8B7B68] leading-snug">
                    {EVENT_DETAILS.venueAddress}
                  </p>
                </div>

                {/* Clearly Recognizable Luxury Gold Google Maps Button */}
                <div className="mt-6 w-full">
                  <a
                    href={EVENT_DETAILS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View A.G. Private Pool and Pavilion location on Google Maps"
                    className="group relative w-full inline-flex items-center justify-center gap-2 sm:gap-2.5 min-h-[50px] px-3.5 sm:px-5 py-3.5 bg-[#B08B4F] text-[#FAF7F0] border border-[#9A763D] shadow-[0_8px_24px_rgba(176,139,79,0.28)] transition-all duration-200 hover:bg-[#9C783F] hover:shadow-[0_12px_28px_rgba(176,139,79,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F0] active:scale-[0.985]"
                  >
                    <span
                      className="pointer-events-none absolute inset-[3px] border border-[#FAF7F0]/30 transition-opacity duration-200 group-hover:opacity-85"
                      aria-hidden="true"
                    />
                    <MapPin
                      className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FAF7F0] shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span className="relative z-10 font-sans text-[9.5px] min-[390px]:text-[10.5px] sm:text-xs font-medium tracking-[0.12em] min-[390px]:tracking-[0.15em] sm:tracking-[0.2em] uppercase whitespace-nowrap">
                      VIEW LOCATION ON GOOGLE MAPS
                    </span>
                    <ArrowUpRight
                      className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FAF7F0]/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
