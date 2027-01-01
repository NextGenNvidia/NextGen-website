"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  // Position & Physics Refs (Zero React State for 60 FPS)
  const mouse = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const dot = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100, scaleX: 1, scaleY: 1, scale: 1 });
  const magnet = useRef({ x: 0, y: 0 });

  // Visibility and opacity refs
  const isVisible = useRef(false);
  const currentOpacity = useRef(0);
  const hasMovedOnce = useRef(false);

  const hoverState = useRef<"default" | "button" | "card" | "link" | "image" | "text">("default");
  const isMouseDown = useRef(false);
  const isScrolling = useRef(false);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Disable on touch / mobile devices or reduced motion
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || prefersReducedMotion) {
      document.body.classList.add("show-native-cursor");
      return;
    }

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    const pulseEl = pulseRef.current;

    if (!dotEl || !ringEl) return;

    let animFrameId: number | null = null;

    const snapToPosition = (x: number, y: number) => {
      target.current.x = x;
      target.current.y = y;
      mouse.current.x = x;
      mouse.current.y = y;
      dot.current.x = x;
      dot.current.y = y;
      ring.current.x = x;
      ring.current.y = y;
    };

    // Mouse Move Event
    const onMouseMove = (e: MouseEvent) => {
      if (!hasMovedOnce.current || !isVisible.current) {
        snapToPosition(e.clientX, e.clientY);
        hasMovedOnce.current = true;
        isVisible.current = true;
      } else {
        target.current.x = e.clientX;
        target.current.y = e.clientY;
      }

      // Check hovered elements for interactive states & magnetic pull
      const targetEl = e.target as HTMLElement | null;
      if (targetEl) {
        const textInputEl = targetEl.closest("input, textarea, select, [contenteditable='true']");
        const buttonEl = targetEl.closest("button, .btn, a.rounded-full, [role='button'], .btn-glow");
        const linkEl = targetEl.closest("a, nav a, .nav-link-animated, .cursor-pointer");
        const cardEl = targetEl.closest("[data-cursor='card'], .interactive-card");
        const imgEl = targetEl.closest("img, canvas.interactive, [data-cursor='image']");

        if (textInputEl) {
          hoverState.current = "text";
          magnet.current = { x: 0, y: 0 };
          document.body.classList.add("show-native-cursor");
        } else {
          document.body.classList.remove("show-native-cursor");

          if (buttonEl) {
            hoverState.current = "button";
            // Magnetic attraction only for small buttons (<240px wide, <90px tall)
            const rect = buttonEl.getBoundingClientRect();
            if (rect.width < 240 && rect.height < 90) {
              const btnCenterX = rect.left + rect.width / 2;
              const btnCenterY = rect.top + rect.height / 2;
              const distX = (btnCenterX - e.clientX) * 0.2;
              const distY = (btnCenterY - e.clientY) * 0.2;
              magnet.current.x = Math.max(-8, Math.min(8, distX));
              magnet.current.y = Math.max(-8, Math.min(8, distY));
            } else {
              magnet.current = { x: 0, y: 0 };
            }
          } else if (linkEl) {
            hoverState.current = "link";
            magnet.current = { x: 0, y: 0 };
          } else if (cardEl) {
            hoverState.current = "card";
            magnet.current = { x: 0, y: 0 };
          } else if (imgEl) {
            hoverState.current = "image";
            magnet.current = { x: 0, y: 0 };
          } else {
            hoverState.current = "default";
            magnet.current = { x: 0, y: 0 };
          }
        }
      }

      scheduleRender();
    };

    // Viewport enter / leave handlers
    const onMouseLeave = () => {
      isVisible.current = false;
      document.body.classList.remove("show-native-cursor");
      scheduleRender();
    };

    const onMouseEnter = (e: MouseEvent) => {
      snapToPosition(e.clientX, e.clientY);
      isVisible.current = true;
      scheduleRender();
    };

    const onWindowBlur = () => {
      isVisible.current = false;
      document.body.classList.remove("show-native-cursor");
      scheduleRender();
    };

    const onWindowFocus = () => {
      isVisible.current = true;
      scheduleRender();
    };

    // Scroll Detection (stretches outer ring)
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY.current);
      lastScrollY.current = currentY;

      if (delta > 2) {
        isScrolling.current = true;
        ring.current.scaleY = 1.25;
        ring.current.scaleX = 0.82;

        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
          isScrolling.current = false;
          scheduleRender();
        }, 150);
        scheduleRender();
      }
    };

    // Click Event (Energy Pulse)
    const onMouseDown = () => {
      isMouseDown.current = true;
      if (pulseEl && hoverState.current !== "text") {
        pulseEl.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0) scale(0.2)`;
        pulseEl.style.opacity = "0.9";
        requestAnimationFrame(() => {
          pulseEl.style.transition = "transform 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease-out";
          pulseEl.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0) scale(2.8)`;
          pulseEl.style.opacity = "0";
        });
      }
    };

    const onMouseUp = () => {
      isMouseDown.current = false;
      if (pulseEl) {
        pulseEl.style.transition = "none";
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });
    document.addEventListener("mouseenter", onMouseEnter, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("focus", onWindowFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });

    // Main 60 FPS Animation RAF Loop — pauses automatically when settled
    const render = () => {
      animFrameId = null;
      mouse.current.x = target.current.x + magnet.current.x;
      mouse.current.y = target.current.y + magnet.current.y;

      dot.current.x += (mouse.current.x - dot.current.x) * 0.45;
      dot.current.y += (mouse.current.y - dot.current.y) * 0.45;

      ring.current.x += (mouse.current.x - ring.current.x) * 0.16;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.16;

      if (!isScrolling.current) {
        ring.current.scaleX += (1 - ring.current.scaleX) * 0.2;
        ring.current.scaleY += (1 - ring.current.scaleY) * 0.2;
      }

      let targetScale = 1;
      if (hoverState.current === "button") targetScale = 1.6;
      else if (hoverState.current === "card") targetScale = 1.25;
      else if (hoverState.current === "link") targetScale = 0.75;
      else if (hoverState.current === "image") targetScale = 1.35;
      else if (hoverState.current === "text") targetScale = 0.2;

      if (isMouseDown.current) targetScale *= 0.85;

      ring.current.scale += (targetScale - ring.current.scale) * 0.2;

      const targetOpacity = isVisible.current ? (hoverState.current === "text" ? 0.2 : 1) : 0;
      currentOpacity.current += (targetOpacity - currentOpacity.current) * 0.2;
      const opacityStr = currentOpacity.current.toFixed(3);

      dotEl.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
      dotEl.style.opacity = opacityStr;

      ringEl.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%) scale(${ring.current.scaleX * ring.current.scale}, ${ring.current.scaleY * ring.current.scale})`;
      ringEl.style.opacity = opacityStr;

      const settled =
        Math.abs(mouse.current.x - ring.current.x) < 0.1 &&
        Math.abs(mouse.current.y - ring.current.y) < 0.1 &&
        Math.abs(targetScale - ring.current.scale) < 0.005 &&
        Math.abs(targetOpacity - currentOpacity.current) < 0.005 &&
        Math.abs(1 - ring.current.scaleX) < 0.005 &&
        !isScrolling.current;

      if (!settled) {
        animFrameId = requestAnimationFrame(render);
      }
    };

    const scheduleRender = () => {
      if (animFrameId === null) {
        animFrameId = requestAnimationFrame(render);
      }
    };

    return () => {
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("focus", onWindowFocus);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.body.classList.remove("show-native-cursor");
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <>
      {/* Primary Glowing Center Dot (8px) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block rounded-full bg-[#4DBC1B] shadow-[0_0_12px_#4DBC1B]"
        style={{
          width: 8,
          height: 8,
          opacity: 0,
          willChange: "transform, opacity",
        }}
      />

      {/* Secondary Lagging Outer Ring (26px) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none hidden md:block rounded-full border border-[#4DBC1B]/60 shadow-[0_0_15px_rgba(77,188,27,0.25)] transition-colors duration-200"
        style={{
          width: 26,
          height: 26,
          backgroundColor: "rgba(77, 188, 27, 0.04)",
          opacity: 0,
          willChange: "transform, opacity",
        }}
      />

      {/* Click Pulse Ripple */}
      <div
        ref={pulseRef}
        className="fixed top-0 left-0 z-[9996] pointer-events-none hidden md:block rounded-full border-2 border-[#4DBC1B]"
        style={{
          width: 24,
          height: 24,
          marginLeft: -12,
          marginTop: -12,
          opacity: 0,
          willChange: "transform, opacity",
        }}
      />
    </>
  );
}
