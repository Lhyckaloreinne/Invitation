interface GoldDividerProps {
  variant?: 'hairline' | 'botanical' | 'diamond';
  className?: string;
}

export function GoldDivider({ variant = 'diamond', className = '' }: GoldDividerProps) {
  if (variant === 'hairline') {
    return (
      <div className={`w-full max-w-xs mx-auto ${className}`} aria-hidden="true">
        <div className="h-px w-full gold-hairline" />
      </div>
    );
  }

  if (variant === 'botanical') {
    return (
      <div className={`flex items-center justify-center gap-3 w-full max-w-sm mx-auto ${className}`} aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4B477]/65 to-[#B08B4F]/80" />
        <svg viewBox="0 0 44 16" className="w-11 h-4 shrink-0" fill="none">
          <path
            d="M16 8C11 4 6 4 3 6C6 9 11 10 16 8Z"
            stroke="#B08B4F"
            strokeWidth="0.8"
            fill="#E8D5AD"
            fillOpacity="0.3"
          />
          <path
            d="M28 8C33 4 38 4 41 6C38 9 33 10 28 8Z"
            stroke="#B08B4F"
            strokeWidth="0.8"
            fill="#E8D5AD"
            fillOpacity="0.3"
          />
          <polygon points="22,4 25.5,8 22,12 18.5,8" stroke="#B08B4F" strokeWidth="0.85" fill="#D4B477" fillOpacity="0.35" />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4B477]/65 to-[#B08B4F]/80" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-[220px] mx-auto ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4B477]/85" />
      <span className="w-1.5 h-1.5 rotate-45 border border-[#B08B4F] bg-[#E8D5AD]/50 shrink-0" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4B477]/85" />
    </div>
  );
}
