"use client";

import React, { useState } from "react";
import { useMockSession } from "@/lib/context/MockSessionContext";
import { ShieldCheck, UserCheck, GraduationCap, Sparkles, ChevronUp, ChevronDown } from "lucide-react";

// MOCK: Development & demo-mode role switcher. Renders in dev or when NEXT_PUBLIC_DEMO_MODE === "true", collapsed bottom-left.
export function DevRoleSwitcher() {
  const { role, switchRole, user } = useMockSession();
  const [isOpen, setIsOpen] = useState(false);

  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

  if (process.env.NODE_ENV === "production" && !isDemoMode) {
    return null;
  }

  return (
    <div className="fixed bottom-2.5 left-2.5 z-50 flex flex-col items-start">
      {isOpen && (
        <div className="mb-2 p-3 ink-card-dark rounded-3xl shadow-depth-card text-xs w-68 max-w-[85vw]">
          <div className="flex items-center justify-between pb-2 border-b border-platinum/20 mb-2">
            <span className="font-mono text-[10px] tracking-wider text-ice uppercase flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-ice" />
              Dev Role Switcher
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-ice text-ink-900 font-mono font-medium">
              Mock
            </span>
          </div>

          <p className="text-platinum/85 text-[11px] mb-2.5 leading-snug">
            Switch in-memory role to preview dashboards:
          </p>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => switchRole("guest")}
              className={`p-2 rounded-xl text-left border transition-all focus-on-dark ${
                role === "guest"
                  ? "bg-platinum text-ink-900 border-ice font-bold shadow-sm"
                  : "bg-ink-950/60 text-platinum border-platinum/20 hover:border-ice/50"
              }`}
            >
              <div className="font-medium text-xs">Guest</div>
              <div className="text-[10px] opacity-75">Public Site</div>
            </button>

            <button
              type="button"
              onClick={() => switchRole("student")}
              className={`p-2 rounded-xl text-left border transition-all focus-on-dark ${
                role === "student"
                  ? "bg-platinum text-ink-900 border-ice font-bold shadow-sm"
                  : "bg-ink-950/60 text-platinum border-platinum/20 hover:border-ice/50"
              }`}
            >
              <div className="font-medium text-xs flex items-center gap-1">
                <GraduationCap className="w-3 h-3" /> Student
              </div>
              <div className="text-[10px] opacity-75">Ro2512Sh_</div>
            </button>

            <button
              type="button"
              onClick={() => switchRole("tutor")}
              className={`p-2 rounded-xl text-left border transition-all focus-on-dark ${
                role === "tutor"
                  ? "bg-platinum text-ink-900 border-ice font-bold shadow-sm"
                  : "bg-ink-950/60 text-platinum border-platinum/20 hover:border-ice/50"
              }`}
            >
              <div className="font-medium text-xs flex items-center gap-1">
                <UserCheck className="w-3 h-3" /> Tutor
              </div>
              <div className="text-[10px] opacity-75">He0111ya</div>
            </button>

            <button
              type="button"
              onClick={() => switchRole("admin")}
              className={`p-2 rounded-xl text-left border transition-all focus-on-dark ${
                role === "admin"
                  ? "bg-platinum text-ink-900 border-ice font-bold shadow-sm"
                  : "bg-ink-950/60 text-platinum border-platinum/20 hover:border-ice/50"
              }`}
            >
              <div className="font-medium text-xs flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Admin
              </div>
              <div className="text-[10px] opacity-75">2FA Mock</div>
            </button>
          </div>

          {user && (
            <div className="mt-2.5 pt-2 border-t border-platinum/20 text-[10px] font-mono text-platinum/80">
              Active ID: <span className="text-ice font-medium">{user.id}</span>
            </div>
          )}
        </div>
      )}

      {/* Compact Collapsed Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink-950/95 border border-platinum/25 hover:border-ice transition-all text-[10px] text-platinum group shadow-depth-card focus-on-dark"
        title="Toggle Mock Session Dev Switcher"
        aria-expanded={isOpen}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-ice" />
        <span className="font-mono uppercase tracking-wider text-platinum">
          {isDemoMode ? "Demo roles" : "ROLE"}:{" "}
          <span className="text-ice font-medium">{role}</span>
        </span>
        {isOpen ? (
          <ChevronDown className="w-3 h-3 text-platinum/80 group-hover:text-ice" />
        ) : (
          <ChevronUp className="w-3 h-3 text-platinum/80 group-hover:text-ice" />
        )}
      </button>
    </div>
  );
}
