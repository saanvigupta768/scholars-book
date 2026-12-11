"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star, BookOpen, CheckCircle, Clock, Calendar } from "lucide-react";
import { tuitionService } from "@/lib/services/tuitionService";
import { ScholarBookSession } from "@/lib/types";
import { formatTutorDisplayName } from "@/lib/utils/displayCopy";

export interface ScholarsBookSectionProps {
  sectionRef?: React.RefObject<HTMLElement>;
  activeSpreadExternal?: number | null;
  flipProgressExternal?: number; // 0..1 continuous progress within spread
  onDataReady?: () => void;
}

function SessionPageContent({
  session,
  tutorName,
}: {
  session: ScholarBookSession;
  tutorName: string;
}) {
  return (
    <div className="h-full flex flex-col justify-between p-5 sm:p-7 relative overflow-hidden text-mocha-ink">
      {/* Subtle watermark positioned cleanly at top-right beneath header */}
      <div
        aria-hidden="true"
        className="absolute right-5 top-14 font-display text-6xl sm:text-7xl text-mocha/[0.06] pointer-events-none select-none"
      >
        #{session.sessionNumber}
      </div>

      <div>
        <div className="flex items-center justify-between pb-3 border-b border-mocha/15 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-mocha-ink" />
            <span className="font-mono text-xs font-medium text-mocha-ink uppercase tracking-wider">
              Session {session.sessionNumber} of 12
            </span>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-medium flex items-center gap-1 border border-mocha/15">
            <CheckCircle className="w-3 h-3" />
            {session.status === "completed" ? "Verified [Demo]" : "Scheduled [Demo]"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-mono text-mocha-shade">
          <span className="flex items-center gap-1 bg-platinum-highlight px-2.5 py-1 rounded-xl border border-mocha/15">
            <Calendar className="w-3.5 h-3.5 text-mocha-ink" /> {session.date}
          </span>
          <span className="flex items-center gap-1 bg-platinum-highlight px-2.5 py-1 rounded-xl border border-mocha/15">
            <Clock className="w-3.5 h-3.5 text-mocha-ink" /> {session.startTime} – {session.endTime}
          </span>
        </div>

        <div className="mb-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-mocha-shade block mb-1">
            Curriculum Topic Covered:
          </span>
          <h4 className="font-display text-base sm:text-lg text-mocha-ink leading-snug">
            {session.topic}
          </h4>
        </div>

        <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/15 mb-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-mocha-ink font-medium block mb-1">
            {tutorName} Remarks:
          </span>
          <p className="text-xs sm:text-sm text-mocha-shade italic leading-relaxed">
            &ldquo;{session.tutorRemarks}&rdquo;
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-mocha/15 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < session.rating ? "fill-mocha text-mocha" : "text-mocha/25"
              }`}
            />
          ))}
          <span className="text-xs font-mono text-mocha-ink font-medium ml-1">
            {session.rating}.0
          </span>
        </div>
        <span className="text-[11px] font-mono text-mocha-ink font-medium">
          {session.parentSignOff ? "✓ Parent Signed Off" : "Pending Sign-Off"}
        </span>
      </div>
    </div>
  );
}

export function ScholarsBookSection({
  sectionRef,
  activeSpreadExternal = null,
  flipProgressExternal = 0,
  onDataReady,
}: ScholarsBookSectionProps) {
  const [sessions, setSessions] = useState<ScholarBookSession[]>([]);
  const [tutorDisplay, setTutorDisplay] = useState("Mentor A. (Demo Tutor)");
  const [manualPairIndex, setManualPairIndex] = useState(0);
  const onDataReadyRef = React.useRef(onDataReady);
  onDataReadyRef.current = onDataReady;

  useEffect(() => {
    let mounted = true;
    tuitionService.getTuition("He0111ya-Ro2512Sh_").then((agreement) => {
      if (!mounted || !agreement) return;
      setSessions(agreement.sessions);
      setTutorDisplay(formatTutorDisplayName(agreement.tutorName));
      requestAnimationFrame(() => {
        onDataReadyRef.current?.();
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  const totalPairs = Math.max(1, Math.ceil(sessions.length / 2));
  const activePair =
    activeSpreadExternal !== null
      ? Math.max(0, Math.min(totalPairs - 1, activeSpreadExternal))
      : manualPairIndex;

  const leftSession = sessions[activePair * 2];
  const rightSession = sessions[activePair * 2 + 1];
  const nextLeftSession = sessions[Math.min(totalPairs - 1, activePair + 1) * 2];

  // Smooth CSS-3D page turn angle driven by scroll progress within current spread
  const turnAngle =
    activeSpreadExternal !== null && activePair < totalPairs - 1
      ? -Math.min(1, Math.max(0, flipProgressExternal)) * 180
      : 0;

  return (
    <section
      id="scholars-book"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-24 px-4 sm:px-10 relative z-[30] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            Signature Feature • Live Mock Ledger
          </div>
          <h2 className="chrome-heading text-[clamp(2rem,4vw,3.35rem)] overflow-hidden">
            <span data-reveal-line className="block">
              The Interactive Scholar&apos;s Book
            </span>
          </h2>
          <div className="overflow-hidden">
            <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed">
              Scroll to turn the 3D pages through all 12 verified sessions, or select any spread below.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {Array.from({ length: totalPairs }).map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setManualPairIndex(idx)}
                className={`px-3 py-1 rounded-full font-mono text-xs transition-all focus-on-mocha ${
                  activePair === idx
                    ? "bg-lavender text-mocha-ink font-medium shadow-lavender-glow"
                    : "mocha-surface text-platinum/90 hover:text-lavender"
                }`}
              >
                Sessions {idx * 2 + 1}–{idx * 2 + 2}
              </button>
            ))}
          </div>
        </div>

        {/* CSS-3D Open Book Stage */}
        <div className="max-w-5xl mx-auto relative">
          <div className="mocha-surface metallic-border-frame rounded-4xl p-3 sm:p-6 relative shadow-depth-mocha overflow-hidden">
            {/* Book Spine */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-mocha-deep via-mocha-warm/60 to-mocha-deep z-20 border-x border-platinum/25 rounded-sm"
            />

            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 relative overflow-hidden rounded-3xl"
              style={{ perspective: "3000px" }}
            >
              {/* Left Static Page */}
              <div className="platinum-surface metallic-border-frame min-h-[410px]">
                {leftSession && (
                  <SessionPageContent session={leftSession} tutorName={tutorDisplay} />
                )}
              </div>

              {/* Right Page + 3D Turning Leaf Overlay on md+ */}
              <div className="relative min-h-[410px]">
                <div className="platinum-surface metallic-border-frame h-full min-h-[410px]">
                  {rightSession && (
                    <SessionPageContent session={rightSession} tutorName={tutorDisplay} />
                  )}
                </div>

                {/* CSS-3D Flipping Page Sheet (turns with scroll progress) */}
                {rightSession && nextLeftSession && turnAngle < -1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute inset-y-2 inset-x-0 origin-left pointer-events-none z-30"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${turnAngle.toFixed(2)}deg) scale(${(
                        1 - Math.sin((Math.abs(turnAngle) * Math.PI) / 180) * 0.18
                      ).toFixed(3)})`,
                    }}
                  >
                    {/* Front of turning sheet */}
                    <div
                      className="absolute inset-0 platinum-surface metallic-border-frame overflow-hidden"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <SessionPageContent session={rightSession} tutorName={tutorDisplay} />
                    </div>
                    {/* Back of turning sheet (next left page) */}
                    <div
                      className="absolute inset-0 platinum-surface metallic-border-frame overflow-hidden"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      <SessionPageContent session={nextLeftSession} tutorName={tutorDisplay} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between pt-5 px-2">
              <button
                type="button"
                onClick={() => setManualPairIndex(Math.max(0, activePair - 1))}
                disabled={activePair === 0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-platinum/55 text-platinum hover:bg-lavender/15 disabled:opacity-35 disabled:pointer-events-none text-xs font-mono transition-all focus-on-mocha"
              >
                <ChevronLeft className="w-4 h-4 text-lavender" />
                <span>Previous Pages</span>
              </button>

              <div className="font-mono text-xs text-platinum/90">
                Spread <span className="text-lavender font-medium">{activePair + 1}</span> of {totalPairs}
              </div>

              <button
                type="button"
                onClick={() => setManualPairIndex(Math.min(totalPairs - 1, activePair + 1))}
                disabled={activePair === totalPairs - 1}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-platinum/55 text-platinum hover:bg-lavender/15 disabled:opacity-35 disabled:pointer-events-none text-xs font-mono transition-all focus-on-mocha"
              >
                <span>Next Pages</span>
                <ChevronRight className="w-4 h-4 text-lavender" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
