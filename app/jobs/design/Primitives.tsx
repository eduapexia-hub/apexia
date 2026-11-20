/**
 * APEXIA · Jobs · M2a primitives.
 *
 * Thin, dependency-free wrappers around the CSS in app/jobs/design/*.css.
 * There is no CSS-in-JS runtime: the classes are static and the stylesheet is
 * imported once. Every control is at least 44 × 44 px, every state is legible in
 * greyscale, and no badge implies doubt about a corpus site (U5).
 */
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type Status =
  | "open" | "closing" | "awaited" | "closed" | "cancelled"
  | "panel" | "reported" | "extended" | "corrigendum" | "postponed";

const STATUS_LABEL: Record<Status, string> = {
  open: "Open",
  closing: "Closing soon",
  awaited: "Date awaited",
  closed: "Closed",
  cancelled: "Cancelled",
  panel: "Panel published",
  reported: "Reported",
  extended: "Extended",
  corrigendum: "Corrigendum",
  postponed: "Postponed",
};

export function StatusPill({ state }: { state: Status }) {
  return (
    <span className={`pill pill--${state}`} data-state={state}>
      {STATUS_LABEL[state]}
    </span>
  );
}

export function Button({
  variant = "primary", loading = false, icon, children, ...rest
}: {
  variant?: "primary" | "secondary" | "ghost" | "icon";
  loading?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = ["btn", variant !== "primary" && `btn--${variant}`,
               loading && "btn--loading"].filter(Boolean).join(" ");
  return (
    <button className={cls} aria-busy={loading || undefined}
            aria-disabled={loading || undefined} {...rest}>
      {icon}
      {children}
    </button>
  );
}

export function Chip({ children, on, ...rest }: { children: ReactNode; on?: boolean }
  & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`chip${on ? " chip--on" : ""}`} aria-pressed={on || undefined} {...rest}>{children}</a>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}

/** Source health is stated IN WORDS. There is no "verified" badge anywhere: U5. */
/** LD4: the freshness wording is a CLOSED SET of two. No time word may appear here:
 *  "today" and "moments ago" need a runtime check within 24 h, and a static build has none.
 *  LD14: a host with a URL that no production egress has answered is "Listed". */
export function HealthBadge({ state }: { state: "live" | "listed" }) {
  const label = {
    live: "Watched live",
    listed: "Listed",
  }[state];
  return <span className="badge badge--health" data-state={state}>{label}</span>;
}

export function RetiredBadge() {
  return <span className="badge badge--retired">Retired domain</span>;
}

export function RoleBadge({ children }: { children: ReactNode }) {
  return <span className="badge badge--role">{children}</span>;
}

export function Card({ title, meta, children, interactive }: {
  title?: string; meta?: string; children?: ReactNode; interactive?: boolean;
}) {
  return (
    <div className={`card${interactive ? " card--interactive" : ""}`}>
      {title && <p className="card__title">{title}</p>}
      {meta && <p className="card__meta">{meta}</p>}
      {children}
    </div>
  );
}
