"use client";

import React, { useState } from "react";
import { ShieldCheck, ArrowRight, CheckCircle2, RotateCcw, FileSpreadsheet } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function PaymentsAndWalletSection() {
  const [activeStage, setActiveStage] = useState(1);

  const stages = [
    {
      step: "01",
      title: "Parent Initiates Secure Payment",
      desc: "Course fees are processed securely through the platform before classes commence. No direct cash pressure.",
      badge: "Secure Payments",
    },
    {
      step: "02",
      title: "Classes Completed & Verified",
      desc: "Each lesson is logged in Scholar's Book with timestamps and mutually signed off by parent and student.",
      badge: "12-Class Verification",
    },
    {
      step: "03",
      title: "Milestone Payout to Tutor Wallet",
      desc: "Once confirmed, the platform credits the educator's digital wallet balance systematically.",
      badge: "Wallet Credit",
    },
    {
      step: "04",
      title: "Direct Bank Transfer (NEFT/UPI)",
      desc: "Educators withdraw earnings directly to their verified bank account or UPI VPA on flexible schedules.",
      badge: "Bank Withdrawal",
    },
  ];

  return (
    <section className="py-24 px-6 sm:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            Platform Financial Engine
          </div>
          <h2 className="chrome-heading text-[clamp(2rem,4vw,3.35rem)] overflow-hidden">
            <span data-reveal-line className="block">
              Transparent Payments &amp; Tutor Wallet
            </span>
          </h2>
          <div className="overflow-hidden">
            <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed">
              All payments are processed securely through the platform. Payouts align with verified progress, protecting both families and dedicated educators.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {stages.map((st, idx) => (
            <div key={st.step} data-reveal-card>
              <Card
                variant={activeStage === idx ? "platinum" : "mocha"}
                padding="md"
                onClick={() => setActiveStage(idx)}
                className="cursor-pointer h-full transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-mono text-xs font-medium px-2.5 py-0.5 rounded-full ${
                      activeStage === idx
                        ? "bg-mocha text-platinum"
                        : "bg-lavender text-mocha-ink"
                    }`}
                  >
                    Step {st.step}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      activeStage === idx
                        ? "bg-lavender text-mocha-ink font-medium"
                        : "bg-platinum/15 text-lavender font-medium"
                    }`}
                  >
                    {st.badge}
                  </span>
                </div>

                <h4
                  className={`font-display text-lg mb-2 ${
                    activeStage === idx ? "text-mocha-ink" : "text-platinum"
                  }`}
                >
                  {st.title}
                </h4>

                <p
                  className={`text-xs leading-relaxed ${
                    activeStage === idx ? "text-mocha-shade" : "text-platinum/85"
                  }`}
                >
                  {st.desc}
                </p>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-[11px] font-mono font-medium ${
                    activeStage === idx
                      ? "border-mocha/15 text-mocha-ink"
                      : "border-platinum/20 text-lavender"
                  }`}
                >
                  <span>{activeStage === idx ? "Active Step" : "Learn More"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div data-reveal-card>
            <Card variant="platinum" padding="lg" className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-mocha text-lavender flex items-center justify-center shadow-md">
                    <RotateCcw className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-lavender text-mocha-ink border border-mocha/20">
                    100% Refundable
                  </span>
                </div>

                <div className="font-mono text-[11px] uppercase tracking-wider text-mocha-shade font-medium mb-1">
                  Zero Commitment Trial
                </div>
                <h3 className="font-display text-2xl text-mocha-ink mb-2">
                  Refundable Demo Class Fee
                </h3>
                <p className="text-xs sm:text-sm text-mocha-shade leading-relaxed mb-4">
                  Families book an initial trial lesson with a nominal booking fee processed securely through the platform. If the parent or student decides not to proceed for any reason, 100% of the deposit is refunded to the original source.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs text-mocha-ink font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-mocha-ink flex-shrink-0" />
                <span>Full refund guarantee governed under our published Refund &amp; Cancellation terms.</span>
              </div>
            </Card>
          </div>

          <div data-reveal-card>
            <Card variant="platinum" padding="lg" className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-mocha text-lavender flex items-center justify-center shadow-md">
                    <FileSpreadsheet className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-lavender text-mocha-ink border border-mocha/20">
                    Optional Add-On (1%)
                  </span>
                </div>

                <div className="font-mono text-[11px] uppercase tracking-wider text-mocha-shade font-medium mb-1">
                  Continuous Assessment
                </div>
                <h3 className="font-display text-2xl text-mocha-ink mb-2">
                  Weekly Test &amp; Diagnostic Reports
                </h3>
                <p className="text-xs sm:text-sm text-mocha-shade leading-relaxed mb-4">
                  For an optional 1% supplementary platform fee, our academic panel provides structured weekly assessments mapped to CBSE/ICSE formats. Tutors grade the test, and parents receive chapter mastery analytics.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-platinum-highlight border border-mocha/20 text-xs text-mocha-ink font-medium flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-mocha-ink flex-shrink-0" />
                <span>Includes past board papers, chapter diagnostics, and percentile analysis.</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
