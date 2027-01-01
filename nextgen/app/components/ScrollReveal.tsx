"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const emptySubscribe = () => () => {};

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useSyncExternalStore(
    emptySubscribe,
    getReducedMotionSnapshot,
    () => true
  );

  useEffect(() => {
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    // Immediately reveal elements already in or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const clampedDelay = Math.min(Math.max(delay, 0), 240);
  const isShown = reducedMotion || visible;

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              opacity: isShown ? 1 : 0,
              transform: isShown ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
              transition:
                "opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${clampedDelay}ms`,
            }
      }
    >
      {children}
    </div>
  );
}
