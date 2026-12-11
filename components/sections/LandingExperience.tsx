"use client";

import React, { useEffect, useRef } from "react";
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

export function LandingExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const howItWorksRef = useRef<HTMLElement | null>(null);
  const smartMatchingRef = useRef<HTMLElement | null>(null);
  const scholarsBookRef = useRef<HTMLElement | null>(null);
  const finalCtaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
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

  return (
    <div ref={containerRef} className="flex flex-col w-full relative z-[10]">
      <HeroSection />
      <HowItWorksSection sectionRef={howItWorksRef} />
      <SmartMatchingSection sectionRef={smartMatchingRef} />
      <ScholarsBookSection
        sectionRef={scholarsBookRef}
        onDataReady={() => ScrollTrigger.refresh()}
      />
      <TrustAndSafetySection />
      <PaymentsAndWalletSection />
      <ForTutorsSection />
      <FaqSection finalCtaRef={finalCtaRef} />
    </div>
  );
}
