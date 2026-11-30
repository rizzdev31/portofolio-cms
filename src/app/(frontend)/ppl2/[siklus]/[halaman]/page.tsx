import { notFound } from "next/navigation";
import Image from "next/image";
import { ppl2Siklus } from "@/data/ppl2";
import { fotoRandom } from "@/data/ppl2-fotos";
import Ppl2Cover from "@/components/ppl2/Ppl2Cover";
import Ppl2CoverVideo from "@/components/ppl2/Ppl2CoverVideo";
import Ppl2Decor, { type DecorVariant } from "@/components/ppl2/Ppl2Decor";

// Sampul video per tipe halaman siklus (non-mengajar tetap sampul gradient)
const sampulVideo: Record<string, string> = {
  artefak: "/assets/video/sampul-artefak.mp4",
  analisis: "/assets/video/sampul-analisis.mp4",
  penilaian: "/assets/video/sampul-penilaian.mp4",
};

// Foto dokumentasi khusus per siklus (hanya halaman Artefak Pembelajaran)
const dokumentasiFotos: Record<string, string[]> = {
  pplt: ["/assets/ppl2/dokumentasi/pplt-1.jpg", "/assets/ppl2/dokumentasi/pplt-2.jpg"],
  "pplm-1": ["/assets/ppl2/dokumentasi/s1-1.jpg", "/assets/ppl2/dokumentasi/s1-2.jpg"],
  "pplm-2": ["/assets/ppl2/dokumentasi/s2-1.jpg", "/assets/ppl2/dokumentasi/s2-2.jpg"],
  "pplm-3": ["/assets/ppl2/dokumentasi/s3-1.jpg", "/assets/ppl2/dokumentasi/s3-2.jpg"],
  "pplm-4": ["/assets/ppl2/dokumentasi/s4-1.jpg", "/assets/ppl2/dokumentasi/s4-2.jpg"],
};
import DriveBooks from "@/components/ppl2/DriveBooks";
import AnalisisView from "@/components/ppl2/AnalisisView";
import FotoLayout from "@/components/ppl2/FotoLayout";

export function generateStaticParams() {
  return ppl2Siklus.flatMap((s) =>
    s.halaman.map((h) => ({ siklus: s.slug, halaman: h.slug })),
  );
}

export default async function Ppl2HalamanPage({
  params,
}: {
  params: Promise<{ siklus: string; halaman: string }>;
}) {
  const { siklus, halaman } = await params;
  const si = ppl2Siklus.findIndex((x) => x.slug === siklus);
  const s = ppl2Siklus[si];
  const h = s?.halaman.find((x) => x.slug === halaman);
  if (!s || !h) notFound();

  const isNon = s.slug === "non-mengajar";
  const off = (si * 5 + s.halaman.indexOf(h) * 2) % fotoRandom.length;
  const fotos = isNon
    ? []
    : [0, 1, 2, 3, 4].map((k) => fotoRandom[(off + k) % fotoRandom.length]);

  const decor: DecorVariant = isNon
    ? h.tipe === "foto"
      ? "foto"
      : "nonmengajar"
    : (h.tipe as DecorVariant);

  const videoSrc = isNon ? undefined : sampulVideo[h.tipe];

  return (
    <div className="relative flex flex-col gap-10">
      <Ppl2Decor variant={decor} />
      {videoSrc ? (
        <Ppl2CoverVideo src={videoSrc} judul={h.judul} />
      ) : (
        <Ppl2Cover eyebrow={s.label} judul={h.judul} subjudul={h.subjudul} />
      )}

      {h.tipe === "artefak" && <DriveBooks files={h.files!} />}
      {h.tipe === "penilaian" && <DriveBooks files={[h.penilaian!]} />}
      {h.tipe === "analisis" && <AnalisisView halaman={h} fotos={fotos} />}
      {h.tipe === "foto" && <FotoLayout fotos={h.fotos!} />}

      {/* Dokumentasi — 2 foto khusus per siklus (hanya halaman Artefak Pembelajaran) */}
      {!isNon && h.tipe === "artefak" && dokumentasiFotos[s.slug] && (
        <section className="flex flex-col gap-4">
          <h3 className="text-center font-display text-lg font-extrabold text-[#8E1EA2]">
            Dokumentasi {s.label}
          </h3>
          <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-5">
            {dokumentasiFotos[s.slug].map((src, k) => (
              <div
                key={k}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border-[6px] border-white shadow-[0_16px_38px_-18px_rgba(142,30,162,0.6)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] ${
                  k % 2 ? "rotate-2" : "-rotate-2"
                }`}
              >
                <Image src={src} alt="" fill sizes="(max-width:640px) 45vw, 320px" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
