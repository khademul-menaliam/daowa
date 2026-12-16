import Link from "next/link";

export function Logo({
  size = 32,
  compact = false,
  href = "/",
  inverted = false,
}: {
  size?: number;
  compact?: boolean;
  href?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label="DAOWA home"
      className="shrink-0 flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#126B65" />
        <path
          d="M16 8V24M8 16H24"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="9.5" r="2.5" fill="#20A68A" />
      </svg>
      {!compact && (
        <span
          className={`font-headline font-semibold tracking-tight ${
            size >= 32 ? "text-title-lg" : "text-title-md"
          } ${inverted ? "text-white" : "text-on-surface"}`}
        >
          DAOWA
        </span>
      )}
    </Link>
  );
}
