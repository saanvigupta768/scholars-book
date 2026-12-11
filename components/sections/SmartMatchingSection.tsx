"use client";

import React, { useState } from "react";
import { Sparkles, Check, CheckCircle2, User, GraduationCap, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/Card";

export interface SmartMatchingSectionProps {
  sectionRef?: React.RefObject<HTMLElement>;
}

export function SmartMatchingSection({ sectionRef }: SmartMatchingSectionProps) {
  const [isMatched, setIsMatched] = useState(true);

  const attributes = [
    { label: "Target Class", studentVal: "Class XII", tutorVal: "Classes XI - XII" },
    { label: "Curriculum Board", studentVal: "CBSE Board", tutorVal: "CBSE & ICSE Specialist" },
    { label: "Subject", studentVal: "Physics & Math", tutorVal: "Physics & Applied Math" },
    { label: "Mode of Tuition", studentVal: "Student Home", tutorVal: "Home & Small Group" },
    { label: "Locality / Radius", studentVal: "South Delhi [Demo]", tutorVal: "South Delhi (3km)" },
    { label: "Budget Band", studentVal: "₹1,200–1,500/hr [Demo]", tutorVal: "₹1,300/hr [Demo]" },
    { label: "Gender Preference", studentVal: "Male / Either", tutorVal: "Male (Verified)" },
  ];

  return (
    <section
      id="smart-matching"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-24 px-6 sm:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            Algorithmic Compatibility
          </div>
          <h2 className="chrome-heading text-[clamp(2rem,4vw,3.35rem)] overflow-hidden">
            <span data-reveal-line className="block">
              Smart Attribute Matching
            </span>
          </h2>
          <div className="overflow-hidden">
            <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed">
              Seven critical academic and logistical criteria snap into alignment before recommending a mentor to parents.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMatched(!isMatched)}
            className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-platinum/65 text-lavender hover:bg-lavender/15 text-xs font-mono transition-all focus-on-mocha"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isMatched ? "" : "animate-spin"}`} />
            <span>{isMatched ? "Separate Cards" : "Align Matching Lines"}</span>
          </button>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
            {/* Student Card */}
            <div data-match-left className="lg:col-span-5">
              <Card
                variant="platinum"
                padding="md"
                className={`transition-transform duration-700 ease-out ${
                  isMatched ? "lg:translate-x-1" : "lg:-translate-x-8 opacity-90"
                }`}
              >
                <div className="flex items-center justify-between pb-4 border-b border-mocha/15 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-mocha text-lavender flex items-center justify-center font-bold">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider block">
                        Student Requisition [Demo]
                      </span>
                      <h3 className="font-display text-mocha-ink text-base">
                        Learner A. (Guardian A.)
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-lavender text-mocha-ink font-medium">
                    Ro2512Sh_
                  </span>
                </div>

                <div className="space-y-2.5">
                  {attributes.map((attr, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-2xl bg-platinum-highlight border border-mocha/15 flex items-center justify-between text-xs"
                    >
                      <span className="text-mocha-shade font-mono text-[11px]">{attr.label}</span>
                      <span className="font-medium text-mocha-ink">{attr.studentVal}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Center Lavender Connecting Lines Matrix */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center relative py-4 lg:py-0">
              {/* Desktop SVG connecting lines between all 7 attribute rows */}
              <svg
                aria-hidden="true"
                viewBox="0 0 160 340"
                className="hidden lg:block w-full h-[340px] overflow-visible"
              >
                {[38, 86, 134, 182, 230, 278, 326].map((y, idx) => (
                  <g key={y}>
                    <path
                      data-match-line
                      d={`M -8 ${y} C 45 ${y}, 115 ${y}, 168 ${y}`}
                      fill="none"
                      stroke="#E6E0F0"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray="190"
                      strokeDashoffset={isMatched ? "0" : "190"}
                      style={{
                        transition: `stroke-dashoffset 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 45}ms`,
                        filter: "drop-shadow(0 0 6px rgba(230, 224, 240, 0.65))",
                      }}
                    />
                    <circle
                      cx="80"
                      cy={y}
                      r={isMatched ? "3.5" : "0"}
                      fill="#E6E0F0"
                      style={{ transition: `r 0.3s ease ${idx * 45}ms` }}
                    />
                  </g>
                ))}
              </svg>

              {/* Center floating Match Badge */}
              <div className="lg:absolute lg:inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-lavender via-platinum to-lavender text-mocha-ink flex items-center justify-center shadow-lavender-glow border border-white/75">
                  <Sparkles className="w-7 h-7 stroke-[2.2]" />
                </div>
                <div className="mt-2 px-3 py-1 rounded-full mocha-surface text-center">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-lavender font-medium block">
                    {isMatched ? "98.6% MATCH [Demo]" : "ALIGNING..."}
                  </span>
                </div>
              </div>
            </div>

            {/* Tutor Card */}
            <div data-match-right className="lg:col-span-5">
              <Card
                variant="platinum"
                padding="md"
                className={`transition-transform duration-700 ease-out ${
                  isMatched ? "lg:-translate-x-1" : "lg:translate-x-8 opacity-90"
                }`}
              >
                <div className="flex items-center justify-between pb-4 border-b border-mocha/15 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-mocha text-lavender flex items-center justify-center font-bold">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase text-mocha-shade tracking-wider block">
                        Verified Academic Mentor [Demo]
                      </span>
                      <h3 className="font-display text-mocha-ink text-base">
                        Mentor A. (Demo Tutor)
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-lavender text-mocha-ink font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-mocha-ink" />
                    Verified
                  </span>
                </div>

                <div className="space-y-2.5">
                  {attributes.map((attr, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-2xl bg-platinum-highlight border border-mocha/15 flex items-center justify-between text-xs"
                    >
                      <span className="text-mocha-shade font-mono text-[11px]">{attr.label}</span>
                      <span className="font-medium text-mocha-ink flex items-center gap-1.5">
                        {isMatched && <Check className="w-3.5 h-3.5 text-mocha-ink" />}
                        {attr.tutorVal}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-platinum/85 font-mono">
            Direct home visits are unlocked only following mutual agreement and verified ID exchange.
          </div>
        </div>
      </div>
    </section>
  );
}
