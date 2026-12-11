import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "lavender" | "platinum" | "mocha" | "outline";
  size?: "sm" | "md";
}

export function Badge({
  className = "",
  variant = "lavender",
  size = "sm",
  children,
  ...props
}: BadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-[10px]",
    md: "px-3 py-1 text-xs",
  };

  const variantClasses = {
    lavender: "bg-ice text-ink-900 border border-platinum font-medium shadow-sm",
    platinum: "bg-platinum text-ink-900 border border-ink-900/20 font-medium",
    mocha: "bg-ink-950 text-platinum border border-platinum/35 font-medium",
    outline: "border border-platinum/55 text-ice bg-ink-950/50",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono uppercase tracking-wider ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
