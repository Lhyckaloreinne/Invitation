import type { ReactNode } from 'react';

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'gold' | 'outline';
  className?: string;
  ariaLabel?: string;
}

export function PrimaryButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'gold',
  className = '',
  ariaLabel,
}: PrimaryButtonProps) {
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 sm:px-10 py-3.5 font-sans text-xs sm:text-[13px] font-medium tracking-[0.22em] uppercase whitespace-nowrap transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F0] active:scale-[0.985]';

  const variantStyles =
    variant === 'gold'
      ? 'bg-[#B08B4F] text-[#FAF7F0] border border-[#9E7B42] shadow-[0_6px_22px_rgba(176,139,79,0.22)] hover:bg-[#9E7B42] hover:shadow-[0_10px_28px_rgba(176,139,79,0.3)]'
      : 'bg-[#FAF7F0]/80 text-[#514536] border border-[#B08B4F]/75 hover:bg-[#EDE3D3]/70 hover:border-[#B08B4F] shadow-[0_4px_16px_rgba(81,69,54,0.06)]';

  const content = (
    <>
      <span
        className="pointer-events-none absolute inset-[3px] border border-[#FAF7F0]/25 transition-opacity duration-200 group-hover:opacity-80"
        aria-hidden="true"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
}
