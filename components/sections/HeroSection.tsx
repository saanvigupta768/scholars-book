"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Award } from "lucide-react";

export interface HeroSectionProps {
  heroAnchorRef?: React.RefObject<HTMLDivElement>;
  posterSlot?: React.ReactNode;
}

export function HeroSection({ heroAnchorRef, posterSlot }: HeroSectionProps) {
  return (
    <section
      aria-label="Scholar's Book Hero"
      className="relative min-h-[100svh] w-full flex items-center pt-16 sm:pt-24 pb-10 sm:pb-10 px-4 sm:px-8 overflow-x-clip hero-landscape-section"
    >
      <div className="max-w-[1440px] mx-auto w-full relative z-[10]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-10 items-center hero-landscape-grid">
          {/* SCULPTURE ANCHOR: Top on portrait mobile/tablet, Right column on desktop & landscape */}
          <div className="order-1 lg:order-2 lg:col-span-6 w-full flex items-center justify-center">
            <div
              ref={heroAnchorRef}
              data-sculpture-anchor="true"
              style={{ touchAction: "pan-y" }}
              className="relative w-full h-[31svh] min-h-[175px] max-h-[340px] sm:h-[40svh] sm:max-h-[420px] lg:h-[68svh] lg:min-h-[460px] lg:max-h-[640px] hero-landscape-anchor flex items-center justify-center"
            >
              {/* Static WebP poster placeholder / fallback renders cleanly here */}
              {posterSlot}
            </div>
          </div>

          {/* TEXT & CTAs: Below sculpture on portrait mobile/tablet, Left column on desktop & landscape */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-2 sm:space-y-5 text-left hero-landscape-copy">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mocha-surface chrome-edge text-lavender text-[11px] font-mono tracking-[0.18em] uppercase">
              <span>Verified Academic Mentorship · India</span>
            </div>

            {/* Real <h1>: Name in large Chrome Bevan */}
            <h1 className="chrome-heading text-[clamp(1.85rem,5.4vw,4.75rem)] leading-[1.03]">
              Scholar&apos;s Book
            </h1>

            {/* Headline (smaller than the name) */}
            <h2 className="font-display text-[clamp(1.1rem,2.3vw,1.95rem)] text-platinum leading-snug text-balance">
              Verified tutors. Tracked progress. Safe payments.
            </h2>

            {/* One supporting sentence */}
            <p className="text-sm sm:text-base text-platinum/85 max-w-xl leading-relaxed">
              Connect with police- and KYC-verified tutors across CBSE, ICSE, and State boards, tracked session-by-session in a 12-class register.
            </p>

            {/* Dual Pill CTAs (>= 44px touch targets, full-width on portrait phones) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/register/student"
                data-magnetic
                className="chrome-btn-fill min-h-[46px] px-6 py-3 rounded-full text-xs font-mono tracking-wider uppercase flex items-center justify-center gap-2 focus-on-mocha"
              >
                <span>I need a tutor</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/register/tutor"
                data-magnetic
                className="chrome-edge min-h-[46px] px-6 py-3 rounded-full text-xs font-mono tracking-wider uppercase text-platinum hover:bg-lavender/10 transition-colors flex items-center justify-center gap-2 focus-on-mocha"
              >
                <span>I want to teach</span>
                <ArrowUpRight className="w-4 h-4 text-lavender" />
              </Link>
            </div>

            {/* Single Yellowtail Tagline on the entire site */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
              <p className="font-script text-lavender text-2xl sm:text-3xl tracking-wide">
                learn · track · trust
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-platinum/80">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-lavender" />
                  100% KYC Checked [Demo]
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-lavender" />
                  12-Class Register [Demo]
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
