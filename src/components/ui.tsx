import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

/* ---------------- Button ---------------- */
type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  arrow,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-accent text-white hover:bg-accent-hot shadow-lg shadow-accent/20",
    outline:
      "border border-foreground/25 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
    ghost: "text-foreground/70 hover:text-accent",
  }[variant];

  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-extrabold transition-all duration-300 ${styles} ${className}`;

  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          width={16}
          height={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/* ---------------- Section ---------------- */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`container-px mx-auto max-w-7xl ${className}`}>
      {children}
    </section>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  center,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {sub && (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {sub}
        </p>
      )}
    </div>
  );
}

/* ---------------- Stat ---------------- */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-foreground md:text-5xl">
        {value}
      </p>
      <p className="mt-1 text-xs uppercase tracking-wider text-muted">{label}</p>
    </div>
  );
}
