import { cn } from "../utils/cn";

/** Thin golden line icons in original poster style */
function Base({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-7 w-7", className)}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function GoldIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "shield":
      return (
        <Base className={className}>
          <path d="M24 4l14 6v12c0 9.5-6 16.5-14 22C16 38.5 10 31.5 10 22V10l14-6z" />
          <path d="M17.5 23l4.7 4.7L30.5 19" />
        </Base>
      );
    case "target":
      return (
        <Base className={className}>
          <circle cx="24" cy="24" r="18" />
          <circle cx="24" cy="24" r="11" />
          <circle cx="24" cy="24" r="4.5" />
          <circle cx="24" cy="24" r="1" fill="currentColor" />
        </Base>
      );
    case "team":
    case "users":
      return (
        <Base className={className}>
          <circle cx="17" cy="17" r="6" />
          <path d="M5 40c0-7 5.5-11 12-11s12 4 12 11" />
          <circle cx="33" cy="15" r="4.5" />
          <path d="M31 29.5c6.5.5 11 4.3 11 10.5" />
        </Base>
      );
    case "heart":
      return (
        <Base className={className}>
          <path d="M24 41S9 31.5 9 20.5C9 14.5 13.5 11 18.5 11c2.4 0 4.3 1 5.5 2.4C25.2 12 27.1 11 29.5 11 34.5 11 39 14.5 39 20.5 39 31.5 24 41 24 41z" />
          <circle cx="18" cy="21" r="2.4" />
          <circle cx="30" cy="21" r="2.4" />
        </Base>
      );
    case "id":
      return (
        <Base className={className}>
          <rect x="6" y="12" width="36" height="24" rx="3" />
          <circle cx="17" cy="22" r="3.5" />
          <path d="M11 31c1-3 3.2-4.5 6-4.5s5 1.5 6 4.5" />
          <path d="M27 18h9M27 23h9M27 28h6" />
        </Base>
      );
    case "briefcase":
      return (
        <Base className={className}>
          <rect x="7" y="16" width="34" height="22" rx="3" />
          <path d="M17 16v-3a3 3 0 013-3h8a3 3 0 013 3v3" />
          <path d="M7 24h34" />
          <rect x="21" y="22" width="6" height="4" rx="1" />
        </Base>
      );
    case "camera":
      return (
        <Base className={className}>
          <rect x="6" y="15" width="36" height="23" rx="3" />
          <circle cx="24" cy="26.5" r="7" />
          <circle cx="24" cy="26.5" r="3" />
          <path d="M15 15l2-5h14l2 5" />
          <circle cx="36" cy="20" r="1.2" fill="currentColor" />
        </Base>
      );
    case "monitor":
      return (
        <Base className={className}>
          <rect x="6" y="9" width="36" height="24" rx="3" />
          <path d="M18 42h12M24 33v9" />
          <path d="M27 16l-6 4 6 4M21 16l6 4-6 4" opacity="0" />
          <rect x="19" y="20" width="10" height="7" rx="1" />
          <path d="M21.5 20v-1.5a2.5 2.5 0 015 0V20" />
        </Base>
      );
    case "eye":
      return (
        <Base className={className}>
          <path d="M4 24s8-13 20-13 20 13 20 13-8 13-20 13S4 24 4 24z" />
          <circle cx="24" cy="24" r="5.5" />
          <circle cx="24" cy="24" r="1.5" fill="currentColor" />
        </Base>
      );
    case "handshake":
      return (
        <Base className={className}>
          <path d="M6 18l10-8 8 7 4-3 14 10-6 9-6-4-4 3-8-6-4 3L6 24v-6z" />
          <path d="M24 17l-5 5 3 3M30 20l-5 5" />
        </Base>
      );
    case "globe":
      return (
        <Base className={className}>
          <circle cx="24" cy="24" r="18" />
          <path d="M6 24h36M24 6c5 5 5 31 0 36-5-5-5-31 0-36z" />
        </Base>
      );
    case "search":
      return (
        <Base className={className}>
          <circle cx="21" cy="21" r="12" />
          <path d="M30 30l12 12" />
          <path d="M15 21h12M21 15v12" opacity="0.6" />
        </Base>
      );
    case "lock":
      return (
        <Base className={className}>
          <rect x="10" y="21" width="28" height="19" rx="3" />
          <path d="M16 21v-5a8 8 0 0116 0v5" />
          <circle cx="24" cy="30" r="2.5" />
          <path d="M24 32.5V35" />
        </Base>
      );
    case "file":
      return (
        <Base className={className}>
          <path d="M12 5h14l9 9v29H12V5z" />
          <path d="M26 5v9h9M18 24h12M18 29h12M18 34h8" />
        </Base>
      );
    case "sliders":
      return (
        <Base className={className}>
          <path d="M8 16h32M8 24h32M8 32h32" />
          <circle cx="30" cy="16" r="3.5" fill="#05080D" />
          <circle cx="18" cy="24" r="3.5" fill="#05080D" />
          <circle cx="28" cy="32" r="3.5" fill="#05080D" />
        </Base>
      );
    default:
      return (
        <Base className={className}>
          <circle cx="24" cy="24" r="18" />
          <path d="M24 14v10l7 5" />
        </Base>
      );
  }
}

export function IconBadge({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const dims = size === "sm" ? "h-12 w-12" : size === "lg" ? "h-20 w-20" : "h-16 w-16";
  const icon = size === "sm" ? "h-5 w-5" : size === "lg" ? "h-9 w-9" : "h-7 w-7";
  return (
    <div className={`relative flex ${dims} items-center justify-center`}>
      <div className="absolute inset-0 rounded-full border border-[#D4AF37]/40 bg-gradient-to-b from-[#D4AF37]/14 to-transparent" />
      <div className="absolute inset-[5px] rounded-full border border-[#D4AF37]/20" />
      <span className="relative text-[#F5D77A]">
        <GoldIcon name={name} className={icon} />
      </span>
    </div>
  );
}
