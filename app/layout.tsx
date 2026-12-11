import type { Metadata } from "next";
import { Space_Grotesk, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { MockSessionProvider } from "@/lib/context/MockSessionContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { DevRoleSwitcher } from "@/components/common/DevRoleSwitcher";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scholar's Book — Find a tutor. Follow their progress.",
  description:
    "Connect with verified home and online tutors across India. Every tutor undergoes ID, qualification, and police verification before approval.",
  robots:
    process.env.NEXT_PUBLIC_DEMO_MODE === "true"
      ? { index: false, follow: false }
      : undefined,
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
    title: "Scholar's Book — Find a tutor. Follow their progress.",
    description:
      "Connect with verified academic tutors across India. Track every session in the Scholar's Book log.",
    type: "website",
    locale: "en_IN",
    siteName: "Scholar's Book",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scholar's Book — Find a tutor. Follow their progress.",
    description: "Verified academic mentorship with transparent session tracking.",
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
        className={`${spaceGrotesk.variable} ${inter.variable} ${notoDevanagari.variable} antialiased bg-ink-900 text-platinum selection:bg-ice/30 selection:text-platinum min-h-screen flex flex-col font-sans`}
      >
        {/* Skip-to-content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-ice focus:text-ink-900 focus:text-xs focus:font-semibold focus:shadow-depth-card"
        >
          Skip to main content
        </a>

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
