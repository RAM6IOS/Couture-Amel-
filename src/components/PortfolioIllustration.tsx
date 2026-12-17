import type { PortfolioItem } from '../types';

interface PortfolioIllustrationProps {
  variant: PortfolioItem['variant'];
  code: string;
}

export function PortfolioIllustration({ variant, code }: PortfolioIllustrationProps) {
  return (
    <div className="relative aspect-[3/4] w-full bg-light-surface-container border-b border-light-outline-variant overflow-hidden flex items-center justify-center p-6">
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 w-full h-full text-light-outline-variant/45 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${code}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${code})`} />
      </svg>

      {/* Corner editorial reference code */}
      <span
        dir="ltr"
        className="absolute top-4 start-4 font-mono text-xs tracking-wider text-light-secondary tabular-nums"
      >
        {code}
      </span>

      <span
        dir="ltr"
        className="absolute bottom-4 end-4 font-mono text-[11px] tracking-wider text-light-outline tabular-nums"
      >
        3:4 · ATELIER PLATE
      </span>

      {/* Bespoke garment plate illustration */}
      <div className="relative z-10 w-full max-w-[210px] aspect-[3/4] flex items-center justify-center">
        {variant === 'suit' && (
          <svg viewBox="0 0 200 260" className="w-full h-full text-light-primary" fill="none" aria-hidden="true">
            <path d="M72 26 L100 34 L128 26 L148 44 L162 118 L142 122 L134 72 L134 148 L66 148 L66 72 L58 122 L38 118 L52 44 Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
            <path d="M100 34 L100 148" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d="M76 30 L96 76 L100 34 L104 76 L124 30" stroke="#89744E" strokeWidth="1.3" />
            <circle cx="100" cy="92" r="2.2" fill="#89744E" />
            <circle cx="100" cy="114" r="2.2" fill="#89744E" />
            <path d="M68 154 L132 154 L142 238 L106 238 L100 184 L94 238 L58 238 Z" fill="#F6F3EE" stroke="currentColor" strokeWidth="1.5" />
            <path d="M74 166 L94 166 M106 166 L126 166" stroke="#89744E" strokeWidth="1" />
          </svg>
        )}

        {variant === 'coat' && (
          <svg viewBox="0 0 200 260" className="w-full h-full text-light-primary" fill="none" aria-hidden="true">
            <path d="M70 22 L100 32 L130 22 L156 44 L170 142 L148 146 L138 78 L144 232 L56 232 L62 78 L52 146 L30 142 L44 44 Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
            <path d="M74 26 L94 84 L100 32 L106 84 L126 26" stroke="#89744E" strokeWidth="1.4" />
            <path d="M90 84 L90 232" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="86" cy="108" r="2.5" fill="#0D0C0A" />
            <circle cx="114" cy="108" r="2.5" fill="#0D0C0A" />
            <circle cx="86" cy="138" r="2.5" fill="#0D0C0A" />
            <circle cx="114" cy="138" r="2.5" fill="#0D0C0A" />
            <rect x="66" y="156" width="20" height="24" stroke="#89744E" strokeWidth="1.1" fill="#FCF9F4" />
            <rect x="114" y="156" width="20" height="24" stroke="#89744E" strokeWidth="1.1" fill="#FCF9F4" />
          </svg>
        )}

        {variant === 'stitch' && (
          <svg viewBox="0 0 200 260" className="w-full h-full text-light-primary" fill="none" aria-hidden="true">
            <rect x="34" y="34" width="132" height="192" rx="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.4" />
            <path d="M100 34 L100 226" stroke="currentColor" strokeWidth="1.2" />
            <path d="M88 44 L88 216" stroke="#89744E" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M112 44 L112 216" stroke="#89744E" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M34 110 C60 100, 80 120, 100 110 C120 100, 140 120, 166 110" stroke="#C5AD82" strokeWidth="1.2" />
            <path d="M52 72 L76 72 M52 72 L52 78 M76 72 L76 78" stroke="currentColor" strokeWidth="1" />
            <circle cx="100" cy="130" r="26" stroke="#89744E" strokeWidth="1" strokeDasharray="2 3" />
          </svg>
        )}

        {variant === 'tunic' && (
          <svg viewBox="0 0 200 260" className="w-full h-full text-light-primary" fill="none" aria-hidden="true">
            <path d="M76 28 Q100 44 124 28 L152 48 L164 132 L140 136 L134 80 L138 224 L62 224 L66 80 L60 136 L36 132 L48 48 Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
            <path d="M100 38 L100 104" stroke="#89744E" strokeWidth="1.3" />
            <circle cx="100" cy="56" r="2" fill="#89744E" />
            <circle cx="100" cy="74" r="2" fill="#89744E" />
            <circle cx="100" cy="92" r="2" fill="#89744E" />
            <path d="M64 196 L136 196" stroke="#C5AD82" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M62 214 L62 224 M138 214 L138 224" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}

        {variant === 'embroidery' && (
          <svg viewBox="0 0 200 260" className="w-full h-full text-light-primary" fill="none" aria-hidden="true">
            <rect x="34" y="34" width="132" height="192" rx="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.4" />
            <path d="M100 66 L138 130 L100 194 L62 130 Z" stroke="#89744E" strokeWidth="1.4" fill="#FCF9F4" />
            <path d="M100 84 L126 130 L100 176 L74 130 Z" stroke="#C5AD82" strokeWidth="1.2" />
            <circle cx="100" cy="130" r="10" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="100" cy="130" r="3" fill="#89744E" />
            <path d="M100 50 L100 66 M100 194 L100 210 M48 130 L62 130 M138 130 L152 130" stroke="#89744E" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        )}

        {variant === 'series' && (
          <svg viewBox="0 0 200 260" className="w-full h-full text-light-primary" fill="none" aria-hidden="true">
            <line x1="28" y1="48" x2="172" y2="48" stroke="currentColor" strokeWidth="2" />
            <line x1="36" y1="48" x2="36" y2="226" stroke="currentColor" strokeWidth="1.4" />
            <line x1="164" y1="48" x2="164" y2="226" stroke="currentColor" strokeWidth="1.4" />
            <path d="M52 72 L78 58 L104 72 L100 186 L56 186 Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.3" />
            <path d="M74 72 L100 58 L126 72 L122 186 L78 186 Z" fill="#F6F3EE" stroke="currentColor" strokeWidth="1.3" />
            <path d="M96 72 L122 58 L148 72 L144 186 L100 186 Z" fill="#FFFFFF" stroke="#89744E" strokeWidth="1.4" />
            <path d="M78 48 L78 58 M100 48 L100 58 M122 48 L122 58" stroke="#89744E" strokeWidth="1.2" />
          </svg>
        )}
      </div>
    </div>
  );
}
