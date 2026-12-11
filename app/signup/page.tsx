import Link from "next/link";
import { BookOpen, GraduationCap, UserCheck, ArrowRight, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function SignUpPage() {
  return (
    <div className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center radial-lavender-hero">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 focus-on-mocha rounded-full">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lavender via-platinum to-lavender flex items-center justify-center shadow-lavender-glow">
              <BookOpen className="w-5 h-5 text-mocha-ink stroke-[2.4]" />
            </div>
            <span className="font-display tracking-wide text-xl text-platinum">
              SCHOLAR&apos;S BOOK
            </span>
          </Link>
          <h1 className="chrome-heading text-3xl sm:text-4xl">
            Choose Your Registration Path
          </h1>
          <p className="text-sm text-platinum/85 max-w-md mx-auto">
            Select your account profile to initiate our guided verification and onboarding wizard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Student/Parent Card */}
          <Link href="/register/student" className="group focus-on-mocha rounded-4xl">
            <Card variant="platinum" padding="lg" className="h-full flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-mocha text-lavender flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-7 h-7 stroke-[2]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-lavender text-mocha-ink font-medium">
                  Parents &amp; Students
                </span>
                <h2 className="font-display text-2xl text-mocha-ink mt-3 mb-2">
                  I Need a Verified Tutor
                </h2>
                <p className="text-xs sm:text-sm text-mocha-shade leading-relaxed">
                  Register your child, define learning requirements, and book a 100% refundable demo class with an accredited mentor.
                </p>
              </div>

              <div className="pt-6 border-t border-mocha/15 mt-6 flex items-center justify-between text-xs font-mono font-medium text-mocha-ink">
                <span>Start Parent Wizard</span>
                <ArrowRight className="w-4 h-4 text-mocha-ink group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>

          {/* Tutor Card */}
          <Link href="/register/tutor" className="group focus-on-mocha rounded-4xl">
            <Card variant="platinum" padding="lg" className="h-full flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-mocha text-lavender flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform">
                  <UserCheck className="w-7 h-7 stroke-[2]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-lavender text-mocha-ink font-medium">
                  Academic Educators
                </span>
                <h2 className="font-display text-2xl text-mocha-ink mt-3 mb-2">
                  I Want to Teach
                </h2>
                <p className="text-xs sm:text-sm text-mocha-shade leading-relaxed">
                  Join our verified educator network. Choose your working locality radius, set custom rates, and track sessions via Scholar&apos;s Book.
                </p>
              </div>

              <div className="pt-6 border-t border-mocha/15 mt-6 flex items-center justify-between text-xs font-mono font-medium text-mocha-ink">
                <span>Start Tutor Wizard</span>
                <ArrowRight className="w-4 h-4 text-mocha-ink group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>
        </div>

        <div className="text-center text-xs text-platinum/85 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-lavender" />
          <span>
            Already registered?{" "}
            <Link href="/login" className="text-lavender underline focus-on-mocha">
              Sign in to your account
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
