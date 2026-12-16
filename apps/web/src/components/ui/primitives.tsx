import type { ReactNode } from "react";

export function Badge({
  children,
  variant = "primary",
  icon,
}: {
  children: ReactNode;
  variant?: "primary" | "mint" | "neutral" | "warning" | "error" | "dark";
  icon?: string;
}) {
  const styles: Record<string, string> = {
    primary: "bg-primary-container text-on-primary-container",
    mint: "bg-secondary-container text-on-secondary-container",
    neutral: "bg-surface-container-low text-on-surface-variant",
    warning: "bg-warning-container text-on-warning-container",
    error: "bg-error-container text-on-error-container",
    dark: "bg-on-surface text-surface-container-lowest",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label text-label-md whitespace-nowrap ${styles[variant]}`}
    >
      {icon && (
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-1.5 ${
        align === "center" ? "items-center text-center" : ""
      } ${action ? "sm:flex-row sm:items-end sm:justify-between" : ""}`}
    >
      <div className={`flex flex-col gap-1.5 ${align === "center" ? "items-center" : "max-w-2xl"}`}>
        {eyebrow && (
          <span className="font-label text-label-lg text-primary">{eyebrow}</span>
        )}
        <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-surface text-balance">
          {title}
        </h2>
        {subtitle && (
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  icon,
  trend,
  trendUp = true,
  sub,
}: {
  label: string;
  value: string;
  icon: string;
  trend?: string;
  trendUp?: boolean;
  sub?: string;
}) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-body text-body-md text-on-surface-variant">{label}</span>
        <span className="w-9 h-9 rounded-[8px] bg-primary-container text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {icon}
          </span>
        </span>
      </div>
      <p className="font-headline text-headline-md text-on-surface tabular-nums">{value}</p>
      {(trend || sub) && (
        <div className="flex items-center gap-2 font-body text-body-sm">
          {trend && (
            <span
              className={`inline-flex items-center gap-0.5 font-label text-label-md ${
                trendUp ? "text-primary" : "text-error"
              }`}
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {trendUp ? "trending_up" : "trending_down"}
              </span>
              {trend}
            </span>
          )}
          {sub && <span className="text-on-surface-variant">{sub}</span>}
        </div>
      )}
    </div>
  );
}

export function Avatar({
  name,
  src,
  size = 48,
}: {
  name: string;
  src?: string;
  size?: number;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-full object-cover object-top border border-outline-variant bg-primary-container shrink-0"
      />
    );
  }
  const initials = name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.34 }}
      className="rounded-full bg-primary-container text-primary font-headline font-bold flex items-center justify-center border border-outline-variant shrink-0"
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function FormField({
  label,
  hint,
  error,
  children,
  aside,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between gap-2">
        <span className="font-label text-label-md text-on-surface">{label}</span>
        {aside}
      </span>
      {children}
      {hint && !error && (
        <span className="font-body text-body-sm text-on-surface-variant">{hint}</span>
      )}
      {error && (
        <span role="alert" className="font-body text-body-sm text-error">
          {error}
        </span>
      )}
    </label>
  );
}

export const inputClass =
  "w-full px-3.5 py-2.5 rounded-[8px] bg-surface border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none disabled:opacity-60";
