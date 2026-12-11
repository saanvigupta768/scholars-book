"use client";

import React from "react";
import { UserPlus, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export interface HowItWorksSectionProps {
  sectionRef?: React.RefObject<HTMLElement>;
}

export function HowItWorksSection({ sectionRef }: HowItWorksSectionProps) {
  const steps = [
    {
      number: "01",
      title: "Register & Set Preferences",
      subtitle: "Parent / Student & Tutor Wizards",
      desc: "Specify exact grade, board (CBSE/ICSE/State), subjects, preferred mode (home, institute, or online), budget, and teacher gender preferences.",
      icon: UserPlus,
      tag: "5-Min Setup",
    },
    {
      number: "02",
      title: "Book a Refundable Demo Class",
      subtitle: "Zero Risk Evaluation",
      desc: "Experience a live 1-on-1 trial session. The booking fee is processed through secure payments and is 100% refundable if the tutor is not a mutual fit.",
      icon: Sparkles,
      tag: "Secure Payments",
    },
    {
      number: "03",
      title: "Start Learning with Scholar's Book",
      subtitle: "12 Structured Sessions",
      desc: "Track every class in the digital Scholar's Book. Tutors log chapters taught, parents inspect progress, and milestone payouts happen transparently.",
      icon: BookOpen,
      tag: "Tracked Progress",
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-24 sm:py-32 px-6 sm:px-12 relative"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header with masked line reveal */}
        <div className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            Platform Workflow
          </div>
          <h2 className="chrome-heading text-[clamp(2rem,4vw,3.35rem)] overflow-hidden">
            <span data-reveal-line className="block">
              How Scholar&apos;s Book Works
            </span>
          </h2>
          <div className="overflow-hidden">
            <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed">
              Three layered steps engineered for family peace of mind, academic rigor, and secure payments.
            </p>
          </div>
        </div>

        {/* Side Lavender Drawing Line + Stacking Platinum Cards */}
        <div className="relative pl-8 sm:pl-14">
          {/* Background track + GSAP scrubbed lavender line drawing down the side */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-platinum/20 rounded-full"
          />
          <div
            aria-hidden="true"
            data-how-line
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[3px] -ml-[0.5px] bg-gradient-to-b from-lavender via-platinum to-lavender rounded-full origin-top shadow-[0_0_16px_rgba(230,224,240,0.75)]"
          />

          <div className="space-y-8 md:space-y-14">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const stickyOffsets = ["md:top-28", "md:top-36", "md:top-44"];
              return (
                <div
                  key={step.number}
                  className={`md:sticky ${stickyOffsets[index] || "md:top-28"} transition-all`}
                  style={{ zIndex: 10 + index }}
                >
                  {/* Node dot on the lavender line */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[45px] top-9 w-4 h-4 rounded-full bg-lavender border-2 border-mocha shadow-[0_0_14px_rgba(230,224,240,0.85)]"
                  />

                  <Card variant="platinum" padding="lg" className="group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-start gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-mocha text-lavender flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-105 transition-transform">
                          <Icon className="w-7 h-7 stroke-[2]" />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-display text-2xl text-mocha-ink">
                              {step.number}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lavender text-mocha-ink font-medium border border-mocha/20">
                              {step.tag}
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-mocha-shade">
                              {step.subtitle}
                            </span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl text-mocha-ink">
                            {step.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-mocha-shade leading-relaxed max-w-2xl">
                            {step.desc}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={index === 2 ? "/#scholars-book" : "/register/student"}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-lavender/75 border border-mocha/20 text-xs font-mono font-medium text-mocha-ink hover:bg-lavender transition-colors whitespace-nowrap self-start md:self-center focus-on-platinum"
                      >
                        <span>Explore Step</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Action Bar */}
        <div
          data-reveal-card
          className="mt-16 p-6 rounded-4xl mocha-surface metallic-border-frame flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-display text-lg text-platinum">
              Ready to find an accredited mentor for your child?
            </h4>
            <p className="text-xs text-platinum/85">
              Parent registration takes less than 3 minutes. Zero advance commitment.
            </p>
          </div>
          <Link
            href="/register/student"
            className="metallic-cta-btn px-6 py-3 rounded-full text-xs font-mono tracking-wider uppercase flex items-center gap-2 whitespace-nowrap focus-on-mocha"
          >
            <span>Begin Parent Registration</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
