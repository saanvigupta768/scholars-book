"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star, BookOpen, CheckCircle, Clock, Calendar } from "lucide-react";
import { tuitionService } from "@/lib/services/tuitionService";
import { ScholarBookSession } from "@/lib/types";
import { formatTutorDisplayName } from "@/lib/utils/displayCopy";

export interface ScholarsBookSectionProps {
  sectionRef?: React.RefObject<HTMLElement>;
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
    <div className="h-full flex flex-col justify-between p-5 sm:p-7 relative overflow-hidden text-ink-900 select-none">
      {/* Subtle watermark positioned cleanly at top-right beneath header */}
      <div
        aria-hidden="true"
        className="absolute right-5 top-14 font-display text-6xl sm:text-7xl text-ink-900/[0.06] pointer-events-none select-none"
      >
        #{session.sessionNumber}
      </div>

      <div>
        <div className="flex items-center justify-between pb-3 border-b border-ink-900/15 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-ink-900" />
            <span className="font-mono text-xs font-medium text-ink-900 uppercase tracking-wider">
              Session {session.sessionNumber} of 12
            </span>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-ice text-ink-900 font-medium flex items-center gap-1 border border-ink-900/15">
            <CheckCircle className="w-3 h-3" />
            {session.status === "completed" ? "Verified" : "Scheduled"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-mono text-ink-700">
          <span className="flex items-center gap-1 bg-platinum px-2.5 py-1 rounded-xl border border-ink-900/15">
            <Calendar className="w-3.5 h-3.5 text-ink-900" /> {session.date}
          </span>
          <span className="flex items-center gap-1 bg-platinum px-2.5 py-1 rounded-xl border border-ink-900/15">
            <Clock className="w-3.5 h-3.5 text-ink-900" /> {session.startTime} – {session.endTime}
          </span>
        </div>

        <div className="mb-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-ink-700 block mb-1">
            Curriculum Topic Covered:
          </span>
          <h4 className="font-display text-base sm:text-lg text-ink-900 leading-snug">
            {session.topic}
          </h4>
        </div>

        <div className="p-3.5 rounded-2xl bg-platinum/90 border border-ink-900/15 mb-3">
          <span className="text-[10px] uppercase font-mono tracking-wider text-ink-900 font-medium block mb-1">
            {tutorName} Remarks:
          </span>
          <p className="text-xs sm:text-sm text-ink-700 italic leading-relaxed">
            &ldquo;{session.tutorRemarks}&rdquo;
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-ink-900/15 flex items-center justify-between">
        <div className="flex items-center gap-1" aria-label={`Rated ${session.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < session.rating
                  ? "fill-ink-900 text-ink-900"
                  : "fill-transparent text-ink-900/25"
              }`}
            />
          ))}
          <span className="text-xs font-mono text-ink-900 font-medium ml-1">
            {session.rating}.0
          </span>
        </div>
        <span className="text-[11px] font-mono text-ink-900 font-medium">
          {session.parentSignOff ? "✓ Parent Signed Off" : "Pending Sign-Off"}
        </span>
      </div>
    </div>
  );
}

export function ScholarsBookSection({
  sectionRef,
  onDataReady,
}: ScholarsBookSectionProps) {
  const [sessions, setSessions] = useState<ScholarBookSession[]>([]);
  const [tutorDisplay, setTutorDisplay] = useState("Mentor A.");
  const [activeSpread, setActiveSpread] = useState(0); // 0..5 for desktop two-page
  const [mobilePage, setMobilePage] = useState(0); // 0..11 for <768px single-page
  const [turningLeaves, setTurningLeaves] = useState<Set<number>>(new Set());
  const [mobileTurning, setMobileTurning] = useState<"next" | "prev" | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lowEndDevice, setLowEndDevice] = useState(false);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const timersRef = useRef<number[]>([]);
  const onDataReadyRef = useRef(onDataReady);
  onDataReadyRef.current = onDataReady;

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    const checkEnv = () => {
      setIsMobile(window.innerWidth < 768);
      setPrefersReducedMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
      const nav = navigator as Navigator & { deviceMemory?: number };
      const mem = nav.deviceMemory;
      const cores = navigator.hardwareConcurrency;
      setLowEndDevice(
        (typeof mem === "number" && mem <= 2) ||
          (typeof cores === "number" && cores <= 4 && window.innerWidth < 768)
      );
    };
    checkEnv();
    window.addEventListener("resize", checkEnv);
    return () => window.removeEventListener("resize", checkEnv);
  }, []);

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
      clearTimers();
    };
  }, []);

  const totalSpreads = Math.max(1, Math.ceil(sessions.length / 2));
  const totalLeaves = Math.max(0, totalSpreads - 1);

  const goToSpread = useCallback(
    (targetSpread: number) => {
      if (isFlipping) return;
      const clamped = Math.max(0, Math.min(totalSpreads - 1, targetSpread));
      if (clamped === activeSpread) return;

      if (prefersReducedMotion) {
        setIsFlipping(true);
        setActiveSpread(clamped);
        const t = window.setTimeout(() => setIsFlipping(false), 220);
        timersRef.current.push(t);
        return;
      }

      setIsFlipping(true);
      const diff = clamped - activeSpread;
      const stepCount = Math.abs(diff);
      const staggerMs = 120;

      for (let s = 0; s < stepCount; s++) {
        const nextSpread = diff > 0 ? activeSpread + s + 1 : activeSpread - s - 1;
        const leafIdx = diff > 0 ? activeSpread + s : activeSpread - s - 1;

        const tStart = window.setTimeout(() => {
          setTurningLeaves((prev) => {
            const copy = new Set(prev);
            copy.add(leafIdx);
            return copy;
          });
          setActiveSpread(nextSpread);
        }, s * staggerMs);

        const tEnd = window.setTimeout(() => {
          setTurningLeaves((prev) => {
            const copy = new Set(prev);
            copy.delete(leafIdx);
            return copy;
          });
        }, s * staggerMs + 900);

        timersRef.current.push(tStart, tEnd);
      }

      const tDone = window.setTimeout(() => {
        setIsFlipping(false);
      }, (stepCount - 1) * staggerMs + 920);
      timersRef.current.push(tDone);
    },
    [activeSpread, isFlipping, prefersReducedMotion, totalSpreads]
  );

  const goToMobilePage = useCallback(
    (targetPage: number) => {
      if (isFlipping || sessions.length === 0) return;
      const clamped = Math.max(0, Math.min(sessions.length - 1, targetPage));
      if (clamped === mobilePage) return;

      if (prefersReducedMotion) {
        setIsFlipping(true);
        setMobilePage(clamped);
        const t = window.setTimeout(() => setIsFlipping(false), 220);
        timersRef.current.push(t);
        return;
      }

      setIsFlipping(true);
      setMobileTurning(clamped > mobilePage ? "next" : "prev");
      const tMid = window.setTimeout(() => {
        setMobilePage(clamped);
      }, 450);
      const tDone = window.setTimeout(() => {
        setMobileTurning(null);
        setIsFlipping(false);
      }, 920);
      timersRef.current.push(tMid, tDone);
    },
    [isFlipping, mobilePage, prefersReducedMotion, sessions.length]
  );

  const handlePrev = useCallback(() => {
    if (isMobile) goToMobilePage(mobilePage - 1);
    else goToSpread(activeSpread - 1);
  }, [activeSpread, goToMobilePage, goToSpread, isMobile, mobilePage]);

  const handleNext = useCallback(() => {
    if (isMobile) goToMobilePage(mobilePage + 1);
    else goToSpread(activeSpread + 1);
  }, [activeSpread, goToMobilePage, goToSpread, isMobile, mobilePage]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const liveAnnouncement = isMobile
    ? `Session ${mobilePage + 1} of ${sessions.length || 12}`
    : `Sessions ${activeSpread * 2 + 1} and ${Math.min(
        sessions.length || 12,
        activeSpread * 2 + 2
      )} of ${sessions.length || 12}`;

  const leafTurnClass = lowEndDevice
    ? "logbook-leaf-turning-lowend"
    : "logbook-leaf-turning";

  return (
    <section
      data-theme="dark"
      id="scholars-book"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-24 px-4 sm:px-10 relative z-[30] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice/15 border border-platinum/35 text-ice text-xs font-mono tracking-widest uppercase">
            Signature Feature • Session Ledger
          </div>
          <h2 className="ink-heading text-[clamp(2rem,4vw,3.35rem)]">
            <span data-reveal-line className="block">
              The Interactive Scholar&apos;s Book
            </span>
          </h2>
          <p data-reveal-line className="text-sm sm:text-base text-platinum/80 leading-relaxed">
            Tap Next to turn the page, or choose a spread.
          </p>

          {/* Spread Tabs (horizontally scrollable on <768px) */}
          <div className="flex items-center md:flex-wrap md:justify-center gap-2 pt-2 overflow-x-auto md:overflow-visible pb-2 px-1">
            {Array.from({ length: totalSpreads }).map((_, idx) => {
              const isSelected = isMobile
                ? Math.floor(mobilePage / 2) === idx
                : activeSpread === idx;
              return (
                <button
                  type="button"
                  key={idx}
                  disabled={isFlipping}
                  onClick={() => {
                    if (isMobile) goToMobilePage(idx * 2);
                    else goToSpread(idx);
                  }}
                  className={`flex-shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors focus-on-dark disabled:cursor-wait ${
                    isSelected
                      ? "bg-ice text-ink-900 font-semibold shadow-depth-card"
                      : "ink-card-dark text-platinum/90 hover:text-ice"
                  }`}
                >
                  Sessions {idx * 2 + 1}–{idx * 2 + 2}
                </button>
              );
            })}
          </div>
        </div>

        {/* Polite screen-reader announcement */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {liveAnnouncement}
        </div>

        {/* CSS 3D Open Book Stage */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={{ touchAction: "pan-y" }}
          aria-label="Interactive Scholar's Book 12-session ledger"
          className="max-w-5xl mx-auto relative focus-on-dark rounded-4xl"
        >
          <div className="ink-card-dark rounded-4xl p-3 sm:p-6 relative shadow-depth-card">
            {/* Desktop & Tablet (>= 768px): Two-page CSS 3D book */}
            <div
              className="hidden md:block relative w-full min-h-[430px]"
              style={{ perspective: "1800px" }}
            >
              {/* Visible Center Spine */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-r from-ink-950 via-ink-700 to-ink-950 z-40 border-x border-platinum/20 rounded-sm pointer-events-none shadow-inner"
              />

              {/* Base Left Page (Spread 0 left page) */}
              <div
                role="group"
                aria-roledescription="page"
                aria-label={`Session ${sessions[0]?.sessionNumber || 1} of 12`}
                className="absolute top-0 bottom-0 left-0 w-1/2 rounded-l-3xl border border-ink-900/15 logbook-leaf-resting overflow-hidden"
                style={{
                  transition: prefersReducedMotion ? "opacity 200ms ease" : undefined,
                }}
              >
                {sessions[0] && (
                  <SessionPageContent session={sessions[0]} tutorName={tutorDisplay} />
                )}
              </div>

              {/* Base Right Page (Final Spread right page) */}
              <div
                role="group"
                aria-roledescription="page"
                aria-label={`Session ${
                  sessions[sessions.length - 1]?.sessionNumber || 12
                } of 12`}
                className="absolute top-0 bottom-0 right-0 w-1/2 rounded-r-3xl border border-ink-900/15 logbook-leaf-resting overflow-hidden"
              >
                {sessions[sessions.length - 1] && (
                  <SessionPageContent
                    session={sessions[sessions.length - 1]}
                    tutorName={tutorDisplay}
                  />
                )}
              </div>

              {/* Cast shadow over underlying right page during flip */}
              {turningLeaves.size > 0 && !prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 right-0 w-1/2 rounded-r-3xl z-20 bg-gradient-to-r from-ink-950/45 via-ink-950/15 to-transparent logbook-shadow-turning"
                />
              )}

              {/* Turnable Paper Leaves (0..4) */}
              {Array.from({ length: totalLeaves }).map((_, leafIdx) => {
                const isTurned = leafIdx < activeSpread;
                const isTurning = turningLeaves.has(leafIdx);
                const frontSession = sessions[leafIdx * 2 + 1];
                const backSession = sessions[(leafIdx + 1) * 2];

                const stackZ = isTurning
                  ? 50
                  : isTurned
                    ? 10 + leafIdx
                    : 20 + (totalLeaves - leafIdx);

                return (
                  <div
                    key={leafIdx}
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      left: "50%",
                      width: "50%",
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      zIndex: stackZ,
                      transform: isTurned ? "rotateY(-180deg)" : "rotateY(0deg)",
                      transition: prefersReducedMotion
                        ? "opacity 200ms ease"
                        : "transform 900ms cubic-bezier(0.645, 0.045, 0.355, 1)",
                      pointerEvents: "none",
                    }}
                  >
                    {/* Subtle paper curl wrapper */}
                    <div
                      className={`w-full h-full relative ${
                        isTurning && !prefersReducedMotion ? "logbook-curl-turning" : ""
                      }`}
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {/* FRONT FACE (right-hand page of spread leafIdx) */}
                      <div
                        role="group"
                        aria-roledescription="page"
                        aria-label={`Session ${frontSession?.sessionNumber ?? leafIdx * 2 + 2} of 12`}
                        aria-hidden={isTurned}
                        className={`absolute inset-0 rounded-r-3xl border border-ink-900/15 overflow-hidden ${
                          isTurning ? leafTurnClass : "logbook-leaf-resting"
                        }`}
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          backgroundImage: isTurning
                            ? "linear-gradient(90deg, rgba(11,20,36,0.18) 0%, rgba(229,228,226,0) 28%, rgba(255,255,255,0.2) 100%)"
                            : "linear-gradient(90deg, rgba(11,20,36,0.08) 0%, transparent 14%)",
                        }}
                      >
                        {frontSession && (
                          <SessionPageContent
                            session={frontSession}
                            tutorName={tutorDisplay}
                          />
                        )}
                      </div>

                      {/* BACK FACE (left-hand page of spread leafIdx + 1) */}
                      <div
                        role="group"
                        aria-roledescription="page"
                        aria-label={`Session ${backSession?.sessionNumber ?? (leafIdx + 1) * 2 + 1} of 12`}
                        aria-hidden={!isTurned}
                        className={`absolute inset-0 rounded-l-3xl border border-ink-900/15 overflow-hidden ${
                          isTurning ? leafTurnClass : "logbook-leaf-resting"
                        }`}
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                          backgroundImage: isTurning
                            ? "linear-gradient(270deg, rgba(11,20,36,0.18) 0%, rgba(229,228,226,0) 28%, rgba(255,255,255,0.2) 100%)"
                            : "linear-gradient(270deg, rgba(11,20,36,0.08) 0%, transparent 14%)",
                        }}
                      >
                        {backSession && (
                          <SessionPageContent
                            session={backSession}
                            tutorName={tutorDisplay}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Phone (< 768px): Single-page notepad mode */}
            <div
              className="md:hidden relative min-h-[410px]"
              style={{ perspective: "1800px" }}
            >
              <div
                role="group"
                aria-roledescription="page"
                aria-label={`Session ${mobilePage + 1} of ${sessions.length || 12}`}
                style={{
                  transformOrigin: "left center",
                  transform:
                    mobileTurning && !prefersReducedMotion
                      ? mobileTurning === "next"
                        ? "rotateY(-26deg) skewY(-1.2deg)"
                        : "rotateY(20deg) skewY(1deg)"
                      : "rotateY(0deg)",
                  opacity: mobileTurning && prefersReducedMotion ? 0.35 : 1,
                  transition: prefersReducedMotion
                    ? "opacity 200ms ease"
                    : "transform 450ms cubic-bezier(0.645, 0.045, 0.355, 1)",
                }}
                className={`rounded-3xl border border-ink-900/15 min-h-[410px] overflow-hidden ${
                  mobileTurning ? leafTurnClass : "logbook-leaf-resting"
                }`}
              >
                {sessions[mobilePage] && (
                  <SessionPageContent
                    session={sessions[mobilePage]}
                    tutorName={tutorDisplay}
                  />
                )}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between pt-5 px-1 sm:px-2 gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={isFlipping || (isMobile ? mobilePage === 0 : activeSpread === 0)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-platinum/45 text-platinum hover:bg-ice/15 disabled:opacity-35 disabled:pointer-events-none text-xs font-mono transition-colors focus-on-dark"
              >
                <ChevronLeft className="w-4 h-4 text-ice" />
                <span>Previous</span>
              </button>

              <div className="font-mono text-xs text-platinum/90 text-center">
                {isMobile ? (
                  <>
                    Session <span className="text-ice font-semibold">{mobilePage + 1}</span> of{" "}
                    {sessions.length || 12}
                  </>
                ) : (
                  <>
                    Spread <span className="text-ice font-semibold">{activeSpread + 1}</span> of{" "}
                    {totalSpreads}
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={
                  isFlipping ||
                  (isMobile
                    ? mobilePage >= Math.max(0, sessions.length - 1)
                    : activeSpread >= totalSpreads - 1)
                }
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-platinum/45 text-platinum hover:bg-ice/15 disabled:opacity-35 disabled:pointer-events-none text-xs font-mono transition-colors focus-on-dark"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 text-ice" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
