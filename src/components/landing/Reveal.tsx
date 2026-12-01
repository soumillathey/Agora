"use client";

import React, { useEffect, useState } from "react";
import { cn } from "./ui";

/**
 * The page has one orchestrated motion moment: the hero ink-in on load.
 * `immediate` reveals stagger in on mount; everything else renders still,
 * so scrolling the page doesn't trigger a fade on every section.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const [shown, setShown] = useState(!immediate);

  useEffect(() => {
    if (!immediate) return;
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [immediate]);

  if (!immediate) return <div className={className}>{children}</div>;

  return (
    <div
      style={{ transitionDelay: `${delay}s` }}
      className={cn(
        "transition-[opacity,transform,filter] duration-700 ease-out motion-reduce:transition-none",
        shown
          ? "translate-y-0 opacity-100 blur-0"
          : "translate-y-2 opacity-0 blur-[4px] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
