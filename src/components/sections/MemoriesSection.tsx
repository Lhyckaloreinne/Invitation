import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { MEMORIES_GALLERY, type MemoryPhoto } from '../../config/invitation';
import { PhotoLightbox } from '../shared/PhotoLightbox';
import { SectionHeading } from '../shared/SectionHeading';
import { WatercolorFloral } from '../shared/WatercolorFloral';

interface PortraitCardProps {
  photo: MemoryPhoto;
  index: number;
  onSelect: (index: number) => void;
  featured?: boolean;
}

function PortraitCard({ photo, index, onSelect, featured = false }: PortraitCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.78,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`View portrait ${photo.romanIndex}: ${photo.title}`}
        className="w-full text-left block bg-[#FAF7F0] p-2 sm:p-3 rounded-[3px] border border-[#D4B477]/65 shadow-[0_14px_34px_rgba(81,69,54,0.08)] transition-all duration-300 ease-out hover:border-[#B08B4F]/90 hover:shadow-[0_20px_44px_rgba(81,69,54,0.13)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F0]"
      >
        {/* Clean 4:5 portrait frame preserving full headroom */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#F5F0E7] border border-[#D4B477]/40">
          {!imgError ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-[#F5F0E7]">
              <span className="font-serif italic text-2xl gold-foil-text">
                {photo.romanIndex}
              </span>
              <span className="mt-1 font-sans text-[9px] tracking-[0.2em] uppercase text-[#8B7B68]">
                Lorena
              </span>
            </div>
          )}

          {/* Subtle tap-to-enlarge affordance */}
          <span
            className="absolute bottom-2 right-2 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FAF7F0]/88 border border-[#D4B477]/65 text-[#514536] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200"
            aria-hidden="true"
          >
            <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={1.6} />
          </span>
        </div>

        {/* Elegant celebrant portrait caption */}
        <div className="pt-2.5 pb-0.5 px-0.5 flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-[13px] sm:text-base font-normal text-[#514536] leading-snug truncate">
            {photo.title}
          </h3>
          <span className="font-serif italic text-xs sm:text-sm text-[#B08B4F] shrink-0">
            {photo.romanIndex}
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function MemoriesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const portraits = MEMORIES_GALLERY.slice(0, 3);
  const [photoOne, photoTwo, photoThree] = portraits;

  return (
    <section
      id="memories"
      aria-label="Moments and Memories Celebrant Portrait Gallery"
      className="relative w-full section-ivory-champagne py-22 sm:py-28 lg:py-32 px-4 sm:px-8 overflow-hidden"
    >
      {/* Delicate watercolor floral corners framing the portrait gallery */}
      <WatercolorFloral
        variant="corner-spray"
        delay={0.12}
        className="absolute -top-5 -left-10 sm:-top-6 sm:-left-8 w-44 h-44 sm:w-64 sm:h-64 lg:w-72 lg:h-72 opacity-90"
      />
      <WatercolorFloral
        variant="corner-spray"
        rotate180
        delay={0.22}
        className="absolute -bottom-5 -right-10 sm:-bottom-6 sm:-right-8 w-44 h-44 sm:w-64 sm:h-64 lg:w-72 lg:h-72 opacity-90"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <WatercolorFloral
            variant="delicate-sprig"
            className="w-36 sm:w-44 h-10 sm:h-12 mx-auto mb-2"
          />
          <SectionHeading
            scriptAccent="Five Decades of Memories"
            title="MOMENTS & MEMORIES"
            subtitle="A glimpse of the beautiful journey and cherished memories."
          />
        </motion.div>

        {/* Asymmetrical 3-Portrait Gallery: 2 stacked on left, 1 vertically centered on right */}
        <div className="relative mt-9 sm:mt-12 max-w-[390px] sm:max-w-[560px] md:max-w-[620px] mx-auto">
          {/* Subtle fine botanical side accents hugging outer desktop edges */}
          <WatercolorFloral
            variant="side-spray"
            delay={0.28}
            className="hidden lg:block absolute -left-32 top-1/2 -translate-y-1/2 w-32 opacity-80"
          />
          <WatercolorFloral
            variant="side-spray"
            flipX
            delay={0.32}
            className="hidden lg:block absolute -right-32 top-1/2 -translate-y-1/2 w-32 opacity-80"
          />

          <div className="grid grid-cols-2 items-center gap-3 sm:gap-5">
            {/* LEFT COLUMN: Two portraits of Lorena stacked vertically */}
            <div className="flex flex-col gap-3 sm:gap-5">
              {photoOne && (
                <PortraitCard photo={photoOne} index={0} onSelect={setSelectedIndex} />
              )}
              {photoTwo && (
                <PortraitCard photo={photoTwo} index={1} onSelect={setSelectedIndex} />
              )}
            </div>

            {/* RIGHT COLUMN: One portrait of Lorena vertically centered between the two left photos */}
            <div className="flex flex-col justify-center">
              {photoThree && (
                <PortraitCard
                  photo={photoThree}
                  index={2}
                  onSelect={setSelectedIndex}
                  featured
                />
              )}
            </div>
          </div>

          <p className="mt-5 text-center font-serif italic text-xs sm:text-sm text-[#8B7B68]">
            Tap any portrait to view closer
          </p>
        </div>
      </div>

      {/* Functional Lightbox Viewer for all three portraits */}
      <PhotoLightbox
        photos={portraits}
        activeIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNavigate={setSelectedIndex}
      />
    </section>
  );
}
