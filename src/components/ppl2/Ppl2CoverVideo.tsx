import HeroVideo from "@/components/sections/HeroVideo";
import Blossom from "@/components/ui/Blossom";

/**
 * Sampul video PPL 2 — video (16:9) di-stretch penuh selebar layout sampul,
 * fit cover tanpa crop (video memang 16:9) agar tulisan di dalam video tetap
 * terlihat utuh. Dipakai untuk halaman Artefak, Analisis, dan Penilaian.
 */
export default function Ppl2CoverVideo({
  src,
  judul,
}: {
  src: string;
  judul: string;
}) {
  return (
    <div className="relative">
      {/* bunga aksen mengintip di pojok bingkai */}
      <Blossom
        size={104}
        rotate={-16}
        className="pointer-events-none absolute -left-5 -top-5 z-20 opacity-90 drop-shadow-md"
      />
      <Blossom
        size={88}
        rotate={14}
        flip
        className="pointer-events-none absolute -bottom-5 -right-4 z-20 opacity-85 drop-shadow-md"
      />

      <HeroVideo
        src={src}
        fit="cover"
        ratio="16/9"
        className="rounded-[2.2rem] border-[5px] border-white shadow-[0_24px_60px_-22px_rgba(142,30,162,0.6)]"
        fallback={
          <div
            className="grid h-full w-full place-items-center px-6 text-center text-white"
            style={{ background: "linear-gradient(135deg,#8E1EA2 0%,#C654C3 55%,#ED96D7 100%)" }}
          >
            <div>
              <p className="font-display text-2xl font-extrabold drop-shadow sm:text-4xl">{judul}</p>
              <p className="mt-1 text-xs text-white/80">Video sampul (1920×1080)</p>
            </div>
          </div>
        }
      />
    </div>
  );
}
