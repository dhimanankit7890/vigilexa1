import { useId } from "react";
import { cn } from "../utils/cn";

/**
 * Vigilexa Intelligence — Winged "V" monogram.
 * Uses unique SVG gradient IDs per instance to avoid collisions across Header/Footer/Drawer.
 */
export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const goldId = `vig-gold-${uid}`;
  const goldSoftId = `vig-gold-soft-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="Vigilexa Intelligence emblem"
    >
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9E79A" />
          <stop offset="28%" stopColor="#F5D77A" />
          <stop offset="52%" stopColor="#D4AF37" />
          <stop offset="76%" stopColor="#9C7C1E" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <linearGradient id={goldSoftId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5D77A" />
          <stop offset="100%" stopColor="#8A6D1C" />
        </linearGradient>
      </defs>

      {/* outer halo ring */}
      <circle cx="60" cy="56" r="46" fill="none" stroke={`url(#${goldId})`} strokeWidth="1.6" opacity="0.85" />
      <circle cx="60" cy="56" r="42.5" fill="none" stroke={`url(#${goldId})`} strokeWidth="0.7" opacity="0.45" />

      {/* left wing */}
      <g fill={`url(#${goldId})`}>
        <path
          d="M58 30 C 44 28, 30 24, 16 12 C 22 26, 30 34, 42 38 C 34 38, 26 36, 18 30 C 24 42, 34 48, 46 50 C 40 52, 32 52, 26 50 C 32 58, 42 62, 52 62 L 58 56 Z"
          opacity="0.98"
        />
        <path d="M58 44 C 48 43, 38 40, 28 33 C 34 42, 42 47, 52 49 Z" opacity="0.8" />
      </g>
      {/* right wing */}
      <g fill={`url(#${goldId})`}>
        <path
          d="M62 30 C 76 28, 90 24, 104 12 C 98 26, 90 34, 78 38 C 86 38, 94 36, 102 30 C 96 42, 86 48, 74 50 C 80 52, 88 52, 94 50 C 88 58, 78 62, 68 62 L 62 56 Z"
          opacity="0.98"
        />
        <path d="M62 44 C 72 43, 82 40, 92 33 C 86 42, 78 47, 68 49 Z" opacity="0.8" />
      </g>

      {/* investigator silhouette — fedora + shoulders */}
      <g fill="#05080D" opacity="0.96">
        <ellipse cx="60" cy="40" rx="13" ry="3.2" />
        <path d="M51 39 L53.5 30 L66.5 30 L69 39 Z" />
        <rect x="53.5" y="34.6" width="13" height="2.4" fill={`url(#${goldSoftId})`} opacity="0.9" />
        <circle cx="60" cy="46.5" r="5.2" />
        <path d="M48 66 C 50 56, 54 51, 60 51 C 66 51, 70 56, 72 66 L 68 68 L 64 58 L 60 70 L 56 58 L 52 68 Z" />
      </g>

      {/* Bold V */}
      <path
        d="M38 58 L60 102 L82 58 L74 58 L60 86 L46 58 Z"
        fill={`url(#${goldId})`}
        stroke="#F9E79A"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      <path d="M60 86 L60 102 L46 58 L50 58 Z" fill="#05080D" opacity="0.22" />

      {/* base diamond */}
      <path d="M60 104 L64 109 L60 114 L56 109 Z" fill={`url(#${goldId})`} />
    </svg>
  );
}

export function LogoLockup({
  variant = "dark",
  compact = false,
  showTagline = true,
  className,
}: {
  variant?: "dark" | "light";
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}) {
  const wordColor = variant === "dark" ? "text-white" : "text-[#0B1520]";
  return (
    <div className={cn("flex min-w-0 items-center gap-2 sm:gap-2.5", className)}>
      <LogoMark className={compact ? "h-9 w-9 sm:h-10 sm:w-10" : "h-10 w-10 sm:h-11 sm:w-11 xl:h-12 xl:w-12"} />
      <div className="min-w-0 leading-none">
        <div
          className={cn(
            "bg-gradient-to-b from-[#F9E79A] via-[#F5D77A] to-[#A8842A] bg-clip-text font-display font-semibold tracking-[0.14em] text-transparent sm:tracking-[0.18em]",
            compact ? "text-[17px] sm:text-lg" : "text-lg sm:text-xl xl:text-[22px]"
          )}
        >
          VIGILEXA
        </div>
        <div
          className={cn(
            "mt-0.5 font-heading font-semibold tracking-[0.32em] sm:tracking-[0.4em]",
            compact ? "text-[8px] sm:text-[9px]" : "text-[8.5px] sm:text-[9.5px] xl:text-[10px]",
            wordColor
          )}
        >
          INTELLIGENCE
        </div>
        {!compact && showTagline && (
          <div className="mt-1 hidden items-center gap-1.5 sm:flex">
            <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="whitespace-nowrap text-[8px] font-medium tracking-[0.24em] text-[#D4AF37]">
              TRUTH&nbsp;|&nbsp;DISCRETION&nbsp;|&nbsp;SECURITY
            </span>
            <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        )}
      </div>
    </div>
  );
}

export default LogoLockup;
