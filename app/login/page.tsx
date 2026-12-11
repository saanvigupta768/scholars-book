"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, Phone, Mail, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { authService } from "@/lib/services/authService";
import { useMockSession, UserRole } from "@/lib/context/MockSessionContext";

export default function LoginPage() {
  const router = useRouter();
  const { loginAs } = useMockSession();

  const [authMode, setAuthMode] = useState<"otp" | "email">("otp");
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDemoQuickLogin = (role: UserRole) => {
    loginAs(role);
    if (role === "admin") router.push("/admin");
    else if (role === "tutor") router.push("/dashboard/tutor");
    else router.push("/dashboard/student");
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setIsLoading(true);

    const res = await authService.sendOtp({ phone });
    setIsLoading(false);

    if (res.success) {
      setOtpSent(true);
      setMessage(`Demo OTP sent! Use code: ${res.demoOtpCode || "123456"}`);
    } else {
      setError(res.message);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setIsLoading(true);

    const res = await authService.verifyOtp({ phone, otp: otpCode });
    setIsLoading(false);

    if (res.success) {
      loginAs("student");
      router.push("/dashboard/student");
    } else {
      setError(res.message);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setIsLoading(true);

    const res = await authService.loginWithEmail({ email, password });
    setIsLoading(false);

    if (res.success) {
      if (email.includes("admin")) {
        loginAs("admin");
        router.push("/admin");
      } else if (email.includes("tutor")) {
        loginAs("tutor");
        router.push("/dashboard/tutor");
      } else {
        loginAs("student");
        router.push("/dashboard/student");
      }
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center radial-lavender-hero">
      <div className="max-w-md w-full space-y-6">
        {/* Mock Notice Banner */}
        <div className="p-4 rounded-3xl mocha-surface text-xs text-platinum flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-lavender flex-shrink-0" />
          <span>
            <strong className="text-lavender">Phase 1 Mock Auth [Demo]:</strong> Live OTP and database will connect later. Any 6-digit OTP (e.g. <code>123456</code>) succeeds.
          </span>
        </div>

        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 focus-on-mocha rounded-full">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lavender via-platinum to-lavender flex items-center justify-center shadow-lavender-glow">
              <BookOpen className="w-5 h-5 text-mocha-ink stroke-[2.4]" />
            </div>
            <span className="font-display tracking-wide text-xl text-platinum">
              SCHOLAR&apos;S BOOK
            </span>
          </Link>
          <h1 className="chrome-heading text-3xl sm:text-4xl pt-1">
            Sign In to Portal
          </h1>
          <p className="text-xs text-platinum/85">
            Access your 12-session Scholar&apos;s Book register, wallet, and progress logs.
          </p>
        </div>

        {/* Auth Mode Toggle */}
        <div className="grid grid-cols-2 p-1 rounded-full mocha-surface text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              setAuthMode("otp");
              setError(null);
            }}
            className={`py-2 rounded-full transition-all focus-on-mocha ${
              authMode === "otp"
                ? "bg-platinum text-mocha-ink font-medium shadow-sm"
                : "text-platinum/90 hover:text-lavender"
            }`}
          >
            Mobile OTP Login
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode("email");
              setError(null);
            }}
            className={`py-2 rounded-full transition-all focus-on-mocha ${
              authMode === "email"
                ? "bg-platinum text-mocha-ink font-medium shadow-sm"
                : "text-platinum/90 hover:text-lavender"
            }`}
          >
            Email Login
          </button>
        </div>

        {/* Main Platinum Card */}
        <Card variant="platinum" padding="lg">
          {authMode === "otp" ? (
            !otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <Input
                  label="Indian Mobile Number"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  leftIcon={<Phone className="w-4 h-4" />}
                  helperText="We will send a 6-digit demo OTP for authentication"
                  required
                />

                {error && <p className="text-xs text-mocha-ink font-mono underline">{error}</p>}

                <Button
                  type="submit"
                  variant="lavender"
                  className="w-full py-3"
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Send OTP Code
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="p-3 rounded-2xl bg-lavender/75 border border-mocha/20 text-xs text-mocha-ink flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mocha-ink flex-shrink-0" />
                  <span>{message || "OTP code dispatched to your phone."}</span>
                </div>

                <Input
                  label="Enter 6-Digit OTP"
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  helperText="Demo test code: 123456"
                  required
                />

                {error && <p className="text-xs text-mocha-ink font-mono underline">{error}</p>}

                <Button
                  type="submit"
                  variant="lavender"
                  className="w-full py-3"
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Verify &amp; Enter Dashboard
                </Button>

                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="w-full text-center text-xs font-mono text-mocha-shade hover:text-mocha-ink underline focus-on-platinum"
                >
                  Change phone number
                </button>
              </form>
            )
          ) : (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <Input
                label="Registered Email Address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />

              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && <p className="text-xs text-mocha-ink font-mono underline">{error}</p>}

              <Button
                type="submit"
                variant="lavender"
                className="w-full py-3"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Sign In
              </Button>
            </form>
          )}

          {/* Quick Demo Impersonation Links */}
          <div className="mt-6 pt-5 border-t border-mocha/15">
            <span className="text-[10px] uppercase font-mono tracking-wider text-mocha-shade block mb-2 text-center">
              One-Click Demo Login (Dev Only):
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoQuickLogin("student")}
                className="py-1.5 px-2 rounded-xl bg-mocha text-platinum text-[11px] font-mono hover:bg-mocha-deep transition-colors focus-on-platinum"
              >
                Parent
              </button>
              <button
                type="button"
                onClick={() => handleDemoQuickLogin("tutor")}
                className="py-1.5 px-2 rounded-xl bg-lavender text-mocha-ink border border-mocha/20 text-[11px] font-mono font-medium hover:bg-platinum-highlight transition-colors focus-on-platinum"
              >
                Tutor
              </button>
              <button
                type="button"
                onClick={() => handleDemoQuickLogin("admin")}
                className="py-1.5 px-2 rounded-xl bg-mocha-shade text-platinum text-[11px] font-mono hover:bg-mocha-deep transition-colors focus-on-platinum"
              >
                Admin
              </button>
            </div>
          </div>
        </Card>

        {/* Registration links */}
        <div className="text-center text-xs text-platinum/85 space-y-2">
          <p>
            Don&apos;t have an account yet?{" "}
            <Link href="/register/student" className="text-lavender underline decoration-lavender/70 hover:text-platinum font-medium focus-on-mocha">
              Register as Parent
            </Link>{" "}
            or{" "}
            <Link href="/register/tutor" className="text-lavender underline decoration-lavender/70 hover:text-platinum font-medium focus-on-mocha">
              Apply as Tutor
            </Link>
          </p>
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-platinum/75">
            <ShieldCheck className="w-3.5 h-3.5 text-lavender" /> DPDP Act 2023 Compliant • No Password Stored
          </div>
        </div>
      </div>
    </div>
  );
}
