import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { EVENT_DETAILS } from '../../config/invitation';
import { GoldDivider } from '../shared/GoldDivider';
import { SectionHeading } from '../shared/SectionHeading';
import { WatercolorFloral } from '../shared/WatercolorFloral';

export function EventDetailsSection() {
  const prefersReducedMotion = useReducedMotion();
  const easeLuxury: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <section
      id="event-details"
      aria-label="Event Details — Date, Time, and Venue"
      className="relative w-full section-ivory-champagne py-24 sm:py-32 lg:py-36 px-5 sm:px-8 overflow-hidden"
    >
      {/* Graceful watercolor floral sprays framing opposite edges (visible softly on mobile & fuller on desktop) */}
      <WatercolorFloral
        variant="corner-spray"
        delay={0.14}
        className="absolute -top-4 -left-10 sm:-top-6 sm:-left-10 w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 opacity-85"
      />
      <WatercolorFloral
        variant="side-spray"
        flipX
        animateFloat
        delay={0.22}
        className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 w-48 lg:w-56 opacity-80"
      />
      <WatercolorFloral
        variant="corner-spray"
        rotate180
        delay={0.26}
        className="absolute -bottom-5 -right-10 sm:-bottom-6 sm:-right-8 w-44 h-44 sm:w-56 sm:h-56 lg:hidden opacity-85"
      />

      {/* Open Luxury Wedding Stationery Composition */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Clean alpha-transparent watercolor rose sprig crowning the heading */}
        <WatercolorFloral
          variant="delicate-sprig"
          className="w-44 sm:w-56 h-12 sm:h-14 mx-auto mb-3"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeLuxury }}
        >
          <SectionHeading
            eyebrow="THE CELEBRATION"
            title="JOIN US FOR A SPECIAL DAY"
            showDivider={false}
          />
          <p className="mt-4 font-serif italic text-lg sm:text-xl text-[#8B7B68] max-w-xl mx-auto">
            With full hearts, we invite you to share in the joy of Lorena’s golden milestone.
          </p>
        </motion.div>

        {/* Fine antique-gold stationery divider */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.14, ease: easeLuxury }}
          className="my-10 sm:my-12"
        >
          <GoldDivider variant="botanical" />
        </motion.div>

        {/* Formal Wedding-Suite Date, Time & Venue Typography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-0 items-stretch">
          {/* DATE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.18, ease: easeLuxury }}
            className="flex flex-col items-center justify-center md:px-6 md:border-r md:border-[#D4B477]/50"
          >
            <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#B08B4F]">
              DATE
            </span>
            <p className="mt-3 font-serif text-[1.7rem] sm:text-[1.9rem] font-normal tracking-[0.06em] text-[#514536] leading-snug">
              {EVENT_DETAILS.dateDisplay}
            </p>
            <span className="mt-1.5 font-serif italic text-base text-[#8B7B68]">
              {EVENT_DETAILS.dayOfWeek}
            </span>
          </motion.div>

          {/* Mobile divider */}
          <div className="md:hidden">
            <GoldDivider variant="hairline" />
          </div>

          {/* TIME */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.28, ease: easeLuxury }}
            className="flex flex-col items-center justify-center md:px-6 md:border-r md:border-[#D4B477]/50"
          >
            <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#B08B4F]">
              TIME
            </span>
            <p className="mt-3 font-serif text-[1.7rem] sm:text-[1.9rem] font-normal tracking-[0.06em] text-[#514536] leading-snug tabular-nums">
              {EVENT_DETAILS.timeDisplay}
            </p>
            <span className="mt-1.5 font-serif italic text-base text-[#8B7B68]">
              {EVENT_DETAILS.timeZoneLabel}
            </span>
          </motion.div>

          {/* Mobile divider */}
          <div className="md:hidden">
            <GoldDivider variant="hairline" />
          </div>

          {/* VENUE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.38, ease: easeLuxury }}
            className="flex flex-col items-center justify-center md:px-6"
          >
            <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#B08B4F]">
              VENUE
            </span>
            <p className="mt-3 font-serif text-[1.7rem] sm:text-[1.9rem] font-normal tracking-[0.02em] text-[#514536] leading-snug max-w-[260px]">
              {EVENT_DETAILS.venue}
            </p>
          </motion.div>
        </div>

        {/* Fine antique-gold hairline separator */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.65 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.42, ease: easeLuxury }}
          className="my-10 sm:my-12"
        >
          <GoldDivider variant="diamond" />
        </motion.div>

        {/* Refined Engraved-Stationery Location Link */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.48, ease: easeLuxury }}
          className="flex flex-col items-center"
        >
          <p className="font-serif italic text-base sm:text-lg text-[#8B7B68] mb-5">
            Directions to {EVENT_DETAILS.venue}
          </p>

          <a
            href={EVENT_DETAILS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View A.G. Private Pool and Pavilion location on Google Maps"
            className="group relative inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 sm:px-8 py-3 border-y border-[#D4B477]/80 text-[#514536] transition-all duration-300 hover:border-[#B08B4F] hover:text-[#B08B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF7F0] active:scale-[0.985]"
          >
            <MapPin
              className="w-4 h-4 text-[#B08B4F] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase whitespace-nowrap">
              VIEW LOCATION ON GOOGLE MAPS
            </span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[#B08B4F] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
