"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { SmartMatchingSection } from "@/components/sections/SmartMatchingSection";
import { ScholarsBookSection } from "@/components/sections/ScholarsBookSection";
import { TrustAndSafetySection } from "@/components/sections/TrustAndSafetySection";
import { PaymentsAndWalletSection } from "@/components/sections/PaymentsAndWalletSection";
import { ForTutorsSection } from "@/components/sections/ForTutorsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ChromeCursorAndMagnetic } from "@/components/common/ChromeCursorAndMagnetic";

// Dynamically import three.js ParticleBookCanvas after first paint
const ParticleBookCanvas = dynamic(
  () => import("@/components/3d/ParticleBookCanvas"),
  { ssr: false }
);

export function LandingExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroAnchorRef = useRef<HTMLDivElement | null>(null);

  const howItWorksRef = useRef<HTMLElement | null>(null);
  const smartMatchingRef = useRef<HTMLElement | null>(null);
  const scholarsBookRef = useRef<HTMLElement | null>(null);
  const finalCtaRef = useRef<HTMLDivElement | null>(null);

  const [bookSpread, setBookSpread] = useState<number | null>(null);
  const [bookFlipProgress, setBookFlipProgress] = useState<number>(0);

  // Lazy post-paint activation for 3D sculpture so HTML LCP is immediate
  const [mount3D, setMount3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const [usePosterFallback, setUsePosterFallback] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMount3D(true), { timeout: 120 });
      return () => win.cancelIdleCallback?.(id);
    } else {
      const t = window.setTimeout(() => setMount3D(true), 40);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (howItWorksRef.current) {
          const lineEl = howItWorksRef.current.querySelector("[data-how-line]");
          if (lineEl) {
            gsap.fromTo(
              lineEl,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: howItWorksRef.current,
                  start: "top 65%",
                  end: "bottom 75%",
                  scrub: true,
                },
              }
            );
          }
        }

        if (smartMatchingRef.current) {
          const leftCard = smartMatchingRef.current.querySelector("[data-match-left]");
          const rightCard = smartMatchingRef.current.querySelector("[data-match-right]");
          if (leftCard && rightCard) {
            gsap.fromTo(
              leftCard,
              { x: -42, opacity: 0.7 },
              {
                x: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: smartMatchingRef.current,
                  start: "top 80%",
                  end: "top 35%",
                  scrub: true,
                },
              }
            );
            gsap.fromTo(
              rightCard,
              { x: 42, opacity: 0.7 },
              {
                x: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: smartMatchingRef.current,
                  start: "top 80%",
                  end: "top 35%",
                  scrub: true,
                },
              }
            );
          }
        }

        if (scholarsBookRef.current) {
          ScrollTrigger.create({
            trigger: scholarsBookRef.current,
            start: "top 6%",
            end: "+=140%",
            pin: true,
            scrub: true,
            anticipatePin: 1,
            onEnter: () => setBookSpread(0),
            onLeave: () => {
              setBookSpread(null);
              setBookFlipProgress(0);
            },
            onEnterBack: () => setBookSpread(5),
            onLeaveBack: () => {
              setBookSpread(null);
              setBookFlipProgress(0);
            },
            onUpdate: (self) => {
              const totalSpreads = 5;
              const scaled = self.progress * totalSpreads;
              const spreadIdx = Math.min(totalSpreads, Math.floor(scaled));
              const localProgress = scaled - spreadIdx;
              setBookSpread(spreadIdx);
              setBookFlipProgress(localProgress);
            },
          });
        }

        const revealLines = gsap.utils.toArray<HTMLElement>("[data-reveal-line]");
        revealLines.forEach((line) => {
          gsap.fromTo(
            line,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: line,
                start: "top 92%",
                once: true,
              },
            }
          );
        });

        const revealCards = gsap.utils.toArray<HTMLElement>("[data-reveal-card]");
        revealCards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
              },
            }
          );
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const showPoster = usePosterFallback || !is3DReady;

  const posterSlot = (
    <div aria-hidden="true" className="w-full h-full flex items-center justify-center pointer-events-none select-none">
      {showPoster && (
        <picture className="w-full h-full flex items-center justify-center">
          <source media="(max-width: 820px)" srcSet="/hero-poster-800.webp" type="image/webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-poster-1440.webp"
            alt=""
            width={720}
            height={540}
            decoding="async"
            style={{
              maskImage: "radial-gradient(ellipse 68% 68% at 50% 50%, #000 52%, transparent 98%)",
              WebkitMaskImage: "radial-gradient(ellipse 68% 68% at 50% 50%, #000 52%, transparent 98%)",
            }}
            className="w-full h-full object-contain max-h-full opacity-90"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        </picture>
      )}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-poster-800.webp"
          alt="Scholar's Book open book sculpture"
          className="w-full h-full object-contain"
        />
      </noscript>
    </div>
  );

  return (
    <>
      {mount3D && !usePosterFallback && (
        <ParticleBookCanvas
          anchorRef={heroAnchorRef}
          onReady={() => setIs3DReady(true)}
          onFallback={() => setUsePosterFallback(true)}
        />
      )}
      <ChromeCursorAndMagnetic />
      <div ref={containerRef} className="flex flex-col w-full relative z-[10]">
        <HeroSection heroAnchorRef={heroAnchorRef} posterSlot={posterSlot} />
        <HowItWorksSection sectionRef={howItWorksRef} />
        <SmartMatchingSection sectionRef={smartMatchingRef} />
        <ScholarsBookSection
          sectionRef={scholarsBookRef}
          activeSpreadExternal={bookSpread}
          flipProgressExternal={bookFlipProgress}
          onDataReady={() => ScrollTrigger.refresh()}
        />
        <TrustAndSafetySection />
        <PaymentsAndWalletSection />
        <ForTutorsSection />
        <FaqSection finalCtaRef={finalCtaRef} />
      </div>
    </>
  );
}
