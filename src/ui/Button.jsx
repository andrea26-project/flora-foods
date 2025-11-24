import React from "react";

export default function Button({
  as = "button",
  href = "#",
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...props // <- capture onClick, type, etc.
}) {
  const sizes = {
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base",
  };

  const base =
    `inline-flex items-center justify-center gap-2 rounded-2xl font-semibold ` +
    `transition active:translate-y-[1px] focus-visible:outline-none ` +
    `focus-visible:ring-2 focus-visible:ring-offset-2 ` +
    `${sizes[size]} ${className}`;

  const variants = {
    primary:
      base +
      " bg-gradient-to-r from-coral to-amber-400 text-white hover:opacity-90 focus-visible:ring-coral",
    secondary:
      base +
      " bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 focus-visible:ring-neutral-300",
    ghost:
      base +
      " text-neutral-700 hover:bg-neutral-100",
  };

  if (as === "a") {
    return (
      <a href={href} className={variants[variant]} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={variants[variant]} {...props}>
      {children}
    </button>
  );
}
