"use client";

import React, { useEffect, useRef, useState } from "react";
import { DeviceTier, SceneController } from "@/lib/three/SceneController";

export interface ParticleBookCanvasProps {
  anchorRef: React.RefObject<HTMLDivElement>;
  onReady?: () => void;
  onFallback?: () => void;
  onTierChange?: (tier: DeviceTier) => void;
}

export function detectDeviceTier(): DeviceTier {
  if (typeof window === "undefined") return "none";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return "none";

  // Respect Save-Data preference
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return "none";

  // Check WebGL availability without leaking an extra context
  if (!window.WebGLRenderingContext) return "none";

  const width = window.innerWidth;
  const mem = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  if (mem <= 2 || cores <= 2) return "low";
  if (width < 640) return "phone";
  if (width < 1024) return "tablet";
  if (mem >= 8 && cores >= 8 && width >= 1280) return "high";
  return "laptop";
}

export default function ParticleBookCanvas({
  anchorRef,
  onReady,
  onFallback,
  onTierChange,
}: ParticleBookCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<SceneController | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [activeTier, setActiveTier] = useState<DeviceTier>("none");

  const onReadyRef = useRef(onReady);
  const onFallbackRef = useRef(onFallback);
  const onTierChangeRef = useRef(onTierChange);
  onReadyRef.current = onReady;
  onFallbackRef.current = onFallback;
  onTierChangeRef.current = onTierChange;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const tier = detectDeviceTier();
    setActiveTier(tier);
    onTierChangeRef.current?.(tier);

    if (tier === "none") {
      onFallbackRef.current?.();
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let skipIntro = false;
    try {
      skipIntro = window.sessionStorage.getItem("sb_intro_seen") === "1";
      window.sessionStorage.setItem("sb_intro_seen", "1");
    } catch {
      skipIntro = false;
    }

    let controller: SceneController;
    try {
      controller = new SceneController({
        canvas,
        initialTier: tier,
        reducedMotion,
        skipIntro,
        onTierDowngrade: (newTier) => {
          setActiveTier(newTier);
          onTierChangeRef.current?.(newTier);
        },
        onContextLost: () => setContextLost(true),
        onContextRestored: () => setContextLost(false),
      });
    } catch {
      onFallbackRef.current?.();
      return;
    }

    controller.setAnchor(anchorRef.current);
    controllerRef.current = controller;
    onReadyRef.current?.();

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, [anchorRef]);

  if (contextLost) return null;

  return (
    <canvas
      ref={canvasRef}
      data-active-tier={activeTier}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-[1] pointer-events-none"
    />
  );
}
