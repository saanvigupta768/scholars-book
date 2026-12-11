import React from "react";
import Link from "next/link";
import { ShieldAlert, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";

export interface TocItem {
  id: string;
  title: string;
}

export interface PolicyLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated?: string;
  toc: TocItem[];
  children: React.ReactNode;
}

export function PolicyLayout({
  title,
  subtitle,
  lastUpdated = "November 2026",
  toc,
  children,
}: PolicyLayoutProps) {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto space-y-8">
      {/* Statutory Draft Disclaimer Notice */}
      <div className="p-4 rounded-3xl mocha-surface text-platinum text-xs flex items-center gap-3">
        <ShieldAlert className="w-5 h-5 text-lavender flex-shrink-0" />
        <div>
          <strong className="uppercase font-mono tracking-wider text-lavender">
            DRAFT — TO BE REVIEWED BY A QUALIFIED LAWYER BEFORE LAUNCH.
          </strong>
          <p className="text-platinum/85 mt-0.5">
            This document outlines platform statutory compliance under the Information Technology Act 2000 and Digital Personal Data Protection Act 2023. Not legal advice.
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="space-y-2 border-b border-platinum/25 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender/15 border border-platinum/35 text-lavender text-xs font-mono uppercase tracking-widest">
          <BookOpen className="w-3.5 h-3.5 text-lavender" /> Statutory Compliance &amp; Governance
        </div>
        <h1 className="headline-chunky text-3xl sm:text-4xl lg:text-5xl text-platinum">
          {title}
        </h1>
        <p className="text-sm text-platinum/90">
          {subtitle} • <span className="font-mono text-lavender">Effective: {lastUpdated}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Table of Contents Sidebar */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <Card variant="mocha" padding="md">
            <span className="font-mono text-xs uppercase tracking-wider text-lavender font-medium block mb-3">
              Table of Contents
            </span>
            <nav className="space-y-1.5 text-xs">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block p-2 rounded-xl text-platinum/90 hover:text-lavender hover:bg-lavender/10 transition-colors font-mono focus-on-mocha"
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </Card>

          <div className="p-5 rounded-3xl mocha-surface text-xs text-platinum/85 space-y-2">
            <span className="font-mono text-[10px] uppercase text-lavender font-medium block">
              Grievance Officer (Placeholder):
            </span>
            <p>
              Email: <code>grievance@scholarsbook.demo</code>
              <br />
              New Delhi, India (Compliance Desk)
            </p>
            <Link
              href="/grievance"
              className="text-lavender hover:underline font-mono text-[11px] block pt-1 focus-on-mocha"
            >
              File Official Redressal Form →
            </Link>
          </div>
        </div>

        {/* Policy Content Card */}
        <div className="lg:col-span-8">
          <Card variant="platinum" padding="lg" tilt={false} className="space-y-8 text-mocha-ink">
            {children}
          </Card>
        </div>
      </div>
    </div>
  );
}
