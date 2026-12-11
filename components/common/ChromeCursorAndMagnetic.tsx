"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Desktop-only polish:
 * - Active ONLY when (hover: hover) and (pointer: fine) and not prefers-reduced-motion
 * - Small chrome ring cursor with soft lavender trail
 * - Magnetic lean on [data-magnetic] buttons
 */
export function ChromeCursorAndMagnetic() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let trailX = -100;
    let trailY = -100;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    // Magnetic button listeners
    const magneticEls = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups: Array<() => void> = [];

    magneticEls.forEach((el) => {
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.22;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        el.style.transform = "";
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      });
    });

    const tick = () => {
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;
      trailX += (targetX - trailX) * 0.11;
      trailY += (targetY - trailY) * 0.11;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 11}px, ${ringY - 11}px, 0)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX - 18}px, ${trailY - 18}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div
        ref={trailRef}
        className="w-9 h-9 rounded-full opacity-35"
        style={{
          background: "radial-gradient(circle, rgba(230,224,240,0.65) 0%, transparent 72%)",
          transform: "translate3d(-100px, -100px, 0)",
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[22px] h-[22px] rounded-full border border-lavender/80 shadow-[0_0_10px_rgba(230,224,240,0.45)]"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
      />
    </div>
  );
}
