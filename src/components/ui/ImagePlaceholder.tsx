import { cn } from "@/lib/utils";
import Icon, { type IconName } from "./Icon";

interface ImagePlaceholderProps {
  /** label jelas untuk asset yang belum tersedia (PRD §4.7 & §21.7) */
  label: string;
  className?: string;
  icon?: IconName;
  rounded?: string;
}

/**
 * Placeholder berstruktur untuk asset Figma yang belum diexport.
 * Mudah diganti: cukup isi `imageUrl` di content.ts.
 */
export default function ImagePlaceholder({
  label,
  className,
  icon = "camera",
  rounded = "rounded-3xl",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden border border-dashed border-blossom-200 bg-gradient-to-br from-blossom-50 to-blush-100 text-blossom-400",
        rounded,
        className,
      )}
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-blossom-200/40 blur-xl" />
      <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-lilac/20 blur-xl" />
      <Icon name={icon} size={34} className="relative" />
      <span className="relative px-3 text-center text-xs font-medium text-blossom-500/80">
        {label}
      </span>
    </div>
  );
}
