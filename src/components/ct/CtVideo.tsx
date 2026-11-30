"use client";

import HeroVideo from "@/components/sections/HeroVideo";
import Icon from "@/components/ui/Icon";
import { ctVideo } from "@/data/ct";

/** Card video sampul CT (16:9 / 1920×1080). Fallback ungu bila video belum ada. */
export default function CtVideo() {
  return (
    <section className="flex flex-col items-center gap-4">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#550080]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#550080]">
        <Icon name="video" size={14} /> Video Sampul
      </span>
      <div className="w-full max-w-6xl">
        <HeroVideo
          src={ctVideo}
          fit="cover"
          ratio="16/9"
          className="rounded-[1.8rem] border-[5px] border-white shadow-[0_24px_60px_-22px_rgba(85,0,128,0.65)]"
          fallback={
            <div
              className="grid h-full w-full place-items-center text-center text-white"
              style={{ background: "linear-gradient(135deg,#550080 0%,#d580ff 100%)" }}
            >
              <div className="flex flex-col items-center gap-2 px-6">
                <Icon name="video" size={38} />
                <p className="text-sm font-semibold">Video sampul (1920×1080)</p>
                <p className="text-xs text-white/80">Taruh di /assets/video/ct.mp4</p>
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}
