"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, ShieldCheck, Lock, Award } from "lucide-react";

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="relative bg-ink-950 border-t border-platinum/15 pt-16 pb-12 px-6 sm:px-12 overflow-hidden z-[20]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-platinum/15">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 focus-on-dark rounded-full">
              <div className="w-9 h-9 rounded-full bg-ice flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-ink-900 stroke-[2.2]" />
              </div>
              <span className="font-display font-bold tracking-[-0.02em] text-lg text-platinum">
                Scholar&apos;s Book
              </span>
            </Link>

            <p className="text-sm text-platinum/75 max-w-sm leading-relaxed">
              Verified home and online tutoring across India. Every tutor completes ID, qualification, and police verification before approval, with transparent progress tracking.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ink-800 border border-ice/20 text-[11px] font-mono text-ice">
                <ShieldCheck className="w-3.5 h-3.5 text-steel" /> ID &amp; Police Verified
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ink-800 border border-ice/20 text-[11px] font-mono text-ice">
                <Lock className="w-3.5 h-3.5 text-steel" /> Secure Payments
              </div>
            </div>
          </div>

          {/* Quick Links for Parents & Students */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ice mb-4">
              Parents &amp; Students
            </h4>
            <ul className="space-y-2.5 text-sm text-platinum/90">
              <li>
                <Link href="/register/student" className="hover:text-ice transition-colors focus-on-dark">
                  Find a Verified Tutor
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-ice transition-colors focus-on-dark">
                  How Matching Works
                </Link>
              </li>
              <li>
                <Link href="/#scholars-book" className="hover:text-ice transition-colors focus-on-dark">
                  The 12-Session Book
                </Link>
              </li>
              <li>
                <Link href="/dashboard/student" className="hover:text-ice transition-colors focus-on-dark">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-ice transition-colors focus-on-dark">
                  Parent FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links for Tutors */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ice mb-4">
              Academic Tutors
            </h4>
            <ul className="space-y-2.5 text-sm text-platinum/90">
              <li>
                <Link href="/register/tutor" className="hover:text-ice transition-colors focus-on-dark">
                  Apply as a Tutor
                </Link>
              </li>
              <li>
                <Link href="/#for-tutors" className="hover:text-ice transition-colors focus-on-dark">
                  Earnings &amp; Flexibility
                </Link>
              </li>
              <li>
                <Link href="/dashboard/tutor" className="hover:text-ice transition-colors focus-on-dark">
                  Tutor Wallet &amp; Logs
                </Link>
              </li>
              <li>
                <Link href="/tutor-agreement" className="hover:text-ice transition-colors focus-on-dark">
                  Tutor Service Agreement
                </Link>
              </li>
              <li>
                <Link href="/code-of-conduct" className="hover:text-ice transition-colors focus-on-dark">
                  Educator Code of Conduct
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal Policies */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ice mb-4">
              Trust &amp; Compliance
            </h4>
            <ul className="space-y-2.5 text-sm text-platinum/90">
              <li>
                <Link href="/privacy" className="hover:text-ice transition-colors flex items-center justify-between focus-on-dark">
                  <span>Privacy Policy</span>
                  <span className="text-[10px] text-ice font-mono">DPDP</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ice transition-colors focus-on-dark">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund-cancellation" className="hover:text-ice transition-colors focus-on-dark">
                  Refund &amp; Cancellation
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-ice transition-colors focus-on-dark">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/grievance" className="hover:text-platinum transition-colors text-ice font-medium focus-on-dark">
                  Grievance Officer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Grievance & Compliance Notice Card */}
        <div className="mt-8 p-4 rounded-3xl ink-card-dark text-xs text-platinum/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-ice flex-shrink-0" />
            <span>
              <strong>Statutory Compliance:</strong> Draft framework aligned with the Information Technology Act, 2000 and Digital Personal Data Protection Act, 2023. See{" "}
              <Link href="/grievance" className="underline text-ice hover:text-platinum focus-on-dark">
                grievance officer placeholder
              </Link>{" "}
              details.
            </span>
          </div>
          <div className="text-[11px] font-mono text-ink-900 bg-ice px-3 py-1 rounded-full font-medium flex-shrink-0">
            Phase 1 Mock Build • Demo Data
          </div>
        </div>

        {/* Copyright and signature */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-platinum/80 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p>© {new Date().getFullYear()} Scholar&apos;s Book (Demo Platform). All rights reserved.</p>
            {process.env.NEXT_PUBLIC_DEMO_MODE === "true" && (
              <span className="text-[11px] text-ice/90">
                Demo build with sample data. Nothing here is real.
              </span>
            )}
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ice" />
              Verified Mentorship &amp; Secure Payments
            </span>
            <span className="font-mono text-[11px]">India • Placeholder Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
