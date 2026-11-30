"use client";

import type { ReactNode } from "react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Icon from "./Icon";
import Blossom from "./Blossom";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow?: string;
  /** boleh string atau JSX (mis. kata di-pink dengan <span className="text-blossom-500">) */
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  /** tampilkan dekorasi bunga hibiscus di samping judul */
  blossom?: boolean;
}

/** Judul section konsisten — eyebrow + dekorasi, mendukung judul dua warna. */
export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  blossom = false,
}: SectionTitleProps) {
  return (
    <ScrollReveal
      className={cn(
        "relative flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {blossom && (
        <Blossom
          size={104}
          rotate={-12}
          className={cn(
            // di belakang teks (-z-10) + di pojok atas agar tidak menutupi judul
            "pointer-events-none absolute -z-10 opacity-80",
            align === "center" ? "-top-14 right-0 hidden sm:block" : "-top-12 -right-2 sm:right-6",
          )}
        />
      )}
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-blossom-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blossom-600">
          <Icon name="sparkles" size={14} className="text-blossom-500" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-ink-soft",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
