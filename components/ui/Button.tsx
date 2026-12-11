"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ice" | "lavender" | "platinum" | "secondary" | "outline" | "outline-dark" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "ice",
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
      sm: "px-4 py-2 min-h-[40px] text-xs font-medium tracking-wide",
      md: "px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium tracking-wide",
      lg: "px-7 py-3.5 min-h-[48px] text-sm sm:text-base font-medium tracking-wide",
    };

    const iceClasses =
      "bg-ice text-ink-900 font-semibold hover:bg-platinum rounded-full shadow-depth-card active:scale-[0.98] transition-all focus-on-dark";

    const variantClasses = {
      ice: iceClasses,
      lavender: iceClasses,
      platinum:
        "bg-platinum text-ink-900 border border-platinum rounded-full font-semibold shadow-depth-card hover:bg-ice active:scale-[0.98] transition-all focus-on-light",
      secondary:
        "bg-ink-800 border border-ice/25 text-platinum hover:border-ice hover:bg-ink-700 rounded-full font-medium active:scale-[0.98] transition-all focus-on-dark",
      outline:
        "border border-platinum/40 text-platinum hover:bg-ice/10 hover:border-ice rounded-full font-medium active:scale-[0.98] transition-all focus-on-dark",
      "outline-dark":
        "border border-ink-900/35 text-ink-900 bg-platinum hover:bg-ice/40 hover:border-ink-900 rounded-full font-semibold active:scale-[0.98] transition-all focus-on-light",
      ghost:
        "text-ink-900/80 hover:text-ink-900 hover:bg-ink-900/10 rounded-full font-medium active:scale-[0.98] transition-all focus-on-light",
      danger:
        "bg-ink-950 border border-platinum/40 text-ice hover:bg-ink-800 rounded-full font-semibold active:scale-[0.98] transition-all focus-on-dark",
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
