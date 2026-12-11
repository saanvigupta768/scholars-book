"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  theme?: "platinum" | "mocha";
  maxWidth?: "sm" | "md" | "lg" | "xl";
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  theme = "platinum",
  maxWidth = "md",
}: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  const themeClasses =
    theme === "platinum"
      ? "platinum-surface metallic-border-frame text-mocha-ink"
      : "mocha-surface metallic-border-frame text-platinum";

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-mocha-ink/70 backdrop-blur-md"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        className={`relative z-10 w-full rounded-4xl p-6 sm:p-8 overflow-hidden ${maxWidthClasses[maxWidth]} ${themeClasses}`}
      >
        <div
          className={`flex items-start justify-between pb-4 border-b mb-5 ${
            theme === "platinum" ? "border-mocha/15" : "border-platinum/20"
          }`}
        >
          <div>
            <h3 className="font-display text-xl sm:text-2xl">{title}</h3>
            {description && (
              <p
                className={`text-xs sm:text-sm mt-1 ${
                  theme === "platinum" ? "text-mocha-shade" : "text-platinum/85"
                }`}
              >
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className={`p-1.5 rounded-full transition-colors ${
              theme === "platinum"
                ? "hover:bg-mocha/10 text-mocha-ink focus-on-platinum"
                : "hover:bg-lavender/15 text-platinum focus-on-mocha"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}
