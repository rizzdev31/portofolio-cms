import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Dekorasi bunga hibiscus pink (asset asli dari desain). Dipakai sebagai
 * aksen di header section. Pointer-events none agar tidak mengganggu.
 */
export default function Blossom({
  className,
  size = 180,
  flip = false,
  rotate = 0,
}: {
  className?: string;
  size?: number;
  flip?: boolean;
  rotate?: number;
}) {
  return (
    <Image
      src="/assets/decor/hibiscus.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      className={cn("pointer-events-none select-none", className)}
      style={{
        transform: `${flip ? "scaleX(-1) " : ""}rotate(${rotate}deg)`,
      }}
    />
  );
}
