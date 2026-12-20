import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FLORAL_ASSETS } from '../../config/invitation';

export type WatercolorFloralVariant =
  | 'top-canopy'
  | 'bottom-bouquet'
  | 'corner-spray'
  | 'side-spray'
  | 'delicate-sprig'
  | 'bouquet-editorial';

interface WatercolorFloralProps {
  variant: WatercolorFloralVariant;
  className?: string;
  imgClassName?: string;
  animateFloat?: boolean;
  delay?: number;
  flipX?: boolean;
  flipY?: boolean;
  rotate180?: boolean;
  priority?: boolean;
}

const VARIANT_SRC: Record<WatercolorFloralVariant, string> = {
  'top-canopy': FLORAL_ASSETS.topCanopy,
  'bottom-bouquet': FLORAL_ASSETS.bottomBouquet,
  'corner-spray': FLORAL_ASSETS.cornerSpray,
  'side-spray': FLORAL_ASSETS.sideSpray,
  'delicate-sprig': FLORAL_ASSETS.delicateSprig,
  'bouquet-editorial': FLORAL_ASSETS.bouquetEditorial,
};

/**
 * Renders true alpha-transparent PNG watercolor floral compositions
 * so decorations paint naturally onto ivory, cream, and beige stationery
 * with zero white rectangular backgrounds even during Framer Motion animations.
 */
export function WatercolorFloral({
  variant,
  className = '',
  imgClassName = '',
  animateFloat = false,
  delay = 0,
  flipX = false,
  flipY = false,
  rotate180 = false,
  priority = false,
}: WatercolorFloralProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return null;
  }

  const transformClasses = [
    flipX ? '-scale-x-100' : '',
    flipY ? '-scale-y-100' : '',
    rotate180 ? 'rotate-180' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.div
        animate={
          animateFloat && !prefersReducedMotion
            ? { y: [0, -4.5, 0], rotate: [0, 0.35, 0] }
            : undefined
        }
        transition={
          animateFloat && !prefersReducedMotion
            ? { duration: 8.5, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className="w-full h-full"
      >
        <img
          src={VARIANT_SRC[variant]}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-contain watercolor-floral-png ${transformClasses} ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
