"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X, ArrowUpRight } from "lucide-react";

const MENU_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Tutor matching", href: "/#smart-matching" },
  { label: "The logbook", href: "/#scholars-book" },
  { label: "Trust & safety", href: "/#trust-safety" },
  { label: "For tutors", href: "/#for-tutors" },
  { label: "FAQ", href: "/#faq" },
];

const POLICY_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds", href: "/refund-cancellation" },
  { label: "Conduct", href: "/code-of-conduct" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<"closed" | "open" | "closing">("closed");
  const [overLightSection, setOverLightSection] = useState(false);
  const [lowEndFallback, setLowEndFallback] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const navBarRef = useRef<HTMLElement | null>(null);
  const wasMenuOpenRef = useRef(false);

  const isMenuMounted = menuState !== "closed";
  const isMenuOpen = menuState === "open";

  // Detect low-end device for liquid-glass solid fallback
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const mem = nav.deviceMemory;
    const cores = navigator.hardwareConcurrency;
    const smallScreen = window.innerWidth < 768;
    const isLowEnd =
      (typeof mem === "number" && mem <= 2) ||
      (typeof cores === "number" && cores <= 4 && smallScreen);
    setLowEndFallback(isLowEnd);
  }, []);

  // Switch between dark and light glass when navbar overlaps [data-theme="light"] sections
  useEffect(() => {
    const lightSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-theme="light"]')
    );
    if (lightSections.length === 0) {
      setOverLightSection(false);
      return;
    }

    const activeLight = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) activeLight.add(entry.target);
          else activeLight.delete(entry.target);
        }
        setOverLightSection(activeLight.size > 0);
      },
      {
        rootMargin: "-12px 0px -88% 0px",
        threshold: 0,
      }
    );

    lightSections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setMenuState((prev) => {
      if (prev !== "open") return prev;
      return "closing";
    });
  }, []);

  // Handle closing animation completion
  useEffect(() => {
    if (menuState === "open") {
      wasMenuOpenRef.current = true;
      return;
    }
    if (menuState === "closed" && wasMenuOpenRef.current) {
      wasMenuOpenRef.current = false;
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
      return;
    }
    if (menuState !== "closing") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 160 : 460;
    const timer = window.setTimeout(() => {
      setMenuState("closed");
    }, delay);
    return () => window.clearTimeout(timer);
  }, [menuState]);

  // Body scroll lock (without layout shift), background inert, Esc, and focus trap
  useEffect(() => {
    if (!isMenuMounted) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const mainEl = document.getElementById("main-content");
    const footerEl = document.querySelector("footer");
    const headerEl = navBarRef.current;

    mainEl?.setAttribute("inert", "");
    footerEl?.setAttribute("inert", "");
    headerEl?.setAttribute("inert", "");

    // Focus close button on open
    if (isMenuOpen) {
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      mainEl?.removeAttribute("inert");
      footerEl?.removeAttribute("inert");
      headerEl?.removeAttribute("inert");
    };
  }, [isMenuMounted, isMenuOpen, closeMenu]);

  // Close menu on route change
  useEffect(() => {
    setMenuState("closed");
  }, [pathname]);

  const pillClass = overLightSection
    ? lowEndFallback
      ? "liquid-glass-light liquid-glass-fallback-light text-ink-900"
      : "liquid-glass-light text-ink-900"
    : lowEndFallback
      ? "liquid-glass-dark liquid-glass-fallback text-platinum"
      : "liquid-glass-dark text-platinum";

  return (
    <>
      <header
        ref={navBarRef}
        className="fixed left-0 right-0 z-40 flex justify-center pointer-events-none px-3"
        style={{ top: "max(12px, env(safe-area-inset-top))" }}
      >
        <nav
          aria-label="Primary Navigation"
          style={{ width: "min(1120px, 100% - 24px)" }}
          className={`pointer-events-auto rounded-full px-2.5 sm:px-5 py-1.5 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-4 transition-colors duration-300 ${pillClass}`}
        >
          {/* Wordmark + small book icon */}
          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full py-1 pr-1 sm:pr-2 min-h-[40px] min-w-0 ${
              overLightSection ? "focus-on-light" : "focus-on-dark"
            }`}
          >
            <span
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                overLightSection ? "bg-ink-900 text-ice" : "bg-ice text-ink-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
            </span>
            <span className="font-display font-bold tracking-[-0.02em] text-xs sm:text-base whitespace-nowrap truncate">
              Scholar&apos;s Book
            </span>
          </Link>

          {/* Right controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            <Link
              href="/login"
              className={`hidden lg:inline-flex items-center px-3 py-2 text-xs font-medium tracking-wide rounded-full transition-colors ${
                overLightSection
                  ? "text-ink-900/85 hover:text-ink-900 focus-on-light"
                  : "text-platinum/85 hover:text-ice focus-on-dark"
              }`}
            >
              Sign in
            </Link>

            <Link
              href="/register/student"
              className={`inline-flex items-center gap-1 sm:gap-1.5 min-h-[40px] sm:min-h-[42px] px-2.5 sm:px-5 py-2 rounded-full bg-ice text-ink-900 text-[11px] sm:text-xs font-semibold tracking-wide hover:bg-platinum transition-colors whitespace-nowrap ${
                overLightSection ? "focus-on-light" : "focus-on-dark"
              }`}
            >
              <span>Get a tutor</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuState("open")}
              aria-expanded={isMenuOpen}
              aria-controls="site-diagonal-menu"
              aria-label="Open navigation menu"
              className={`inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-2.5 sm:px-4 rounded-full border text-xs font-medium tracking-wide transition-colors ${
                overLightSection
                  ? "border-ink-900/25 text-ink-900 hover:bg-ink-900/10 focus-on-light"
                  : "border-platinum/30 text-platinum hover:bg-ice/15 focus-on-dark"
              }`}
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Diagonal Full-Screen Navigation Menu */}
      {isMenuMounted && (
        <div
          id="site-diagonal-menu"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          style={{
            background:
              "linear-gradient(142deg, #0B1424 0%, #0B1424 49.85%, #7A9CCB 49.85%, #7A9CCB 50.05%, #14223C 50.05%, #14223C 100%)",
            paddingTop: "max(16px, env(safe-area-inset-top))",
            paddingBottom: "max(20px, env(safe-area-inset-bottom))",
            paddingLeft: "max(20px, env(safe-area-inset-left))",
            paddingRight: "max(20px, env(safe-area-inset-right))",
            overscrollBehavior: "contain",
          }}
          className={`fixed inset-0 z-[60] h-[100svh] w-full flex flex-col justify-between overflow-y-auto ${
            menuState === "open" ? "diagonal-menu-enter" : "diagonal-menu-exit"
          }`}
        >
          {/* Top Bar inside Menu */}
          <div className="max-w-[1120px] w-full mx-auto flex items-center justify-between pt-2">
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex items-center gap-2.5 text-platinum rounded-full py-1 pr-2 min-h-[44px] focus-on-dark"
            >
              <span className="w-8 h-8 rounded-full bg-ice text-ink-900 flex items-center justify-center">
                <BookOpen className="w-4 h-4 stroke-[2.2]" />
              </span>
              <span className="font-display font-bold tracking-[-0.02em] text-base">
                Scholar&apos;s Book
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-platinum/30 text-platinum hover:bg-ice/15 transition-colors focus-on-dark"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Left-Aligned Staggered Space Grotesk Links */}
          <nav
            aria-label="Full screen navigation"
            className="max-w-[1120px] w-full mx-auto my-auto py-6 flex flex-col items-start gap-2 sm:gap-3"
          >
            {MENU_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                style={{
                  transitionDelay: isMenuOpen ? `${idx * 60}ms` : "0ms",
                  transform: isMenuOpen
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(24px, -16px, 0)",
                  opacity: isMenuOpen ? 1 : 0,
                }}
                className="font-display font-semibold text-[clamp(1.65rem,4.5vw,3.25rem)] tracking-[-0.02em] leading-[1.15] text-platinum hover:text-ice transition-all duration-500 min-h-[44px] inline-flex items-center focus-on-dark"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Bottom Actions & Policy Links */}
          <div className="max-w-[1120px] w-full mx-auto border-t border-platinum/15 pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/login"
                onClick={closeMenu}
                className="min-h-[44px] px-4 inline-flex items-center text-sm font-medium text-platinum/90 hover:text-ice transition-colors focus-on-dark"
              >
                Sign in
              </Link>
              <Link
                href="/register/student"
                onClick={closeMenu}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-ice text-ink-900 text-xs sm:text-sm font-semibold hover:bg-platinum transition-colors inline-flex items-center gap-1.5 focus-on-dark"
              >
                <span>I need a tutor</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register/tutor"
                onClick={closeMenu}
                className="min-h-[44px] px-5 py-2.5 rounded-full border border-platinum/35 text-platinum text-xs sm:text-sm font-medium hover:bg-ice/10 hover:border-ice transition-colors inline-flex items-center gap-1.5 focus-on-dark"
              >
                <span>I want to teach</span>
                <ArrowUpRight className="w-4 h-4 text-ice" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {POLICY_LINKS.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  onClick={closeMenu}
                  className="min-h-[44px] inline-flex items-center text-xs text-platinum/70 hover:text-ice transition-colors focus-on-dark"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
