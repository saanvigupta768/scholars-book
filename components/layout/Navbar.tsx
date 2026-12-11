"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Sparkles, Menu, X, ArrowUpRight, GraduationCap, UserCheck, Shield } from "lucide-react";
import { useMockSession } from "@/lib/context/MockSessionContext";

export function Navbar() {
  const pathname = usePathname();
  const { role } = useMockSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "HOW IT WORKS", href: "/#how-it-works" },
    { name: "MATCHING", href: "/#smart-matching" },
    { name: "SCHOLAR'S BOOK", href: "/#scholars-book" },
    { name: "TRUST & SAFETY", href: "/#trust-safety" },
    { name: "FOR TUTORS", href: "/#for-tutors" },
  ];

  const getDashboardHref = () => {
    if (role === "tutor") return "/dashboard/tutor";
    if (role === "admin") return "/admin";
    return "/dashboard/student";
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-6 pt-3 sm:pt-5 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto chrome-edge flex items-center justify-between gap-2 sm:gap-5 px-3 sm:px-6 py-2 rounded-full glass-pill transition-all duration-300 max-w-6xl w-full ${
          scrolled ? "shadow-depth-mocha" : ""
        }`}
      >
        {/* Brand Crest */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 group focus-on-mocha rounded-full py-1 pr-1 min-w-0 min-h-[44px]"
        >
          <div className="w-8 h-8 rounded-full chrome-btn-fill flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0">
            <BookOpen className="w-4 h-4 text-mocha-ink stroke-[2.4]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display tracking-wide text-xs sm:text-base text-platinum group-hover:text-lavender transition-colors leading-none truncate">
              SCHOLAR&apos;S BOOK
            </span>
            <span className="hidden sm:block font-mono text-[9px] text-lavender/90 tracking-widest uppercase">
              LEARN · TRACK · TRUST
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-full font-mono text-[11px] tracking-wider transition-all duration-200 focus-on-mocha ${
                  isActive
                    ? "bg-platinum text-mocha-ink font-medium shadow-sm"
                    : "text-platinum/90 hover:text-lavender hover:bg-lavender/10"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {role !== "guest" && (
            <Link
              href={getDashboardHref()}
              className="px-3 py-2 rounded-full font-mono text-[11px] tracking-wider text-mocha-ink bg-lavender hover:bg-platinum flex items-center gap-1 transition-all shadow-sm focus-on-mocha"
            >
              <Sparkles className="w-3 h-3 text-mocha-ink" />
              DASHBOARD
            </Link>
          )}
        </div>

        {/* Right CTA cluster */}
        <div className="hidden sm:flex items-center gap-2.5">
          {role === "guest" ? (
            <>
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-full text-xs font-mono tracking-wider text-platinum hover:text-lavender hover:bg-lavender/10 transition-all focus-on-mocha min-h-[44px] inline-flex items-center"
              >
                SIGN IN
              </Link>
              <Link
                href="/register/student"
                className="chrome-btn-fill px-4 py-2 rounded-full text-xs tracking-wider font-mono flex items-center gap-1.5 focus-on-mocha min-h-[44px]"
              >
                <span>GET A TUTOR</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </>
          ) : (
            <Link
              href={getDashboardHref()}
              className="chrome-btn-fill px-4 py-2 rounded-full text-xs tracking-wider font-mono flex items-center gap-1.5 focus-on-mocha min-h-[44px]"
            >
              {role === "tutor" ? (
                <UserCheck className="w-3.5 h-3.5 text-mocha-ink" />
              ) : role === "admin" ? (
                <Shield className="w-3.5 h-3.5 text-mocha-ink" />
              ) : (
                <GraduationCap className="w-3.5 h-3.5 text-mocha-ink" />
              )}
              <span className="capitalize">{role} Portal</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button (>= 44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-platinum hover:bg-lavender/15 transition-colors focus-on-mocha"
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      {/* Full-Screen Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="lg:hidden fixed inset-0 z-50 pointer-events-auto bg-mocha/95 backdrop-blur-xl flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-4 border-b border-platinum/20">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 focus-on-mocha rounded-full"
            >
              <div className="w-9 h-9 rounded-full chrome-btn-fill flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-mocha-ink stroke-[2.4]" />
              </div>
              <span className="font-display text-base text-platinum">
                SCHOLAR&apos;S BOOK
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-platinum/40 text-platinum hover:bg-lavender/15 focus-on-mocha"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 my-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[48px] px-4 py-3 rounded-2xl font-display text-xl text-platinum hover:text-lavender hover:bg-lavender/10 transition-colors flex items-center justify-between focus-on-mocha"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-5 h-5 text-lavender" />
              </Link>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-platinum/20">
            <Link
              href="/register/student"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] px-6 py-3 rounded-full chrome-btn-fill text-center font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 focus-on-mocha"
            >
              <span>I need a tutor</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register/tutor"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] px-6 py-3 rounded-full border border-platinum/75 text-platinum text-center font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-lavender/15 focus-on-mocha"
            >
              <span>I want to teach</span>
              <ArrowUpRight className="w-4 h-4 text-lavender" />
            </Link>
            <div className="flex items-center justify-between pt-2 text-xs font-mono">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] inline-flex items-center text-platinum hover:text-lavender focus-on-mocha"
              >
                Sign In →
              </Link>
              <Link
                href={getDashboardHref()}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] inline-flex items-center text-lavender focus-on-mocha"
              >
                Active Role: {role} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
