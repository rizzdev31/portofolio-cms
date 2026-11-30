import type { Metadata } from "next";
import PpgDokumenShell from "@/components/ppg/PpgDokumenShell";
import { getHalaman } from "@/data/ppg-dokumen";

const halaman = getHalaman("pmal")!;

export const metadata: Metadata = {
  title: `${halaman.navLabel} — Seminar PPG`,
  description: halaman.deskripsi,
};

export default function Page() {
  return <PpgDokumenShell halaman={halaman} />;
}
