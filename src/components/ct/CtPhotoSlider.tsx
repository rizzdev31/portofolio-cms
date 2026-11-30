"use client";

import Image from "next/image";

/**
 * Slide foto CT — 2 baris (3 atas, 3 bawah) marquee otomatis arah berlawanan.
 * Ringan (CSS animation), pause saat hover (desktop).
 */
function Row({ imgs, dir }: { imgs: string[]; dir: "l" | "r" }) {
  // digandakan 2x agar loop -50% mulus
  const list = [...imgs, ...imgs];
  return (
    <div className="group relative overflow-hidden">
      {/* gradient tepi */}
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />
      <div
        className={`flex w-max gap-4 ${
          dir === "l"
            ? "animate-[ctMarqueeL_26s_linear_infinite]"
            : "animate-[ctMarqueeR_26s_linear_infinite]"
        } group-hover:[animation-play-state:paused]`}
      >
        {list.map((src, i) => (
          <div
            key={i}
            className="relative h-40 w-60 shrink-0 overflow-hidden rounded-[1.4rem] border-[5px] border-white shadow-xl sm:h-48 sm:w-72"
          >
            <Image src={src} alt="" fill sizes="288px" className="object-cover" />
            <span className="pointer-events-none absolute inset-0 ring-1 ring-[#550080]/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CtPhotoSlider({ fotos }: { fotos: string[] }) {
  const top = fotos.slice(0, 3);
  const bottom = fotos.slice(3, 6);
  return (
    <div className="flex flex-col gap-4">
      <style>{`
        @keyframes ctMarqueeL { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes ctMarqueeR { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
      <Row imgs={top} dir="l" />
      <Row imgs={bottom} dir="r" />
    </div>
  );
}
