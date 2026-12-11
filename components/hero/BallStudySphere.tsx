"use client";

import React, { useEffect, useRef, useState } from "react";
import { TextPathStudies } from "@/src/shaders/text-path-studies/TextPathStudies";
import "@/src/shaders/threeui.css";

export interface BallStudySphereProps {
  onFallbackToPoster?: () => void;
}

export default function BallStudySphere({ onFallbackToPoster }: BallStudySphereProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const fallbackRef = useRef(onFallbackToPoster);
  fallbackRef.current = onFallbackToPoster;

  // Pause rendering / unmount heavy iframe work when off-screen or tab hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    const onVis = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Phone FPS monitor: if average FPS stays < 24 for 3 seconds, swap to static poster
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 768) return;
    if (!isVisible || !isTabActive) return;

    let rafId = 0;
    let frames = 0;
    let lowStart: number | null = null;
    let windowStart = performance.now();

    const tick = (now: number) => {
      frames++;
      const elapsed = now - windowStart;
      if (elapsed >= 500) {
        const fps = (frames * 1000) / elapsed;
        if (fps < 24) {
          if (lowStart === null) lowStart = now;
          else if (now - lowStart >= 3000) {
            fallbackRef.current?.();
            return;
          }
        } else {
          lowStart = null;
        }
        frames = 0;
        windowStart = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, isTabActive]);

  const shouldRenderActive = isVisible && isTabActive;

  return (
    <div
      ref={containerRef}
      style={{
        aspectRatio: "1 / 1",
        touchAction: "pan-y",
        maskImage:
          "radial-gradient(circle closest-side at 50% 50%, #000 0%, #000 58%, transparent 98%)",
        WebkitMaskImage:
          "radial-gradient(circle closest-side at 50% 50%, #000 0%, #000 58%, transparent 98%)",
      }}
      className="h-full w-auto max-w-[90vw] aspect-square relative mx-auto select-none"
    >
      {shouldRenderActive && (
        <TextPathStudies
          variant="ball-study"
          mode="dark"
          scale={1.00}
          opacity={1.00}
          hue={0}
          saturation={1.00}
          brightness={1.00}
        />
      )}
    </div>
  );
}
