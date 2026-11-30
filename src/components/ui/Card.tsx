import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

/** Container kartu generik — radius & shadow lembut sesuai tema. */
export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/70 bg-white/80 p-6 shadow-card backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
