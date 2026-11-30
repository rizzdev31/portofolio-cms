import { cn } from "@/lib/utils";

/** Band kutipan — varian "pink" (gradient) atau "navy". */
export default function QuoteBand({
  teks,
  oleh,
  variant = "pink",
  className,
}: {
  teks: string;
  oleh: string;
  variant?: "pink" | "navy";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] p-8 text-center shadow-card sm:p-12",
        variant === "pink"
          ? "bg-blossom-gradient text-white"
          : "bg-navy text-white",
        className,
      )}
    >
      <span className="pointer-events-none absolute left-6 top-2 font-script text-7xl text-white/25">
        “
      </span>
      <p className="relative mx-auto max-w-3xl font-display text-lg font-semibold leading-relaxed sm:text-2xl">
        {teks}
      </p>
      <p className="relative mt-4 text-sm font-medium text-white/85">— {oleh}</p>
    </div>
  );
}
