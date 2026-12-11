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
    lavender: "bg-lavender text-mocha-ink border border-platinum font-medium shadow-sm",
    platinum: "bg-platinum text-mocha-ink border border-mocha/20 font-medium",
    mocha: "bg-mocha-deep text-platinum border border-platinum/35 font-medium",
    outline: "border border-platinum/55 text-lavender bg-mocha-shade/50",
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
