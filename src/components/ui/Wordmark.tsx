import { cn } from "@/lib/utils";

/**
 * Wordmark "Portofolio" — script font (Pacifico) sesuai desain.
 * `variant="hero"` = pink gradient di atas terang; `variant="footer"` =
 * outline/embossed terang di atas latar pink.
 */
export default function Wordmark({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "footer";
}) {
  return (
    <span
      className={cn(
        "select-none font-script leading-none",
        variant === "hero" ? "text-gradient" : "text-white/95",
        className,
      )}
      style={
        variant === "footer"
          ? { textShadow: "0 2px 0 rgba(159,56,107,0.35), 0 6px 18px rgba(0,0,0,0.12)" }
          : undefined
      }
    >
      Portofolio
    </span>
  );
}
