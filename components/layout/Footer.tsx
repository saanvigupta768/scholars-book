"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, ShieldCheck, Lock, Award } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-mocha-shade/90 border-t border-platinum/25 pt-16 pb-12 px-6 sm:px-12 overflow-hidden z-[20]">
      {/* Soft Lavender Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-lavender/12 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-platinum/20">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 focus-on-mocha rounded-full">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-lavender via-platinum to-lavender flex items-center justify-center shadow-lavender-glow">
                <BookOpen className="w-4 h-4 text-mocha-ink stroke-[2.4]" />
              </div>
              <span className="font-display tracking-wide text-lg text-platinum">
                SCHOLAR&apos;S BOOK
              </span>
            </Link>

            <p className="text-sm text-platinum/90 max-w-sm leading-relaxed">
              India&apos;s verified home and online tutoring platform. Rigorous police and KYC checks, transparent syllabus tracking via Scholar&apos;s Book, and zero-risk refundable demo classes.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-[11px] font-mono text-lavender">
                <ShieldCheck className="w-3.5 h-3.5 text-lavender" /> Police &amp; KYC Checked
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-[11px] font-mono text-lavender">
                <Lock className="w-3.5 h-3.5 text-lavender" /> Secure Payments
              </div>
            </div>
          </div>

          {/* Quick Links for Parents & Students */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-lavender mb-4">
              Parents &amp; Students
            </h4>
            <ul className="space-y-2.5 text-sm text-platinum/90">
              <li>
                <Link href="/register/student" className="hover:text-lavender transition-colors focus-on-mocha">
                  Find a Verified Tutor
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-lavender transition-colors focus-on-mocha">
                  How Matching Works
                </Link>
              </li>
              <li>
                <Link href="/#scholars-book" className="hover:text-lavender transition-colors focus-on-mocha">
                  The 12-Session Book
                </Link>
              </li>
              <li>
                <Link href="/dashboard/student" className="hover:text-lavender transition-colors focus-on-mocha">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-lavender transition-colors focus-on-mocha">
                  Parent FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links for Tutors */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-lavender mb-4">
              Academic Tutors
            </h4>
            <ul className="space-y-2.5 text-sm text-platinum/90">
              <li>
                <Link href="/register/tutor" className="hover:text-lavender transition-colors focus-on-mocha">
                  Apply as a Tutor
                </Link>
              </li>
              <li>
                <Link href="/#for-tutors" className="hover:text-lavender transition-colors focus-on-mocha">
                  Earnings &amp; Flexibility
                </Link>
              </li>
              <li>
                <Link href="/dashboard/tutor" className="hover:text-lavender transition-colors focus-on-mocha">
                  Tutor Wallet &amp; Logs
                </Link>
              </li>
              <li>
                <Link href="/tutor-agreement" className="hover:text-lavender transition-colors focus-on-mocha">
                  Tutor Service Agreement
                </Link>
              </li>
              <li>
                <Link href="/code-of-conduct" className="hover:text-lavender transition-colors focus-on-mocha">
                  Educator Code of Conduct
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal Policies */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-lavender mb-4">
              Trust &amp; Compliance
            </h4>
            <ul className="space-y-2.5 text-sm text-platinum/90">
              <li>
                <Link href="/privacy" className="hover:text-lavender transition-colors flex items-center justify-between focus-on-mocha">
                  <span>Privacy Policy</span>
                  <span className="text-[10px] text-lavender font-mono">DPDP</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-lavender transition-colors focus-on-mocha">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund-cancellation" className="hover:text-lavender transition-colors focus-on-mocha">
                  Refund &amp; Cancellation
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-lavender transition-colors focus-on-mocha">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/grievance" className="hover:text-platinum transition-colors text-lavender font-medium focus-on-mocha">
                  Grievance Officer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Grievance & Compliance Notice Card */}
        <div className="mt-8 p-4 rounded-3xl mocha-surface text-xs text-platinum/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-lavender flex-shrink-0" />
            <span>
              <strong>Statutory Compliance:</strong> Draft framework aligned with the Information Technology Act, 2000 and Digital Personal Data Protection Act, 2023. See{" "}
              <Link href="/grievance" className="underline text-lavender hover:text-platinum focus-on-mocha">
                grievance officer placeholder
              </Link>{" "}
              details.
            </span>
          </div>
          <div className="text-[11px] font-mono text-mocha-ink bg-lavender px-3 py-1 rounded-full font-medium flex-shrink-0">
            Phase 1 Mock Build • Demo Data
          </div>
        </div>

        {/* Copyright and signature */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-platinum/80 gap-4">
          <p>© {new Date().getFullYear()} Scholar&apos;s Book (Demo Platform). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-lavender" />
              Verified Mentorship &amp; Secure Payments
            </span>
            <span className="font-mono text-[11px]">India • Placeholder Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
