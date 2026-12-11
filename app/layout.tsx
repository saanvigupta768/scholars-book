import type { Metadata } from "next";
import { Bevan, Yellowtail, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { MockSessionProvider } from "@/lib/context/MockSessionContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { DevRoleSwitcher } from "@/components/common/DevRoleSwitcher";

const bevan = Bevan({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bevan",
  display: "swap",
});

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scholar's Book — Verified Tutors. Tracked Progress. Safe Payments.",
  description:
    "India's verified home and online tutoring platform. Rigorous police and KYC verification, transparent syllabus tracking via Scholar's Book, and zero-risk refundable demo classes.",
  keywords: [
    "tutor in india",
    "verified home tutor",
    "cbse icse tutor",
    "private tuition",
    "scholars book",
    "safe online tutor",
  ],
  authors: [{ name: "Scholar's Book Team" }],
  openGraph: {
    title: "Scholar's Book — Verified Tutors. Tracked Progress. Safe Payments.",
    description:
      "Connect with verified academic tutors across India. Track every session in the signature Scholar's Book log.",
    type: "website",
    locale: "en_IN",
    siteName: "Scholar's Book",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scholar's Book — Verified Tutors. Tracked Progress. Safe Payments.",
    description: "Academic mentorship with police & KYC verification and secure payments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bevan.variable} ${yellowtail.variable} ${dmSans.variable} ${dmMono.variable} antialiased bg-mocha text-platinum/85 selection:bg-lavender/35 selection:text-platinum min-h-screen flex flex-col font-sans`}
      >
        {/* Skip-to-content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-platinum focus:text-mocha-ink focus:font-mono focus:text-xs focus:font-bold focus:shadow-depth-card"
        >
          Skip to main content
        </a>

        {/* Subtle film grain texture */}
        <div className="grain-overlay" aria-hidden="true" />

        <MockSessionProvider>
          <SmoothScroll>
            <Navbar />
            <main id="main-content" className="flex-1 flex flex-col relative z-[10]">
              {children}
            </main>
            <Footer />
            <DevRoleSwitcher />
          </SmoothScroll>
        </MockSessionProvider>
      </body>
    </html>
  );
}
