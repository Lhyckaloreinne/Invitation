import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MemoryPhoto } from '../../config/invitation';

interface PhotoLightboxProps {
  photos: MemoryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({ photos, activeIndex, onClose, onNavigate }: PhotoLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const currentPhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % photos.length);
  };

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Memory ${currentPhoto.romanIndex}: ${currentPhoto.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E261D]/90 backdrop-blur-sm p-4 sm:p-8"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF7F0]/15 border border-[#E8D5AD]/45 text-[#FAF7F0] hover:bg-[#FAF7F0]/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AD]"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Desktop Previous button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photograph"
            className="hidden sm:flex fixed left-6 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full bg-[#FAF7F0]/15 border border-[#E8D5AD]/40 text-[#FAF7F0] hover:bg-[#FAF7F0]/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AD]"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
          </button>

          {/* Desktop Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photograph"
            className="hidden sm:flex fixed right-6 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full bg-[#FAF7F0]/15 border border-[#E8D5AD]/40 text-[#FAF7F0] hover:bg-[#FAF7F0]/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5AD]"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
          </button>

          {/* Lightbox Archival Print Card */}
          <motion.div
            key={currentPhoto.id}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FAF7F0] border border-[#D4B477]/70 p-3 sm:p-5 shadow-[0_24px_64px_rgba(0,0,0,0.48)]"
          >
            <div className="relative aspect-[4/5] max-h-[64vh] mx-auto overflow-hidden bg-[#F5F0E7] border border-[#D4B477]/40">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Caption & Mobile Navigation Controls */}
            <div className="pt-4 pb-1 px-1 flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#B08B4F]">
                    Portrait {currentPhoto.romanIndex} · {activeIndex + 1} of {photos.length}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#514536] mt-0.5">
                    {currentPhoto.title}
                  </h3>
                  <p className="font-serif italic text-sm sm:text-base text-[#8B7B68] mt-0.5">
                    {currentPhoto.caption}
                  </p>
                </div>
              </div>

              {/* Mobile Prev / Next controls */}
              <div className="flex sm:hidden items-center justify-between pt-2 border-t border-[#D4B477]/40">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 font-sans text-xs tracking-[0.18em] uppercase text-[#514536] hover:text-[#B08B4F] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 font-sans text-xs tracking-[0.18em] uppercase text-[#514536] hover:text-[#B08B4F] cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
