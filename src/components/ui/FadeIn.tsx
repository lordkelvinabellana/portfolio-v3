"use client";

import { useEffect, useRef, useState, type CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

/*
 * Content fades and rises in. What's on screen at first paint runs the entrance
 * as a CSS animation (.fade-in in globals.css), so it never waits for the page's
 * JavaScript; once hydrated, anything still below the fold is hidden again and
 * revealed when scrolled into view. The CSS only runs under `.motion` (set in
 * the layout <head> when reduced motion is off), so without it content just shows.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
  spring = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  spring?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // "css": the first-paint animation (also the server render); then "hidden" or "shown" by scroll.
  const [state, setState] = useState<"css" | "hidden" | "shown">("css");

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((s) => (s === "hidden" ? "shown" : s));
          observer.disconnect();
        } else {
          setState((s) => (s === "css" ? "hidden" : s));
        }
      },
      { threshold: 0.06 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const duration = spring ? "420ms" : "520ms";
  const style: CSSProperties =
    state === "css"
      ? { ["--fade-delay" as string]: `${delay}ms` }
      : {
          // Inline `animation: none` drops the class's animation so these values apply.
          animation: "none",
          opacity: state === "shown" ? 1 : 0,
          transform:
            state === "shown" ? "translateY(0) scale(1)" : spring ? "translateY(14px) scale(0.98)" : "translateY(12px)",
          // Reduced motion: the global stylesheet cuts every transition to 1ms
          transition: `opacity ${duration} ${EASE_OUT} ${delay}ms, transform ${duration} ${EASE_OUT} ${delay}ms`,
        };

  return (
    <div ref={ref} className={cn("fade-in", spring && "fade-in-spring", className)} style={style}>
      {children}
    </div>
  );
}
