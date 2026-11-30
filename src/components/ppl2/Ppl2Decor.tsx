import Blossom from "@/components/ui/Blossom";

export type DecorVariant =
  | "beranda"
  | "artefak"
  | "analisis"
  | "penilaian"
  | "foto"
  | "nonmengajar";

type Petal = { size: number; rotate?: number; flip?: boolean; cls: string };

/**
 * Taburan bunga hibiscus per tipe halaman — tiap layout punya ciri khas
 * penempatan sendiri. Layer meng-clip bleed di pojok agar tak ada scroll
 * horizontal; pointer-events none supaya tak mengganggu interaksi.
 */
const sets: Record<DecorVariant, Petal[]> = {
  // Beranda — paling ramah, bunga lebih banyak
  beranda: [
    { size: 150, rotate: -14, cls: "-right-8 top-24 opacity-90 sm:-right-4" },
    { size: 92, rotate: 20, flip: true, cls: "-left-8 top-[48%] opacity-70 hidden sm:block" },
    { size: 124, rotate: 8, cls: "-bottom-8 -left-5 opacity-80 sm:left-0" },
  ],
  // Artefak — rak buku, bunga mengapit pojok
  artefak: [
    { size: 120, rotate: -16, cls: "-left-7 top-10 opacity-85 sm:-left-3" },
    { size: 100, rotate: 14, flip: true, cls: "-bottom-6 -right-5 opacity-80" },
  ],
  // Analisis — materi padat, bunga tipis & di tepi saja
  analisis: [
    { size: 104, rotate: -12, cls: "-right-7 top-8 opacity-75 sm:-right-3" },
    { size: 84, rotate: 18, flip: true, cls: "bottom-24 -left-7 opacity-55 hidden lg:block" },
  ],
  // Penilaian — satu buku di tengah, bunga simetris
  penilaian: [
    { size: 122, rotate: 14, flip: true, cls: "-right-7 top-8 opacity-85 sm:-right-2" },
    { size: 98, rotate: -14, cls: "-bottom-6 -left-5 opacity-80" },
  ],
  // Foto — galeri penuh, aksen kecil
  foto: [
    { size: 100, rotate: -16, cls: "-left-6 top-6 opacity-80" },
    { size: 86, rotate: 16, flip: true, cls: "-bottom-5 -right-4 opacity-75" },
  ],
  // Non mengajar — hangat, dua bunga diagonal
  nonmengajar: [
    { size: 112, rotate: 14, flip: true, cls: "-right-6 top-6 opacity-85" },
    { size: 92, rotate: -12, cls: "-bottom-6 -left-4 opacity-75 sm:left-2" },
  ],
};

export default function Ppl2Decor({ variant }: { variant: DecorVariant }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {sets[variant].map((b, i) => (
        <Blossom
          key={i}
          size={b.size}
          rotate={b.rotate}
          flip={b.flip}
          className={`absolute drop-shadow-md ${b.cls}`}
        />
      ))}
    </div>
  );
}
