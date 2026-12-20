import { useId } from 'react';

interface GoldenFiftyProps {
  variant?: 'opening' | 'celebrant' | 'seal' | 'closing';
  className?: string;
}

/**
 * Signature visual motif: THE GOLDEN 50.
 * Rendered as a crisp foil-embossed serif emblem with champagne-gold specular gradient
 * and delicate letterpress highlight/shadow depth.
 */
export function GoldenFifty({ variant = 'opening', className = '' }: GoldenFiftyProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `goldFoil-${uid}`;
  const ringGradId = `goldRing-${uid}`;
  const shadowId = `goldEmboss-${uid}`;

  if (variant === 'seal') {
    return (
      <div
        className={`relative inline-flex items-center justify-center select-none ${className}`}
        aria-label="50"
      >
        <svg
          viewBox="0 0 120 120"
          className="w-20 h-20 sm:w-24 sm:h-24 overflow-visible"
          role="img"
          aria-label="Golden 50 emblem"
        >
          <defs>
            <linearGradient id={gradId} x1="12%" y1="8%" x2="88%" y2="92%">
              <stop offset="0%" stopColor="#9A763B" />
              <stop offset="28%" stopColor="#D4B477" />
              <stop offset="50%" stopColor="#EFE0BE" />
              <stop offset="72%" stopColor="#B89254" />
              <stop offset="100%" stopColor="#8A6832" />
            </linearGradient>
            <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4B477" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#B08B4F" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E8D5AD" stopOpacity="0.95" />
            </linearGradient>
            <filter id={shadowId} x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="1.2" stdDeviation="1.1" floodColor="#514536" floodOpacity="0.16" />
            </filter>
          </defs>

          {/* Outer wax-seal-inspired organic double circle */}
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="#FAF7F0"
            fillOpacity="0.92"
            stroke={`url(#${ringGradId})`}
            strokeWidth="1.25"
          />
          <circle
            cx="60"
            cy="60"
            r="47"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth="0.7"
            strokeDasharray="1.5 3"
          />
          {/* Top & bottom delicate cardinal diamonds */}
          <polygon points="60,3 62.5,6 60,9 57.5,6" fill="#B08B4F" />
          <polygon points="60,111 62.5,114 60,117 57.5,114" fill="#B08B4F" />

          <text
            x="60"
            y="74"
            textAnchor="middle"
            fill={`url(#${gradId})`}
            filter={`url(#${shadowId})`}
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '46px',
              fontWeight: 500,
              letterSpacing: '-0.03em',
            }}
          >
            50
          </text>
        </svg>
      </div>
    );
  }

  const sizeMap = {
    opening: {
      viewBox: '0 0 260 170',
      svgClass: 'w-44 sm:w-56 md:w-64 h-auto',
      fontSize: '138px',
      y: '132',
    },
    celebrant: {
      viewBox: '0 0 280 185',
      svgClass: 'w-40 sm:w-52 md:w-64 h-auto',
      fontSize: '154px',
      y: '144',
    },
    closing: {
      viewBox: '0 0 280 185',
      svgClass: 'w-44 sm:w-56 md:w-64 h-auto',
      fontSize: '148px',
      y: '140',
    },
  } as const;

  const config = sizeMap[variant];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-label="50"
    >
      <svg
        viewBox={config.viewBox}
        className={`${config.svgClass} overflow-visible`}
        role="img"
        aria-label="Golden 50"
      >
        <defs>
          {/* Multi-stop champagne metallic foil sheen */}
          <linearGradient id={gradId} x1="8%" y1="6%" x2="92%" y2="94%">
            <stop offset="0%" stopColor="#8E6A34" />
            <stop offset="22%" stopColor="#C9A566" />
            <stop offset="42%" stopColor="#F1E2BF" />
            <stop offset="56%" stopColor="#D4B477" />
            <stop offset="78%" stopColor="#A68044" />
            <stop offset="100%" stopColor="#DEC28B" />
          </linearGradient>

          <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF7F0" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#B08B4F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#514536" stopOpacity="0.18" />
          </linearGradient>

          <filter id={shadowId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#514536" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Subtle luminous backing halo for closing and opening */}
        {(variant === 'opening' || variant === 'closing') && (
          <ellipse
            cx={variant === 'opening' ? 130 : 140}
            cy={variant === 'opening' ? 88 : 96}
            rx="84"
            ry="58"
            fill="#E8D5AD"
            fillOpacity="0.22"
          />
        )}

        {/* Fine offset hairline stroke echo for subtle embossed letterpress feel */}
        <text
          x={variant === 'opening' ? 131.5 : 141.5}
          y={Number(config.y) + 1.5}
          textAnchor="middle"
          fill="none"
          stroke={`url(#${ringGradId})`}
          strokeWidth="0.9"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: config.fontSize,
            fontWeight: 500,
            letterSpacing: '-0.04em',
          }}
        >
          50
        </text>

        {/* Primary champagne-gold foil numeral */}
        <text
          x={variant === 'opening' ? 130 : 140}
          y={config.y}
          textAnchor="middle"
          fill={`url(#${gradId})`}
          filter={`url(#${shadowId})`}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: config.fontSize,
            fontWeight: 500,
            letterSpacing: '-0.04em',
          }}
        >
          50
        </text>
      </svg>
    </div>
  );
}
