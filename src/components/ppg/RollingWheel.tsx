"use client";

import Image from "next/image";

/** Roda putar — berputar terus agar terlihat hidup. Pause saat hover. */
export default function RollingWheel({ src, size = 420 }: { src: string; size?: number }) {
  return (
    <div className="group relative" style={{ width: size, height: size, maxWidth: "92vw" }}>
      {/* halo bercahaya di belakang */}
      <span
        className="pointer-events-none absolute inset-0 -z-10 scale-110 rounded-full blur-2xl"
        style={{ background: "radial-gradient(circle,rgba(255,255,255,0.5),transparent 65%)" }}
      />
      {/* roda berputar */}
      <div className="relative h-full w-full drop-shadow-2xl [animation:ppgSpin_16s_linear_infinite] group-hover:[animation-play-state:paused]">
        <Image
          src={src}
          alt="Roda putar nomor"
          fill
          sizes="420px"
          className="select-none object-contain"
          priority
        />
      </div>
    </div>
  );
}
