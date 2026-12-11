"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

const BallStudySphere = dynamic(() => import("@/components/hero/BallStudySphere"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-full aspect-square max-w-[90vw] flex items-center justify-center"
    >
      <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-ice/15 bg-ink-800/30 animate-pulse" />
    </div>
  ),
});

// Deterministic pseudo-random vectors so SSR & client hydration match cleanly
function getLetterVector(index: number) {
  const seed = Math.sin((index + 1) * 91.73) * 10000;
  const r1 = seed - Math.floor(seed);
  const seed2 = Math.sin((index + 1) * 43.19) * 10000;
  const r2 = seed2 - Math.floor(seed2);
  const seed3 = Math.sin((index + 1) * 17.53) * 10000;
  const r3 = seed3 - Math.floor(seed3);

  const angle = r1 * Math.PI * 2;
  const xVw = Math.cos(angle) * (8 + r2 * 14); // up to ~22vw
  const yVh = Math.sin(angle) * (5 + r3 * 7); // up to ~12vh
  const rot = (r2 - 0.5) * 50; // up to +-25deg
  return { xVw, yVh, rot };
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const sphereWrapRef = useRef<HTMLDivElement | null>(null);
  const subcopyRef = useRef<HTMLDivElement | null>(null);

  const [mountSphere, setMountSphere] = useState(false);
  const [usePoster, setUsePoster] = useState(false);

  const line1 = useMemo(() => "Scholar's".split(""), []);
  const line2 = useMemo(() => "Book".split(""), []);

  // Lazy mount sphere after first paint; render static poster when prefers-reduced-motion
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setUsePoster(true);
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMountSphere(true), { timeout: 140 });
      return () => win.cancelIdleCallback?.(id);
    } else {
      const t = window.setTimeout(() => setMountSphere(true), 40);
      return () => window.clearTimeout(t);
    }
  }, []);

  // GSAP ScrollTrigger scrubbed scatter (NO pin) over first ~70svh
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const heroEl = heroRef.current;
    if (!heroEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const letters = gsap.utils.toArray<HTMLElement>("[data-hero-letter]", heroEl);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "+=70%",
            scrub: true,
          },
        });

        letters.forEach((el, idx) => {
          const { xVw, yVh, rot } = getLetterVector(idx);
          tl.to(
            el,
            {
              x: `${xVw.toFixed(2)}vw`,
              y: `${yVh.toFixed(2)}vh`,
              rotation: rot,
              opacity: 0,
              ease: "none",
            },
            0
          );
        });

        if (sphereWrapRef.current) {
          tl.to(
            sphereWrapRef.current,
            {
              scale: 0.85,
              y: "-8vh",
              opacity: 0,
              ease: "none",
            },
            0
          );
        }

        if (subcopyRef.current) {
          tl.to(
            subcopyRef.current,
            {
              opacity: 0,
              y: "-2vh",
              ease: "none",
            },
            0
          );
        }
      }, heroRef);

      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      const ctx = gsap.context(() => {
        gsap.to(heroEl, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "+=70%",
            scrub: true,
          },
        });
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      data-theme="dark"
      aria-label="Scholar's Book Hero"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center pt-20 pb-8 px-6 sm:px-12 overflow-x-clip"
    >
      {/* Decorative 3-layer ruled torn-paper arch frame (desktop / tablet / phone) */}
      <picture
        style={{
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, #000 7%, #000 94%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, #000 7%, #000 94%, transparent 100%)",
        }}
        className="pointer-events-none select-none absolute inset-0 z-[5] w-full h-full block"
      >
        <source media="(max-width: 767px)" srcSet="/hero-frame-phone.webp" type="image/webp" />
        <source media="(max-width: 1023px)" srcSet="/hero-frame-tablet.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-frame-desktop.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-top"
        />
      </picture>

      {/* Soft ink radial scrim behind hero text so texture softens behind copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 48% at 50% 72%, rgba(20, 34, 60, 0.86) 0%, rgba(20, 34, 60, 0.45) 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto flex flex-col items-center text-center">
        {/* Centred Sphere: perfect 1:1 square, ~40svh phones / ~46svh desktop, max 90vw */}
        <div
          ref={sphereWrapRef}
          style={{ aspectRatio: "1 / 1", touchAction: "pan-y" }}
          className="relative z-[8] h-[38svh] max-h-[40svh] sm:h-[44svh] sm:max-h-[46svh] max-w-[90vw] aspect-square mb-4 sm:mb-5 flex items-center justify-center"
        >
          {usePoster ? (
            <picture
              style={{
                aspectRatio: "1 / 1",
                maskImage:
                  "radial-gradient(circle closest-side at 50% 50%, #000 0%, #000 58%, transparent 98%)",
                WebkitMaskImage:
                  "radial-gradient(circle closest-side at 50% 50%, #000 0%, #000 58%, transparent 98%)",
              }}
              className="h-full w-auto max-w-[90vw] aspect-square flex items-center justify-center"
            >
              <source
                media="(max-width: 640px)"
                srcSet="/ball-study-poster-600.webp"
                type="image/webp"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ball-study-poster-1000.webp"
                alt="Interactive typography sphere"
                className="w-full h-full object-cover"
              />
            </picture>
          ) : mountSphere ? (
            <BallStudySphere onFallbackToPoster={() => setUsePoster(true)} />
          ) : (
            <div
              aria-hidden="true"
              className="w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-ice/15 bg-ink-800/30"
            />
          )}
        </div>

        {/* Giant App Name: z-[12] above halo */}
        <h1
          aria-label="Scholar's Book"
          className="relative z-[12] font-display font-bold text-platinum tracking-[-0.04em] leading-[0.9] text-[16.5vw] sm:text-[clamp(3.75rem,10.2vw,10.5rem)] select-none"
        >
          <span aria-hidden="true" className="inline-flex flex-col sm:flex-row items-center justify-center sm:gap-[0.22em]">
            <span className="inline-flex">
              {line1.map((ch, idx) => (
                <span
                  key={`l1-${idx}`}
                  data-hero-letter
                  className="inline-block will-change-transform"
                >
                  {ch}
                </span>
              ))}
            </span>
            <span className="inline-flex">
              {line2.map((ch, idx) => (
                <span
                  key={`l2-${idx}`}
                  data-hero-letter
                  className="inline-block will-change-transform"
                >
                  {ch}
                </span>
              ))}
            </span>
          </span>
        </h1>

        {/* Helper line & Dual CTAs */}
        <div ref={subcopyRef} className="relative z-[12] mt-4 sm:mt-6 flex flex-col items-center gap-4 sm:gap-5 w-full">
          <p className="font-sans text-base sm:text-lg text-platinum/80 max-w-md">
            Find a tutor. Follow their progress.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-md sm:max-w-none">
            <Link
              href="/register/student"
              className="min-h-[46px] px-6 py-3 rounded-full bg-ice text-ink-900 font-semibold text-sm tracking-wide hover:bg-platinum transition-colors inline-flex items-center justify-center gap-2 focus-on-dark"
            >
              <span>I need a tutor</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/register/tutor"
              className="min-h-[46px] px-6 py-3 rounded-full border border-platinum/40 text-platinum font-medium text-sm tracking-wide hover:bg-ice/10 hover:border-ice transition-colors inline-flex items-center justify-center gap-2 focus-on-dark"
            >
              <span>I want to teach</span>
              <ArrowUpRight className="w-4 h-4 text-ice" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
