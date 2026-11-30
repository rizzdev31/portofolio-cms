"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { content } from "@/data/content";
import { useSiteContent } from "@/lib/site-content-context";
import Icon, { type IconName } from "@/components/ui/Icon";
import Wordmark from "@/components/ui/Wordmark";
import HeroVideo from "@/components/sections/HeroVideo";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

const { footer, nav, hero } = content;

const socialIcon: Record<string, IconName> = {
  Instagram: "instagram",
  TikTok: "video",
  YouTube: "youtube",
};

export default function Footer() {
  const { meta } = useSiteContent();
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const navPills = nav.filter((n) => n.href !== "/");

  // Halaman CT & PPL2 punya footer sendiri — sembunyikan footer utama
  if (pathname.startsWith("/portofolio-ct") || pathname.startsWith("/ppl2") || pathname.startsWith("/ppg")) return null;

  return (
    <footer className="relative mt-16 overflow-hidden bg-blossom-gradient text-white">
      {/* dekorasi cahaya lembut */}
      <span className="pointer-events-none absolute -left-16 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <span className="pointer-events-none absolute -right-10 bottom-8 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
        {/* Konten */}
        <div className="flex flex-col gap-5 text-center lg:text-left">
          <Wordmark variant="footer" className="text-6xl sm:text-7xl" />

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/90 lg:mx-0">
            {footer.pesan}
          </p>

          {/* Nav pills */}
          <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
            <Link
              href="/"
              className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/30"
            >
              Hubungi Saya
            </Link>
            {navPills.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/30"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Social media */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              Social Media
            </p>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              {footer.sosial.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.platform} ${s.handle}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/25"
                >
                  <Icon name={socialIcon[s.platform] ?? "instagram"} size={18} />
                  {s.handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Video card (ganti foto) — 1920×1080, responsif mengikuti lebar */}
        <div className="group relative mx-auto w-full max-w-xl rotate-[-1deg] transition-transform duration-300 hover:rotate-0">
          {/* selotip washi */}
          <span className="absolute -top-3 left-1/2 z-20 h-7 w-28 -translate-x-1/2 -rotate-3 rounded-[4px] bg-white/40 shadow-sm ring-1 ring-white/50 backdrop-blur-sm" />
          <HeroVideo
            src={hero.footerVideo}
            poster={hero.footerPoster}
            fit="cover"
            ratio="16/9"
            className="border-[5px] border-white/85 shadow-card"
            fallback={
              <ImagePlaceholder
                label="Video footer (1920×1080) — taruh di /assets/video/footer.mp4"
                icon="video"
                rounded="rounded-none"
              />
            }
          />
          {/* caption pill */}
          <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-blossom-600 shadow-pill">
            <Icon name="play" size={13} /> Sekilas Portofolio
          </span>
        </div>
      </div>

      <div className="relative border-t border-white/20">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/80 sm:flex-row">
          <p>
            © {year} {meta.nama}, {meta.gelar} · {meta.program}
          </p>
          <p>Dibuat dengan 🌸 untuk portofolio PPG</p>
        </div>
      </div>
    </footer>
  );
}
