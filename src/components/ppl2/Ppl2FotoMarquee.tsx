"use client";

import Image from "next/image";

/**
 * Galeri foto PPL 2 — 3 baris marquee otomatis arah berselang-seling, jalan
 * terus menampilkan banyak foto. Ringan (CSS animation), pause saat hover,
 * tiap foto miring lucu & "pop" saat disentuh.
 */
function Row({
  imgs,
  dir,
  dur,
}: {
  imgs: string[];
  dir: "l" | "r";
  dur: number;
}) {
  const list = [...imgs, ...imgs]; // gandakan 2x → loop -50% mulus
  return (
    <div className="group relative overflow-hidden py-2">
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent" />
      <div
        className="flex w-max gap-4 group-hover:[animation-play-state:paused]"
        style={{
          animation: `${dir === "l" ? "ppl2MarqueeL" : "ppl2MarqueeR"} ${dur}s linear infinite`,
        }}
      >
        {list.map((src, i) => (
          <div
            key={i}
            className={`relative h-36 w-52 shrink-0 overflow-hidden rounded-[1.3rem] border-[5px] border-white shadow-lg transition-transform duration-300 hover:z-20 hover:scale-110 hover:!rotate-0 sm:h-44 sm:w-64 ${
              i % 3 === 0 ? "-rotate-2" : i % 3 === 1 ? "rotate-2" : "-rotate-1"
            }`}
          >
            <Image src={src} alt="" fill sizes="256px" className="object-cover" />
            <span className="pointer-events-none absolute inset-0 rounded-[1rem] ring-1 ring-[#8E1EA2]/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Ppl2FotoMarquee({ fotos }: { fotos: string[] }) {
  const n = Math.floor(fotos.length / 3) || 1;
  const row1 = fotos.slice(0, n);
  const row2 = fotos.slice(n, n * 2);
  const row3 = fotos.slice(n * 2);

  return (
    <div className="flex flex-col gap-3">
      <style>{`
        @keyframes ppl2MarqueeL { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes ppl2MarqueeR { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
      <Row imgs={row1} dir="l" dur={34} />
      <Row imgs={row2} dir="r" dur={40} />
      <Row imgs={row3} dir="l" dur={30} />
    </div>
  );
}
