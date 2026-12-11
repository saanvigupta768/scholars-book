"use client";

import React from "react";
import { Check } from "lucide-react";

export interface StepItem {
  id: number;
  title: string;
  subtitle?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  className?: string;
}

export function Stepper({
  steps,
  currentStep,
  onStepClick,
  className = "",
}: StepperProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between relative">
        <div
          aria-hidden="true"
          className="absolute top-5 left-4 right-4 h-0.5 bg-mocha/20 z-0"
        />

        {steps.map((step, idx) => {
          const isCompleted = currentStep > idx;
          const isCurrent = currentStep === idx;
          const isClickable = onStepClick && idx < currentStep;

          return (
            <div
              key={step.id}
              onClick={() => isClickable && onStepClick(idx)}
              className={`relative z-10 flex flex-col items-center group ${
                isClickable ? "cursor-pointer" : ""
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs sm:text-sm font-medium transition-all duration-300 ${
                  isCompleted
                    ? "bg-mocha text-platinum shadow-md border border-lavender"
                    : isCurrent
                    ? "bg-lavender text-mocha-ink shadow-lavender-glow scale-110 ring-4 ring-mocha/20 border border-white"
                    : "bg-platinum-muted text-mocha-shade border border-mocha/25"
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : step.id}
              </div>

              <div className="hidden sm:block text-center mt-2 max-w-[120px]">
                <div
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    isCurrent ? "text-mocha-ink font-medium" : "text-mocha-shade"
                  }`}
                >
                  {step.title}
                </div>
                {step.subtitle && (
                  <div className="text-[10px] text-mocha-shade/85">{step.subtitle}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
