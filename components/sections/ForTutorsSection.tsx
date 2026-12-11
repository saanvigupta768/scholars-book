"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Wallet, MapPin, IndianRupee, Sliders, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function ForTutorsSection() {
  const tutorBenefits = [
    {
      title: "Complete Autonomy Over Rates",
      desc: "Determine your own fee per class or per month. No price caps imposed by the platform.",
      icon: IndianRupee,
    },
    {
      title: "Granular Locality & Working Radius",
      desc: "Select the exact residential colonies and travel radius you prefer to visit, avoiding long commutes.",
      icon: MapPin,
    },
    {
      title: "Flexible Modes & Batch Sizes",
      desc: "Offer 1-on-1 offline at student home, small batches at your premises (bands: up to 3, 4–6, 7–10), or online.",
      icon: Sliders,
    },
    {
      title: "Real-Time Wallet with Direct Payouts",
      desc: "Track earnings after each session. Request NEFT/UPI withdrawals straight into your bank account.",
      icon: Wallet,
    },
  ];

  return (
    <section data-theme="dark" id="for-tutors" className="py-24 px-6 sm:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice/15 border border-platinum/35 text-ice text-xs font-mono tracking-widest uppercase">
                Educator Ecosystem
              </div>
              <h2 className="ink-heading text-[clamp(2rem,4vw,3.35rem)] leading-tight overflow-hidden">
                <span data-reveal-line className="block">
                  Empowering Educators Across India
                </span>
              </h2>
              <div className="overflow-hidden">
                <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed max-w-xl">
                  We believe dedicated teachers deserve prompt payment, professional dignity, and genuine schedule flexibility.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {tutorBenefits.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} data-reveal-card>
                    <Card variant="mocha" padding="md" className="h-full">
                      <div className="w-10 h-10 rounded-xl bg-ice/20 text-ice flex items-center justify-center mb-3 border border-platinum/25">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-display text-platinum text-base mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-platinum/85 leading-relaxed">
                        {item.desc}
                      </p>
                    </Card>
                  </div>
                );
              })}
            </div>

            <div data-reveal-card className="p-4 rounded-3xl ink-card-dark flex items-start gap-3 text-xs text-platinum/90">
              <CheckCircle2 className="w-4 h-4 text-ice flex-shrink-0 mt-0.5" />
              <span>
                <strong>Annual Registration Policy:</strong> The nominal annual educator onboarding fee is refundable per our published terms if tuition opportunities are not provided within the designated cycle.
              </span>
            </div>
          </div>

          <div className="lg:col-span-5" data-reveal-card data-parallax-card>
            <Card variant="platinum" padding="lg" className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-ink-900/15">
                <div>
                  <span className="font-mono text-[10px] uppercase text-ink-700 tracking-wider block">
                    Illustrative Monthly Earnings
                  </span>
                  <div className="font-display text-3xl text-ink-900">
                    ₹48,000 – ₹96,000+
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-ice text-ink-900 font-medium block border border-ink-900/20">
                    Full Flexibility
                  </span>
                  <span className="text-[10px] text-ink-700 font-mono">
                    Based on 12–20 hrs/wk
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs p-3 rounded-2xl bg-platinum border border-ink-900/15">
                  <span className="font-medium text-ink-900">3 Home Tuitions (Class XI-XII)</span>
                  <span className="font-mono text-ink-900 font-medium">~ ₹36,000 / mo</span>
                </div>
                <div className="flex items-center justify-between text-xs p-3 rounded-2xl bg-platinum border border-ink-900/15">
                  <span className="font-medium text-ink-900">1 Small Batch (4–6 students)</span>
                  <span className="font-mono text-ink-900 font-medium">~ ₹28,000 / mo</span>
                </div>
                <div className="flex items-center justify-between text-xs p-3 rounded-2xl bg-platinum border border-ink-900/15">
                  <span className="font-medium text-ink-900">Online Special Doubts / Tests</span>
                  <span className="font-mono text-ink-900 font-medium">~ ₹14,000 / mo</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/register/tutor"
                  className="w-full metallic-cta-btn py-3.5 px-6 rounded-full text-xs font-mono tracking-wider uppercase flex items-center justify-center gap-2 focus-on-light"
                >
                  <span>Apply to Teach with Scholar&apos;s Book</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[11px] text-center text-ink-700 mt-3 font-mono">
                  KYC &amp; Degree Verification Completed Within 48 Hours
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
