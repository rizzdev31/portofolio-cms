import Link from "next/link";
import { content } from "@/data/content";
import { ppl2Siklus } from "@/data/ppl2";
import Icon, { type IconName } from "@/components/ui/Icon";
import Wordmark from "@/components/ui/Wordmark";
import HeroVideo from "@/components/sections/HeroVideo";

const { footer, meta, hero } = content;

const socialIcon: Record<string, IconName> = {
  Instagram: "instagram",
  TikTok: "video",
  YouTube: "youtube",
};

const GRAD = "linear-gradient(135deg,#8E1EA2 0%,#C654C3 55%,#ED96D7 100%)";

/** Footer PPL 2 — struktur sama dengan footer utama, warna ungu, fast-action halaman PPL 2. */
export default function Ppl2Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 overflow-hidden text-white" style={{ background: GRAD }}>
      <span className="pointer-events-none absolute -left-16 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <span className="pointer-events-none absolute -right-10 bottom-8 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
        {/* Konten */}
        <div className="flex flex-col gap-5 text-center lg:text-left">
          <Wordmark variant="footer" className="text-6xl sm:text-7xl" />

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/90 lg:mx-0">
            {footer.pesan}
          </p>

          {/* Fast action — halaman PPL 2 */}
          <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
            <Link
              href="/ppl2"
              className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/30"
            >
              Beranda
            </Link>
            {ppl2Siklus.map((s) => (
              <Link
                key={s.slug}
                href={`/ppl2/${s.slug}/${s.halaman[0].slug}`}
                className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/30"
              >
                {s.label}
              </Link>
            ))}
          </div>

          {/* Social media */}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Social Media</p>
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

        {/* Video card — 1920×1080 */}
        <div className="group relative mx-auto w-full max-w-xl rotate-[-1deg] transition-transform duration-300 hover:rotate-0">
          <span className="absolute -top-3 left-1/2 z-20 h-7 w-28 -translate-x-1/2 -rotate-3 rounded-[4px] bg-white/40 shadow-sm ring-1 ring-white/50 backdrop-blur-sm" />
          <HeroVideo
            src={hero.footerVideo}
            poster={hero.footerPoster}
            fit="cover"
            ratio="16/9"
            className="border-[5px] border-white/85 shadow-card"
            fallback={
              <div
                className="grid h-full w-full place-items-center text-center text-white"
                style={{ background: "linear-gradient(135deg,#8E1EA2,#ED96D7)" }}
              >
                <div className="px-6">
                  <p className="text-sm font-semibold">Video footer (1920×1080)</p>
                  <p className="text-xs text-white/80">/assets/video/footer.mp4</p>
                </div>
              </div>
            }
          />
          <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#8E1EA2] shadow-pill">
            <Icon name="play" size={13} /> Sekilas Portofolio
          </span>
        </div>
      </div>

      <div className="relative border-t border-white/20">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/80 sm:flex-row">
          <p>
            © {year} {meta.nama}, {meta.gelar} · PPL 2 SMPN 18 Surabaya
          </p>
          <p>Dibuat dengan 💜 untuk PPL 2</p>
        </div>
      </div>
    </footer>
  );
}
