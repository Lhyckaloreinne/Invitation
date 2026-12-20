import { GoldDivider } from './GoldDivider';

interface SectionHeadingProps {
  eyebrow?: string;
  scriptAccent?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  showDivider?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  scriptAccent,
  title,
  subtitle,
  align = 'center',
  showDivider = true,
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.3em] uppercase text-[#B08B4F] mb-2.5">
          {eyebrow}
        </p>
      )}
      {scriptAccent && (
        <p className="font-script text-3xl sm:text-4xl text-[#B08B4F]/90 mb-1 leading-tight">
          {scriptAccent}
        </p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.85rem] font-normal tracking-[0.07em] leading-[1.15] text-[#514536]">
        {title}
      </h2>
      {showDivider && (
        <div className={`mt-5 w-full ${align === 'left' ? 'max-w-[160px]' : ''}`}>
          {align === 'center' ? (
            <GoldDivider variant="diamond" />
          ) : (
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <span className="w-1.5 h-1.5 rotate-45 border border-[#B08B4F] bg-[#E8D5AD]/60 shrink-0" />
              <span className="h-px flex-1 bg-gradient-to-r from-[#B08B4F]/80 to-transparent" />
            </div>
          )}
        </div>
      )}
      {subtitle && (
        <p
          className={`mt-4 font-sans text-sm sm:text-[15px] font-light leading-relaxed text-[#8B7B68] ${
            align === 'center' ? 'max-w-lg mx-auto' : 'max-w-md'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
