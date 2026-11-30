import type { Metadata } from "next";
import PpgNavbar from "@/components/ppg/PpgNavbar";
import PpgFooter from "@/components/ppg/PpgFooter";

export const metadata: Metadata = {
  title: "Seminar PPG — Ayu Wulansari, S.Pd",
  description: "Seminar Pendidikan Profesi Guru (PPG) Tahun 2026 — Ayu Wulansari, S.Pd.",
};

export default function PpgLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="ppg-top"
      className="-mb-20 -mt-28 flex min-h-screen flex-col bg-white text-[#0B2A6B] sm:-mt-32"
    >
      <PpgNavbar />
      <main className="flex-1">{children}</main>
      <PpgFooter />
    </div>
  );
}
