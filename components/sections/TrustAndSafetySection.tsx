"use client";

import React from "react";
import { ShieldCheck, FileCheck2, UserCheck, BookOpenCheck, History, Award } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function TrustAndSafetySection() {
  const pillars = [
    {
      title: "Government KYC Verification",
      subtitle: "Aadhaar & PAN Match",
      desc: "Every mentor undergoes stringent identity authentication. Addresses and government IDs are validated before any profile is activated.",
      icon: UserCheck,
    },
    {
      title: "Police Non-Involvement Check",
      subtitle: "Verified Clear Background",
      desc: "Mandatory criminal background clearance certificate requested from local state police jurisdiction for all in-person tutors.",
      icon: ShieldCheck,
    },
    {
      title: "Academic Qualification Audit",
      subtitle: "Degree & Marksheet Scrutiny",
      desc: "Secondary, higher secondary, and university credentials (undergraduate and postgraduate) are inspected for genuine academic merit.",
      icon: FileCheck2,
    },
    {
      title: "Syllabus Inspection & Quality Control",
      subtitle: "Standardized Academic Rigor",
      desc: "Ongoing syllabus monitoring guarantees tutors adhere to CBSE/ICSE board timelines, exam formats, and practical exercises.",
      icon: BookOpenCheck,
    },
    {
      title: "Bilateral History & Conduct Records",
      subtitle: "Tutor & Student Records",
      desc: "Zero-tolerance code of conduct. Mutual feedback checks and emergency reporting protocols protect both home tutors and family households.",
      icon: History,
    },
  ];

  return (
    <section id="trust-safety" className="py-24 px-6 sm:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            Uncompromising Standards
          </div>
          <h2 className="chrome-heading text-[clamp(2rem,4vw,3.35rem)] overflow-hidden">
            <span data-reveal-line className="block">
              Five Pillars of Trust &amp; Safety
            </span>
          </h2>
          <div className="overflow-hidden">
            <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed">
              In-home education demands higher vigilance than standard marketplaces. Scholar&apos;s Book is designed from the foundation around safety.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} data-reveal-card>
                <Card variant="platinum" padding="lg" className="h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-mocha text-lavender flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-mocha-ink bg-lavender px-2.5 py-1 rounded-full font-medium border border-mocha/15">
                        Pillar 0{idx + 1}
                      </span>
                    </div>

                    <div className="font-mono text-[11px] uppercase tracking-wider text-mocha-shade font-medium mb-1">
                      {pillar.subtitle}
                    </div>
                    <h3 className="font-display text-xl text-mocha-ink mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-mocha-shade leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-mocha/15 text-[11px] font-mono text-mocha-ink font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-mocha" />
                    Mandatory Platform Prerequisite
                  </div>
                </Card>
              </div>
            );
          })}

          <div data-reveal-card data-parallax-card>
            <Card variant="mocha" padding="lg" className="h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-lavender/20 text-lavender flex items-center justify-center mb-5 border border-platinum/30">
                  <Award className="w-6 h-6 stroke-[2.2]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-lavender font-medium block mb-1">
                  Verified Educator Shield
                </span>
                <h3 className="font-display text-xl text-platinum mb-2">
                  The Scholar&apos;s Trust Seal
                </h3>
                <p className="text-xs sm:text-sm text-platinum/85 leading-relaxed">
                  Tutors only receive the verified shield once all 5 audit stages are signed off by the platform compliance desk.
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-platinum/20 text-[11px] font-mono text-lavender flex items-center justify-between">
                <span>Admin Audited &amp; Re-Verified Annually</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
