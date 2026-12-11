"use client";

import Link from "next/link";
import { BookOpen, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center radial-lavender-hero text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-lavender via-platinum to-lavender text-mocha-ink flex items-center justify-center mx-auto shadow-lavender-glow">
          <BookOpen className="w-8 h-8 stroke-[2.4]" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-lavender block">
            Error 404 • Page Not Found
          </span>
          <h1 className="chrome-heading text-4xl sm:text-5xl">
            Lost Between Pages
          </h1>
          <p className="text-sm text-platinum/85 leading-relaxed">
            The chapter or resource you are looking for does not exist or has been relocated to another volume of the Scholar&apos;s Book.
          </p>
        </div>

        <div className="pt-4 flex justify-center">
          <Link href="/" className="focus-on-mocha rounded-full">
            <Button variant="lavender" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
