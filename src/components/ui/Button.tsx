"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Icon, { type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  icon?: IconName;
  iconRight?: IconName;
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-blossom-gradient text-white shadow-pill hover:shadow-glow hover:brightness-105",
  secondary:
    "bg-white text-blossom-600 border border-blossom-200 hover:border-blossom-300 hover:bg-blossom-50 shadow-soft",
  ghost: "bg-transparent text-blossom-600 hover:bg-blossom-50",
};

/** Tombol bertema (mis. "Kunjungi Tempat", "Buka di Drive"). */
export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
  iconRight,
  external,
  className,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
    styles[variant],
    className,
  );

  const inner = (
    <>
      {icon && <Icon name={icon} size={18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={18} />}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.04 },
    whileTap: { scale: 0.97 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...motionProps}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {inner}
    </motion.button>
  );
}
