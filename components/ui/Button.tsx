"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "lavender" | "platinum" | "secondary" | "outline" | "outline-dark" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "lavender",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: "px-4 py-2 min-h-[40px] text-xs font-mono tracking-wider",
      md: "px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-mono tracking-wider",
      lg: "px-7 py-3.5 min-h-[48px] text-sm sm:text-base font-mono tracking-wider",
    };

    const variantClasses = {
      lavender: "chrome-btn-fill rounded-full focus-on-mocha",
      platinum:
        "bg-gradient-to-b from-platinum-highlight to-platinum text-mocha-ink border border-white/80 rounded-full font-bold shadow-depth-card hover:-translate-y-0.5 active:scale-[0.98] transition-all focus-on-platinum",
      secondary:
        "mocha-surface border border-platinum/40 text-platinum hover:border-lavender hover:bg-mocha-warm/40 rounded-full font-medium active:scale-[0.98] transition-all focus-on-mocha",
      outline:
        "chrome-edge text-platinum hover:bg-lavender/15 rounded-full font-medium active:scale-[0.98] transition-all focus-on-mocha",
      "outline-dark":
        "border border-mocha-ink/40 text-mocha-ink bg-platinum-highlight/60 hover:bg-lavender/70 hover:border-mocha-ink rounded-full font-semibold active:scale-[0.98] transition-all focus-on-platinum",
      ghost:
        "text-mocha-ink/80 hover:text-mocha-ink hover:bg-mocha-ink/10 rounded-full font-medium active:scale-[0.98] transition-all focus-on-platinum",
      danger:
        "bg-mocha-deep border border-platinum/45 text-lavender hover:bg-mocha-ink rounded-full font-semibold active:scale-[0.98] transition-all focus-on-mocha",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`inline-flex items-center justify-center gap-2 transition-all disabled:opacity-45 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {!isLoading && leftIcon}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
