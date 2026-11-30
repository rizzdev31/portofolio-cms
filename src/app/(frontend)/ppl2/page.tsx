import { ppl2Beranda } from "@/data/ppl2";
import { fotoRandom } from "@/data/ppl2-fotos";
import HeroVideo from "@/components/sections/HeroVideo";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Ppl2Decor from "@/components/ppl2/Ppl2Decor";
import Ppl2Lokasi from "@/components/ppl2/Ppl2Lokasi";
import Ppl2FotoMarquee from "@/components/ppl2/Ppl2FotoMarquee";
import Ppl2PanduanDosen from "@/components/ppl2/Ppl2PanduanDosen";

export default function Ppl2Beranda() {
  const b = ppl2Beranda;
  return (
    <div className="relative flex flex-col gap-12">
      <Ppl2Decor variant="beranda" />
      {/* Video sampul 16:9 (langsung tampil) */}
      <div className="mx-auto w-full max-w-6xl">
        <HeroVideo
          src={b.video}
          fit="cover"
          ratio="16/9"
          className="rounded-[1.8rem] border-[5px] border-white shadow-[0_24px_60px_-22px_rgba(142,30,162,0.6)]"
          fallback={
            <div
              className="grid h-full w-full place-items-center text-center text-white"
              style={{ background: "linear-gradient(135deg,#8E1EA2,#ED96D7)" }}
            >
              <div className="px-6">
                <p className="text-sm font-semibold">Video sampul (1920×1080)</p>
                <p className="text-xs text-white/80">Taruh di /assets/video/ppl2.mp4</p>
              </div>
            </div>
          }
        />
      </div>

      {/* Apa itu PPL 2 */}
      <ScrollReveal className="flex flex-col gap-3 rounded-[1.8rem] border border-[#ED96D7]/40 bg-white p-7 shadow-lg">
        <h2 className="font-display text-2xl font-extrabold text-[#8E1EA2]">Apa itu PPL 2?</h2>
        {b.tentang.map((p, i) => (
          <p key={i} className="text-[15px] leading-relaxed text-black/75">
            {p}
          </p>
        ))}
      </ScrollReveal>

      {/* Panduan Dosen — peta penilaian link ke tiap siklus */}
      <Ppl2PanduanDosen />

      {/* Lokasi PPL — maps interaktif (sinkron design utama) */}
      <section className="flex flex-col gap-4">
        <h2 className="text-center font-display text-2xl font-extrabold text-[#8E1EA2]">Lokasi PPL</h2>
        <Ppl2Lokasi nama={b.lokasi.nama} alamat={b.lokasi.alamat} />
      </section>

      {/* Momen PPL 2 — galeri marquee jalan terus */}
      <section className="flex flex-col gap-4">
        <h2 className="text-center font-display text-2xl font-extrabold text-[#8E1EA2]">
          Momen PPL 2
        </h2>
        <Ppl2FotoMarquee fotos={fotoRandom} />
      </section>
    </div>
  );
}
