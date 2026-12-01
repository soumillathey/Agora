import React from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  className,
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Matches the two-column hero width instead of the narrower content width. */
  wide?: boolean;
}) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6", wide ? "max-w-[1400px] lg:px-8" : "max-w-6xl", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={cn("scroll-mt-20 py-12 text-center md:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */

export function SectionHeading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "mx-auto max-w-3xl text-[28px] font-semibold leading-[1.15] tracking-tight text-[#1c241f] text-balance md:text-[42px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function SectionSubtitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#7a837d] text-pretty md:text-lg", className)}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Badges                                                              */
/* ------------------------------------------------------------------ */

const BADGE_TONES = {
  green: "border-[#cfe6d4] bg-gradient-to-b from-[#f3faf4] to-[#e6f4e9] text-[#4A6741]",
  blue: "border-[#d3def9] bg-gradient-to-b from-[#f4f7ff] to-[#e8eefd] text-[#3a5fc8]",
  amber: "border-[#f2e1b8] bg-gradient-to-b from-[#fffaf0] to-[#fcf1d9] text-[#a26a07]",
  red: "border-[#f6d0d3] bg-gradient-to-b from-[#fff5f5] to-[#fde7e8] text-[#c2343f]",
  purple: "border-[#e2d6f7] bg-gradient-to-b from-[#faf6ff] to-[#f0e8fd] text-[#7046c2]",
  cyan: "border-[#cbe9ef] bg-gradient-to-b from-[#f2fbfd] to-[#e2f4f8] text-[#16809a]",
  gray: "border-[#e6e6e6] bg-gradient-to-b from-[#fbfbfb] to-[#f2f2f2] text-[#5c5c5c]",
} as const;

export type BadgeTone = keyof typeof BADGE_TONES;

export function Badge({
  children,
  tone = "green",
  icon,
  size = "md",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  icon?: React.ReactNode;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-[8px] border font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
        size === "sm" ? "px-1.5 py-0.5 text-[10px] font-bold tracking-wide" : "px-2 py-0.5 text-xs",
        BADGE_TONES[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

/** Soft outer shell that frames a card or group of cards. */
export function CardShell({
  children,
  className,
  padding = "md",
  rounded = "lg",
}: {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "xs" | "sm" | "md";
  rounded?: "sm" | "md" | "lg" | "full";
}) {
  const pad = { none: "", xs: "p-1.5", sm: "p-3", md: "p-3 md:p-5" }[padding];
  const round = { sm: "rounded-[20px]", md: "rounded-[32px]", lg: "rounded-[32px] md:rounded-[44px]", full: "rounded-full" }[rounded];
  return (
    <div className={cn("border border-[#f1f1f1] bg-gradient-to-b from-white to-[#f8f8f8] text-left", pad, round, className)}>
      {children}
    </div>
  );
}

export function Card({
  children,
  className,
  rounded = "md",
}: {
  children: React.ReactNode;
  className?: string;
  rounded?: "md" | "lg" | "full";
}) {
  const round = { md: "rounded-[20px]", lg: "rounded-[28px]", full: "rounded-full" }[rounded];
  return (
    <div
      className={cn(
        "flex flex-col border border-[#ececec] bg-white text-left shadow-[0_3px_13px_rgba(150,150,150,0.08)]",
        round,
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Feature card: header text on top, illustration panel below. */
export function DisplayCard({
  eyebrow,
  title,
  description,
  children,
  center = false,
  className,
}: {
  eyebrow: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <Card rounded="lg" className={cn("h-full overflow-hidden", className)}>
      <div className="p-6">
        <div className="flex items-center">{eyebrow}</div>
        <h3 className="mt-5 text-lg font-semibold leading-snug text-[#1c241f]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#7a837d]">{description}</p>
      </div>
      <div
        className={cn(
          "mt-auto flex min-h-44 flex-1 border-t border-[#f3f3f3] bg-[#fcfcfc]",
          center ? "items-center justify-center p-6" : "items-end",
        )}
      >
        {children}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[12px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741] focus-visible:ring-offset-2",
        size === "lg" ? "min-h-[48px] px-6 text-[15px]" : "min-h-[40px] px-4 text-sm",
        variant === "primary"
          ? "bg-[#4A6741] text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_4px_12px_rgba(74,103,65,0.25)] hover:brightness-110"
          : "border border-[#ececec] bg-white text-[#1c241f] shadow-[0_2px_6px_rgba(0,0,0,0.04)] hover:bg-[#fafafa]",
        className,
      )}
    >
      {children}
    </a>
  );
}
