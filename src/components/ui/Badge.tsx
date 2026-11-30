import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  tone?: "pink" | "lilac" | "mint" | "gold";
  withDot?: boolean;
}

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  pink: "bg-blossom-100 text-blossom-700",
  lilac: "bg-lilac/15 text-lilac",
  mint: "bg-mint/20 text-emerald-600",
  gold: "bg-gold/20 text-amber-600",
};

const dotColors: Record<NonNullable<BadgeProps["tone"]>, string> = {
  pink: "bg-blossom-500",
  lilac: "bg-lilac",
  mint: "bg-emerald-500",
  gold: "bg-amber-500",
};

/** Label kategori (artefak/video). */
export default function Badge({
  children,
  className,
  tone = "pink",
  withDot = false,
}: BadgeProps) {
  return (
    <span className={cn("pill", tones[tone], className)}>
      {withDot && (
        <span className={cn("h-1.5 w-1.5 rounded-full", dotColors[tone])} />
      )}
      {children}
    </span>
  );
}
