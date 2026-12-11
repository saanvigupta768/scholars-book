"use client";

import React, { useRef, useState } from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "platinum" | "glass" | "mocha";
  padding?: "none" | "sm" | "md" | "lg";
  tilt?: boolean;
}

export function Card({
  className = "",
  variant = "platinum",
  padding = "md",
  tilt = true,
  children,
  onMouseMove,
  onMouseLeave,
  style,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltTransform, setTiltTransform] = useState<string>("");

  const paddingClasses = {
    none: "",
    sm: "p-4 sm:p-5",
    md: "p-6 sm:p-7",
    lg: "p-7 sm:p-9",
  };

  const variantClasses = {
    platinum: "platinum-surface border border-ink-900/10 shadow-depth-card",
    glass: "ink-card-dark text-platinum",
    mocha: "ink-card-dark text-platinum",
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (!tilt || !cardRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 5.5).toFixed(2);
    const rotateY = (x * 5.5).toFixed(2);
    setTiltTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    if (tilt) {
      setTiltTransform("");
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tiltTransform || undefined,
        transition: tiltTransform
          ? "transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease"
          : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease",
        ...style,
      }}
      className={`${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
