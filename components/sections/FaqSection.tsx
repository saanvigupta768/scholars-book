"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export interface FaqSectionProps {
  finalCtaRef?: React.RefObject<HTMLDivElement>;
}

export function FaqSection({ finalCtaRef }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does the refundable demo class fee work?",
      a: "When you book a demo session, your fee is processed securely through the platform. If you decide not to proceed with the tutor after the demo, 100% of the fee is refunded to your original payment method. If you proceed, the demo fee is credited toward your first 12-class enrollment.",
    },
    {
      q: "What background checks do tutors undergo before visiting our home?",
      a: "Every home tutor undergoes mandatory Aadhaar/PAN government identity authentication, criminal non-involvement clearance requested from local state police, and verification of academic marksheets and degree certificates.",
    },
    {
      q: "What is the signature 12-session Scholar's Book?",
      a: "The Scholar's Book is our structured digital academic log. After every class, the tutor logs the exact topics covered, homework assigned, and pedagogical observations. Parents receive a notification to verify and sign off, ensuring total syllabus accountability.",
    },
    {
      q: "What is the optional 1% weekly test service?",
      a: "For a nominal 1% add-on fee, our academic curriculum panel provides customized weekly diagnostic assessments tailored to CBSE, ICSE, and State board patterns. The tutor administers and grades the exam, and parents receive chapter mastery scorecards.",
    },
    {
      q: "How do tutors receive their payouts?",
      a: "Tutors have a dedicated in-app wallet. Once sessions are completed and verified by the parent in the Scholar's Book, payouts are credited to the tutor wallet. Tutors can withdraw directly to their verified bank account via NEFT or UPI.",
    },
    {
      q: "How does Scholar's Book protect minor student privacy under the DPDP Act 2023?",
      a: "We enforce explicit parental consent for all minor students. Personal phone numbers and home addresses are never publicly visible on the platform and are disclosed only to the mutually confirmed tutor after verification.",
    },
  ];

  return (
    <section id="faq" className="py-24 px-6 sm:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-lavender" />
            Clear Answers
          </div>
          <h2 className="chrome-heading text-[clamp(2rem,4vw,3.35rem)] overflow-hidden">
            <span data-reveal-line className="block">
              Frequently Asked Questions
            </span>
          </h2>
          <div className="overflow-hidden">
            <p data-reveal-line className="text-sm sm:text-base text-platinum/90 leading-relaxed">
              Everything you need to know about our verified matching, secure payments, and the Scholar&apos;s Book register.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                data-reveal-card
                className="mocha-surface metallic-border-frame overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-lavender/10 transition-colors focus-on-mocha"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-platinum text-base sm:text-lg">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-platinum/50 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-lavender text-mocha-ink" : "text-lavender"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-platinum/90 leading-relaxed border-t border-platinum/20">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Monumental CTA where Liquid Chrome returns to center, large */}
        <div
          ref={finalCtaRef}
          className="mt-24 py-16 px-6 sm:px-10 rounded-5xl mocha-surface metallic-border-frame text-center space-y-6 relative overflow-hidden"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono tracking-widest uppercase">
            Begin Today
          </div>
          <h3 className="chrome-heading text-[clamp(2rem,4.5vw,3.75rem)] overflow-hidden">
            <span data-reveal-line className="block">
              Open Your First Chapter
            </span>
          </h3>
          <p className="text-sm sm:text-base text-platinum/90 max-w-xl mx-auto leading-relaxed">
            Whether seeking an accredited mentor or joining our verified teaching faculty, every step is recorded and protected.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/register/student"
              className="metallic-cta-btn px-7 py-3.5 rounded-full text-xs font-mono tracking-wider uppercase flex items-center gap-2 focus-on-mocha"
            >
              <span>I need a tutor</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register/tutor"
              className="px-7 py-3.5 rounded-full text-xs font-mono tracking-wider uppercase border border-platinum/80 text-platinum hover:bg-lavender/15 transition-all flex items-center gap-2 focus-on-mocha"
            >
              <span>I want to teach</span>
              <ArrowUpRight className="w-4 h-4 text-lavender" />
            </Link>
            <Link
              href="/grievance"
              className="px-5 py-3.5 rounded-full text-xs font-mono tracking-wider uppercase text-lavender hover:underline focus-on-mocha"
            >
              Grievance Desk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
