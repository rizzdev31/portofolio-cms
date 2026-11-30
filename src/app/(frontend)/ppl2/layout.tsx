import type { Metadata } from "next";
import Ppl2Navbar from "@/components/ppl2/Ppl2Navbar";
import Ppl2Footer from "@/components/ppl2/Ppl2Footer";

export const metadata: Metadata = {
  title: "PPL 2 — SMP Negeri 18 Surabaya",
  description: "Praktik Pengalaman Lapangan (PPL 2) — Ayu Wulansari, S.Pd.",
};

export default function Ppl2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="ppl2-top"
      className="-mb-20 -mt-28 flex min-h-screen flex-col bg-white text-black sm:-mt-32"
    >
      <Ppl2Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">{children}</main>
      <Ppl2Footer />
    </div>
  );
}
