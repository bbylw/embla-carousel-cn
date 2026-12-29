import { useId } from "react";

export function Logo({ compact = false }: { compact?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <span className="brand-logo">
      <svg className="brand-logo__mark" viewBox="0 0 44 44" aria-hidden="true">
        <defs>
          <linearGradient id={`lg-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--brand-a)" />
            <stop offset="1" stopColor="var(--brand-b)" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="42" height="42" rx="12" className="brand-logo__bg" />
        <path
          d="M8 28H36"
          stroke="rgba(140,160,200,0.26)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d={`M8 28H27`} stroke={`url(#lg-${uid})`} strokeWidth="2.8" strokeLinecap="round" />
        <circle
          cx="28"
          cy="28"
          r="6.6"
          className="brand-logo__orb"
          stroke={`url(#lg-${uid})`}
          strokeWidth="3"
        />
        <circle cx="28" cy="28" r="1.8" fill="var(--brand-b)" />
        <path
          d="M10 16C15 10.5 24 9.5 33 12.5"
          fill="none"
          stroke="var(--brand-a)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="1.5 4"
          opacity="0.9"
        />
      </svg>
      {!compact && (
        <span className="brand-logo__text">
          <strong>Embla</strong>
          <span>Carousel</span>
        </span>
      )}
    </span>
  );
}
