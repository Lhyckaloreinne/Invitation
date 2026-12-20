import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface CountdownUnitProps {
  value: number;
  label: string;
  showRightDivider?: boolean;
}

export function CountdownUnit({ value, label, showRightDivider = false }: CountdownUnitProps) {
  const prefersReducedMotion = useReducedMotion();
  const formatted = String(Math.max(0, value)).padStart(2, '0');

  return (
    <div className="relative flex flex-col items-center justify-center py-2 sm:py-5 px-1 sm:px-6 min-w-0">
      <div className="relative h-10 sm:h-16 md:h-20 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={prefersReducedMotion ? false : { opacity: 0.35, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[1.95rem] sm:text-5xl md:text-[4rem] font-normal leading-none tracking-[0.02em] gold-foil-text tabular-nums select-none"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      <span className="mt-2 sm:mt-3 font-sans text-[8.5px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.24em] uppercase text-[#514536]/80 whitespace-nowrap">
        {label}
      </span>

      {showRightDivider && (
        <span
          className="block absolute right-0 top-1/2 -translate-y-1/2 h-9 sm:h-14 w-px bg-gradient-to-b from-transparent via-[#D4B477]/70 to-transparent"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
