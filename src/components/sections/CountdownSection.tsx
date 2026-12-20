import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EVENT_DETAILS } from '../../config/invitation';
import { CountdownUnit } from '../shared/CountdownUnit';
import { WatercolorFloral } from '../shared/WatercolorFloral';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

const TARGET_TIMESTAMP_MS = new Date(EVENT_DETAILS.targetIsoTimestamp).getTime();

function computeTimeRemaining(nowMs: number): TimeRemaining {
  const diffMs = Math.max(0, TARGET_TIMESTAMP_MS - nowMs);

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

export function CountdownSection() {
  const prefersReducedMotion = useReducedMotion();
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeTimeRemaining(Date.now())
  );

  useEffect(() => {
    const update = () => setRemaining(computeTimeRemaining(Date.now()));
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const easeLuxury: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <section
      id="countdown"
      aria-label="Live Countdown to the Celebration"
      className="relative w-full section-cream-to-beige py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-hairline" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px gold-hairline" aria-hidden="true" />

      {/* Graceful opposite-side watercolor floral sprays outside the countdown numerals */}
      <WatercolorFloral
        variant="side-spray"
        animateFloat
        delay={0.14}
        className="absolute -left-14 sm:-left-10 md:-left-4 top-1/2 -translate-y-1/2 w-32 sm:w-44 md:w-52 opacity-75 sm:opacity-85"
      />
      <WatercolorFloral
        variant="side-spray"
        flipX
        animateFloat
        delay={0.22}
        className="absolute -right-14 sm:-right-10 md:-right-4 top-1/2 -translate-y-1/2 w-32 sm:w-44 md:w-52 opacity-75 sm:opacity-85"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeLuxury }}
          className="text-center flex flex-col items-center"
        >
          <p className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.3em] uppercase text-[#B08B4F] mb-2">
            COUNTING DOWN TO THE CELEBRATION
          </p>
          <h2 className="font-script text-[2.75rem] sm:text-[3.5rem] font-normal text-[#B08B4F]/95 leading-tight">
            Save the Date
          </h2>
        </motion.div>

        {/* Airy Open Editorial Countdown Band framed with fine gold rules */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.16, ease: easeLuxury }}
          className="mt-10 sm:mt-14 py-8 sm:py-10 border-y border-[#D4B477]/65 bg-[#FAF7F0]/65 backdrop-blur-[1px]"
        >
          {remaining.isComplete ? (
            <div className="py-6 text-center" role="status" aria-live="polite">
              <p className="font-serif text-3xl sm:text-5xl font-normal tracking-[0.08em] gold-foil-text">
                THE CELEBRATION BEGINS!
              </p>
              <p className="mt-3 font-serif italic text-lg sm:text-xl text-[#8B7B68]">
                Welcome to Lorena’s Golden 50th Birthday.
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-4 items-center"
              aria-label={`${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, and ${remaining.seconds} seconds remaining`}
            >
              <CountdownUnit value={remaining.days} label="DAYS" showRightDivider />
              <CountdownUnit value={remaining.hours} label="HOURS" showRightDivider />
              <CountdownUnit value={remaining.minutes} label="MINUTES" showRightDivider />
              <CountdownUnit value={remaining.seconds} label="SECONDS" />
            </div>
          )}
        </motion.div>

        {/* Quiet date reference & clean transparent watercolor rose sprig */}
        <div className="mt-8 flex flex-col items-center text-center">
          <p className="font-sans text-[10px] sm:text-[11px] font-normal tracking-[0.26em] uppercase text-[#8B7B68]">
            {EVENT_DETAILS.dateDisplay} · {EVENT_DETAILS.timeDisplay} {EVENT_DETAILS.timeZoneLabel}
          </p>
          <WatercolorFloral
            variant="delicate-sprig"
            delay={0.22}
            className="mt-4 w-40 sm:w-48 h-10 sm:h-12 opacity-95"
          />
        </div>
      </div>
    </section>
  );
}
