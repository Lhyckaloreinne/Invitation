interface DecorativeBotanicalProps {
  variant: 'corner-tl' | 'corner-br' | 'sprig-horizontal' | 'stem-vertical';
  className?: string;
}

/**
 * Delicate champagne-gold botanical line illustrations.
 * Airy, restrained fine-line strokes designed to support composition without competing with text.
 */
export function DecorativeBotanical({ variant, className = '' }: DecorativeBotanicalProps) {
  if (variant === 'corner-tl') {
    return (
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        {/* Main sweeping delicate stem */}
        <path
          d="M12 16C48 24 88 54 118 96C132 116 144 138 152 162"
          stroke="#C8A565"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M18 12C58 14 106 30 148 54"
          stroke="#D4B477"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <path
          d="M14 24C22 68 38 118 62 158"
          stroke="#D4B477"
          strokeWidth="0.85"
          strokeLinecap="round"
        />

        {/* Refined olive / botanical leaves along primary stem */}
        <path
          d="M52 38C62 24 78 22 86 30C76 42 62 44 52 38Z"
          stroke="#B08B4F"
          strokeWidth="0.85"
          fill="#E8D5AD"
          fillOpacity="0.18"
        />
        <path
          d="M78 58C94 48 110 50 116 60C102 68 88 67 78 58Z"
          stroke="#B08B4F"
          strokeWidth="0.85"
          fill="#E8D5AD"
          fillOpacity="0.14"
        />
        <path
          d="M104 82C120 74 134 78 138 89C124 95 112 92 104 82Z"
          stroke="#C8A565"
          strokeWidth="0.85"
        />
        <path
          d="M66 49C54 62 50 76 58 84C70 76 74 62 66 49Z"
          stroke="#B08B4F"
          strokeWidth="0.85"
          fill="#E8D5AD"
          fillOpacity="0.15"
        />
        <path
          d="M93 72C82 86 80 101 89 108C100 99 102 85 93 72Z"
          stroke="#C8A565"
          strokeWidth="0.85"
        />
        <path
          d="M124 108C114 122 114 136 123 142C132 132 133 119 124 108Z"
          stroke="#D4B477"
          strokeWidth="0.8"
        />

        {/* Delicate blossom accents along upper & side branches */}
        <path
          d="M108 32C118 22 132 22 138 30C128 38 116 39 108 32Z"
          stroke="#C8A565"
          strokeWidth="0.8"
        />
        <path
          d="M36 96C26 106 24 120 32 128C42 118 44 106 36 96Z"
          stroke="#C8A565"
          strokeWidth="0.8"
        />
        <circle cx="151" cy="56" r="2.2" stroke="#B08B4F" strokeWidth="0.8" fill="#FAF7F0" />
        <circle cx="64" cy="161" r="2.2" stroke="#B08B4F" strokeWidth="0.8" fill="#FAF7F0" />
        <circle cx="153" cy="165" r="1.8" fill="#D4B477" />
        <circle cx="138" cy="126" r="1.4" fill="#B08B4F" fillOpacity="0.6" />
        <circle cx="88" cy="24" r="1.4" fill="#B08B4F" fillOpacity="0.6" />
      </svg>
    );
  }

  if (variant === 'corner-br') {
    return (
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none rotate-180 ${className}`}
        aria-hidden="true"
      >
        <path
          d="M12 16C48 24 88 54 118 96C132 116 144 138 152 162"
          stroke="#C8A565"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M18 12C58 14 106 30 148 54"
          stroke="#D4B477"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <path
          d="M14 24C22 68 38 118 62 158"
          stroke="#D4B477"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <path
          d="M52 38C62 24 78 22 86 30C76 42 62 44 52 38Z"
          stroke="#B08B4F"
          strokeWidth="0.85"
          fill="#E8D5AD"
          fillOpacity="0.18"
        />
        <path
          d="M78 58C94 48 110 50 116 60C102 68 88 67 78 58Z"
          stroke="#B08B4F"
          strokeWidth="0.85"
          fill="#E8D5AD"
          fillOpacity="0.14"
        />
        <path
          d="M104 82C120 74 134 78 138 89C124 95 112 92 104 82Z"
          stroke="#C8A565"
          strokeWidth="0.85"
        />
        <path
          d="M66 49C54 62 50 76 58 84C70 76 74 62 66 49Z"
          stroke="#B08B4F"
          strokeWidth="0.85"
          fill="#E8D5AD"
          fillOpacity="0.15"
        />
        <path
          d="M93 72C82 86 80 101 89 108C100 99 102 85 93 72Z"
          stroke="#C8A565"
          strokeWidth="0.85"
        />
        <path
          d="M108 32C118 22 132 22 138 30C128 38 116 39 108 32Z"
          stroke="#C8A565"
          strokeWidth="0.8"
        />
        <path
          d="M36 96C26 106 24 120 32 128C42 118 44 106 36 96Z"
          stroke="#C8A565"
          strokeWidth="0.8"
        />
        <circle cx="151" cy="56" r="2.2" stroke="#B08B4F" strokeWidth="0.8" fill="#FAF7F0" />
        <circle cx="64" cy="161" r="2.2" stroke="#B08B4F" strokeWidth="0.8" fill="#FAF7F0" />
        <circle cx="153" cy="165" r="1.8" fill="#D4B477" />
      </svg>
    );
  }

  if (variant === 'stem-vertical') {
    return (
      <svg
        viewBox="0 0 80 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M40 12C38 68 44 132 39 208"
          stroke="#C8A565"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M40 52C26 42 18 30 22 20C34 26 41 38 40 52Z"
          stroke="#B08B4F"
          strokeWidth="0.8"
          fill="#E8D5AD"
          fillOpacity="0.16"
        />
        <path
          d="M41 78C55 68 64 56 60 46C48 52 41 64 41 78Z"
          stroke="#B08B4F"
          strokeWidth="0.8"
          fill="#E8D5AD"
          fillOpacity="0.16"
        />
        <path
          d="M41 114C26 104 16 94 19 84C32 89 40 100 41 114Z"
          stroke="#C8A565"
          strokeWidth="0.8"
        />
        <path
          d="M41 144C56 134 65 124 62 114C49 120 42 130 41 144Z"
          stroke="#C8A565"
          strokeWidth="0.8"
        />
        <path
          d="M40 176C28 168 20 158 23 149C34 154 40 164 40 176Z"
          stroke="#D4B477"
          strokeWidth="0.75"
        />
        <circle cx="40" cy="10" r="2" stroke="#B08B4F" strokeWidth="0.8" fill="#FAF7F0" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path d="M8 18H84" stroke="#D4B477" strokeWidth="0.75" strokeOpacity="0.75" />
      <path d="M136 18H212" stroke="#D4B477" strokeWidth="0.75" strokeOpacity="0.75" />
      {/* Symmetrical delicate botanical leaves flanking central diamond */}
      <path
        d="M98 18C91 12 83 11 78 14C83 19 91 20 98 18Z"
        stroke="#B08B4F"
        strokeWidth="0.8"
        fill="#E8D5AD"
        fillOpacity="0.22"
      />
      <path
        d="M98 18C91 24 83 25 78 22C83 17 91 16 98 18Z"
        stroke="#B08B4F"
        strokeWidth="0.8"
      />
      <path
        d="M122 18C129 12 137 11 142 14C137 19 129 20 122 18Z"
        stroke="#B08B4F"
        strokeWidth="0.8"
        fill="#E8D5AD"
        fillOpacity="0.22"
      />
      <path
        d="M122 18C129 24 137 25 142 22C137 17 129 16 122 18Z"
        stroke="#B08B4F"
        strokeWidth="0.8"
      />
      <polygon points="110,13 115,18 110,23 105,18" stroke="#B08B4F" strokeWidth="0.85" fill="#E8D5AD" fillOpacity="0.35" />
    </svg>
  );
}
