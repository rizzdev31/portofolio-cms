import type { Metadata } from "next";
import { ctFoto, ctTopik } from "@/data/ct";
import CtNavbar from "@/components/ct/CtNavbar";
import CtFooter from "@/components/ct/CtFooter";
import CtHero from "@/components/ct/CtHero";
import CtVideo from "@/components/ct/CtVideo";
import CtPhotoSlider from "@/components/ct/CtPhotoSlider";
import CtTugasCards from "@/components/ct/CtTugasCards";

export const metadata: Metadata = {
  title: "Portofolio Computational Thinking",
  description: "Portofolio Computational Thinking — Ayu Wulansari, S.Pd.",
  robots: { index: false, follow: false },
};

export default function PortofolioCtPage() {
  return (
    // -mt/-mb membatalkan padding <main> global agar navbar/footer CT menempel penuh
    <div
      id="ct-top"
      className="-mb-20 -mt-28 flex min-h-screen flex-col bg-white text-black sm:-mt-32"
    >
      <CtNavbar topik={ctTopik} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-14 px-4 py-10 sm:gap-16">
        <CtHero />
        <CtVideo />
        <CtTugasCards topik={ctTopik} />
        <CtPhotoSlider fotos={ctFoto} />
      </main>

      <CtFooter topik={ctTopik} />
    </div>
  );
}
