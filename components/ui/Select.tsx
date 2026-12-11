"use client";

import React, { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  theme?: "platinum" | "mocha";
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className = "",
      label,
      helperText,
      error,
      options,
      theme = "platinum",
      id,
      ...props
    },
    ref
  ) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    const themeClasses =
      theme === "platinum"
        ? "bg-platinum-highlight text-mocha-ink border-mocha/25 focus:border-mocha-ink focus:ring-2 focus:ring-mocha-ink/25"
        : "bg-mocha-deep/75 text-platinum border-platinum/35 focus:border-lavender focus:ring-2 focus:ring-lavender/40";

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={selectId}
            className={`block text-xs font-mono tracking-wider uppercase font-medium ${
              theme === "platinum" ? "text-mocha-ink" : "text-lavender"
            }`}
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          <select
            id={selectId}
            ref={ref}
            className={`w-full py-2.5 px-3.5 pr-10 rounded-2xl border text-sm appearance-none transition-all focus:outline-none disabled:opacity-50 ${themeClasses} ${
              error ? "border-mocha-ink" : ""
            } ${className}`}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-platinum text-mocha-ink">
                {opt.label}
              </option>
            ))}
          </select>

          <ChevronDown
            className={`w-4 h-4 absolute right-3.5 pointer-events-none ${
              theme === "platinum" ? "text-mocha-shade" : "text-lavender"
            }`}
          />
        </div>

        {error && (
          <p className="text-xs text-mocha-ink font-mono mt-1 underline">{error}</p>
        )}
        {!error && helperText && (
          <p
            className={`text-[11px] font-mono mt-0.5 ${
              theme === "platinum" ? "text-mocha-shade" : "text-platinum/80"
            }`}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
