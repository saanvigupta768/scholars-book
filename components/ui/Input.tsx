"use client";

import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  theme?: "platinum" | "mocha";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      theme = "platinum",
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    const themeClasses =
      theme === "platinum"
        ? "bg-platinum text-ink-900 border-ink-900/25 focus:border-ink-900 focus:ring-2 focus:ring-mocha-ink/25 placeholder:text-ink-900/60"
        : "bg-ink-950/75 text-platinum border-platinum/35 focus:border-ice focus:ring-2 focus:ring-lavender/40 placeholder:text-platinum/60";

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className={`block text-xs font-mono tracking-wider uppercase font-medium ${
              theme === "platinum" ? "text-ink-900" : "text-ice"
            }`}
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div
              className={`absolute left-3.5 pointer-events-none ${
                theme === "platinum" ? "text-ink-700" : "text-ice"
              }`}
            >
              {leftIcon}
            </div>
          )}

          <input
            id={inputId}
            ref={ref}
            className={`w-full py-2.5 px-3.5 rounded-2xl border text-sm transition-all focus:outline-none disabled:opacity-50 ${
              leftIcon ? "pl-10" : ""
            } ${rightIcon ? "pr-10" : ""} ${
              error ? "border-ink-900 ring-1 ring-mocha-ink" : ""
            } ${themeClasses} ${className}`}
            {...props}
          />

          {rightIcon && (
            <div
              className={`absolute right-3.5 pointer-events-none ${
                theme === "platinum" ? "text-ink-700" : "text-ice"
              }`}
            >
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p
            className={`text-xs font-mono mt-1 font-medium ${
              theme === "platinum" ? "text-ink-900 underline" : "text-ice underline"
            }`}
          >
            {error}
          </p>
        )}
        {!error && helperText && (
          <p
            className={`text-[11px] font-mono mt-0.5 ${
              theme === "platinum" ? "text-ink-700" : "text-platinum/80"
            }`}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
