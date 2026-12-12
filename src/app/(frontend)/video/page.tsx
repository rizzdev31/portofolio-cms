import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import VideoCard from "@/components/cards/VideoCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Blossom from "@/components/ui/Blossom";

export const metadata: Metadata = {
  title: "Video",
  description: "Video pembelajaran praktik mengajar tiap siklus di SMPN 18 Surabaya.",
};

export default async function VideoPage() {
  const { video, meta } = await getSiteContent();

  return (
    <div className="flex flex-col gap-14">
      {/* Header band */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-card">
          <div className="relative h-48 w-full sm:h-64">
            <Image
              src="/assets/lampiran/class-3.jpg"
              alt="Kegiatan pembelajaran"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
          </div>
        </div>
        <ScrollReveal className="relative -mt-10 px-2">
          <Blossom size={120} className="absolute -top-6 right-2 opacity-90 sm:right-10" />
          <h1 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Video <span className="text-blossom-500">Pembelajaran</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            Dokumentasi lengkap materi, LKPD, presentasi, dan video pembelajaran{" "}
            {meta.sekolah} untuk setiap siklus pengajaran.
          </p>
        </ScrollReveal>
      </section>

      <section className="container-page flex flex-col gap-14">
        {video.map((item, i) => (
          <VideoCard key={item.id} video={item} reverse={i % 2 === 1} />
        ))}
      </section>
    </div>
  );
}
