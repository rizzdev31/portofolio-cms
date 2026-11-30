"use client";

import Image from "next/image";
import Icon, { type IconName } from "@/components/ui/Icon";
import YouTubeEmbed from "@/components/embeds/YouTubeEmbed";
import ScrollReveal from "@/components/motion/ScrollReveal";
import type { Ppl2Halaman } from "@/data/ppl2";

const icons: IconName[] = ["spark", "book", "slides", "star", "pencil"];
const GRAD = "linear-gradient(135deg,#8E1EA2 0%,#C654C3 100%)";

// Foto per kegiatan non-mengajar (diambil dari galeri dokumentasi)
const N = "/assets/ppl2/nonmengajar";
const fotoKegiatan: Record<string, string> = {
  "Piket Guru Menyambut Murid di Depan Gerbang": `${N}/piket-pagi.jpg`,
  "Inval Kelas": `${N}/inval-kelas.jpg`,
  "Kegiatan Literasi": `${N}/kegiatan-literasi.jpg`,
  "Pembiasaan Positif": `${N}/pembiasaan-positif.jpg`,
  "Makan Bergizi Gratis (MBG)": `${N}/mbg.jpg`,
  Podcast: `${N}/podcast.jpg`,
  Hadrah: `${N}/hadrah.jpg`,
  "Juri Kegiatan Hari Kartini": `${N}/juri-hari-kartini.jpg`,
  "Pembawa Acara (MC) Jalan Sehat": `${N}/mc-agustus.jpg`,
  "Membantu Mengemas Hadiah": `${N}/membantu-mengemasi-hadiah-17an.jpg`,
  "Kegiatan Memanen Lele": `${N}/panen-lele.jpg`,
  "Kegiatan Menanam Pohon": `${N}/hari-bumi.jpg`,
  "Kerja Bakti": `${N}/kerja-bakti.jpg`,
  "Upacara Bendera Hari Senin": `${N}/upacara.jpg`,
  "Upacara Peringatan 17 Agustus": `${N}/upacara-hari-agustus.jpg`,
  "Kegiatan Pramuka": `${N}/pramuka.jpg`,
  "Kegiatan Sosialisasi Bebas Narkoba": `${N}/sosialisasi-napza-bersama-profesi-ners.jpg`,
  "Refleksi Media Inovasi Pembelajaran": `${N}/media.jpg`,
  "Penyerahan Kenang-Kenangan Media Inovasi Pembelajaran": `${N}/penyerahan-media.jpg`,
  "Kegiatan Dharmawanita: Menyiapkan dan Mengemas Snack": `${N}/kegiatan-dharmawanita.jpg`,
  "Kegiatan Dharmawanita: Menyiapkan Makanan": `${N}/membantu-konsumsi.jpg`,
};

export default function AnalisisView({ halaman }: { halaman: Ppl2Halaman; fotos?: string[] }) {
  // ── Daftar kegiatan (Non Mengajar) — tiap kartu diberi foto yang sesuai ──
  if (halaman.kegiatan) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {halaman.kegiatan.map((k, i) => {
          const foto = fotoKegiatan[k.judul];
          return (
            <ScrollReveal
              as="article"
              key={i}
              className="group relative flex flex-col overflow-hidden rounded-[1.4rem] border border-[#ED96D7]/40 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              {foto ? (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={foto}
                    alt={k.judul}
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a0033]/70 via-[#2a0033]/10 to-transparent" />
                  <span
                    className="absolute left-3 top-3 grid h-9 w-9 -rotate-3 place-items-center rounded-xl text-sm font-extrabold text-white shadow-lg ring-2 ring-white/70 transition-transform duration-300 group-hover:rotate-0"
                    style={{ background: GRAD }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="absolute inset-x-3 bottom-2 font-display text-sm font-extrabold leading-snug text-white drop-shadow">
                    {k.judul}
                  </h3>
                </div>
              ) : (
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#8E1EA2] to-[#ED96D7]" />
              )}

              <div className="flex flex-1 flex-col gap-2 p-5">
                {!foto && (
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold text-white"
                      style={{ background: GRAD }}
                    >
                      {i + 1}
                    </span>
                    <h3 className="font-display text-sm font-bold leading-snug text-[#8E1EA2]">
                      {k.judul}
                    </h3>
                  </div>
                )}
                <p className="text-sm leading-relaxed text-black/70">{k.teks}</p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    );
  }

  // ── Analisis materi (siklus): materi teks dulu, video full di bawah ──
  const sections = halaman.analisis ?? [];
  const materi = sections.filter((s) => !s.youtubeId);
  const video = sections.find((s) => s.youtubeId);

  return (
    <div className="flex flex-col gap-10">
      {/* Materi — layouting rapi, tanpa foto */}
      <div className="flex flex-col gap-6">
        {materi.map((s, i) => (
          <ScrollReveal
            key={i}
            as="article"
            className="relative overflow-hidden rounded-[1.6rem] border border-[#ED96D7]/40 bg-white p-6 shadow-md sm:p-8"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1.5" style={{ background: GRAD }} />
            <div className="mb-4 flex items-center gap-3">
              <span
                className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow"
                style={{ background: GRAD }}
              >
                <Icon name={icons[i] ?? "spark"} size={20} />
                <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-white text-[11px] font-extrabold text-[#8E1EA2] shadow">
                  {i + 1}
                </span>
              </span>
              <h2 className="font-display text-lg font-extrabold leading-tight text-[#8E1EA2] sm:text-xl">
                {s.heading}
              </h2>
            </div>
            <p className="whitespace-pre-line text-justify text-[15px] leading-[1.9] text-black/75">
              {s.teks}
            </p>
          </ScrollReveal>
        ))}
      </div>

      {/* Video pembelajaran — full 1920×1080 */}
      {video && (
        <ScrollReveal
          as="section"
          className="relative flex flex-col gap-5 overflow-hidden rounded-[1.8rem] bg-[linear-gradient(135deg,#8E1EA2_0%,#C654C3_100%)] p-6 text-white shadow-[0_24px_60px_-24px_rgba(142,30,162,0.7)] sm:p-9"
        >
          <span className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <span className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

          <div className="relative flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/20 backdrop-blur">
              <Icon name="video" size={22} />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">
                1920 × 1080
              </p>
              <h2 className="font-display text-lg font-extrabold leading-tight sm:text-2xl">
                Analisis Video Pembelajaran per Materi
              </h2>
            </div>
          </div>

          <div className="relative w-full">
            <YouTubeEmbed youtubeId={video.youtubeId!} title="Analisis Video Pembelajaran per Materi" />
          </div>

          <p className="relative whitespace-pre-line text-justify text-[15px] leading-[1.9] text-white/90">
            {video.teks}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
