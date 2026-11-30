import type { ReactNode } from "react";
import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";

const BLUE_GRAD = "linear-gradient(135deg,#2563EB 0%,#1D4ED8 55%,#0B2A6B 100%)";

const INFOGRAFIK_ID = "12OExWNQzqjOn6Xdprk1K-Yml_onemnV8";

function Card({
  n,
  judul,
  icon,
  children,
}: {
  n: number;
  judul: string;
  icon: IconName;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[1.8rem] bg-white/95 p-6 shadow-[0_22px_50px_-26px_rgba(11,42,107,0.5)] sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-base font-black text-white shadow-pill"
          style={{ background: BLUE_GRAD }}
        >
          {n}
        </span>
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold leading-tight text-[#0B257A] sm:text-xl">
          <Icon name={icon} size={18} className="text-[#2563EB]" />
          {judul}
        </h2>
      </div>
      {children}
    </div>
  );
}

const NumList = ({ items }: { items: { t: string; d: string }[] }) => (
  <ol className="flex flex-col gap-3">
    {items.map((it, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2563EB]/12 text-xs font-bold text-[#2563EB]">
          {i + 1}
        </span>
        <p className="text-sm leading-relaxed text-slate-600">
          <span className="font-bold text-[#0B257A]">{it.t}</span>
          {it.d && <> — {it.d}</>}
        </p>
      </li>
    ))}
  </ol>
);

export default function PpgInovasi() {
  return (
    <div className="flex flex-col gap-6">
      {/* 1. Latar Belakang */}
      <Card n={1} judul="Latar Belakang" icon="spark">
        <NumList
          items={[
            { t: "Kesulitan menulis pantun secara mandiri", d: "murid masih membutuhkan bimbingan untuk mengembangkan gagasan menjadi pantun utuh." },
            { t: "Pemahaman struktur dan rima", d: "murid perlu berlatih menyusun empat larik, membedakan sampiran dan isi, serta menerapkan rima a-b-a-b." },
            { t: "Hasil asesmen awal", d: "nilai rata-rata prates menulis pantun sebesar 77,9 menjadi dasar mengidentifikasi kebutuhan belajar murid." },
            { t: "Kebutuhan media inovatif", d: "Kartu Domino Pantun Berbasis Susun-Cipta membantu murid berlatih menyusun larik hingga menciptakan pantun mandiri." },
          ]}
        />
      </Card>

      {/* Infografik (besar) */}
      <figure className="overflow-hidden rounded-[1.8rem] border-4 border-white/70 bg-white shadow-[0_26px_60px_-28px_rgba(11,42,107,0.6)]">
        <figcaption
          className="flex items-center justify-between gap-3 px-5 py-3 text-white"
          style={{ background: BLUE_GRAD }}
        >
          <span className="flex items-center gap-2 font-display text-sm font-bold sm:text-base">
            <Icon name="spark" size={16} className="text-[#FFD66B]" />
            Infografik Rata-rata Nilai Pantun
          </span>
          <a
            href={`https://drive.google.com/file/d/${INFOGRAFIK_ID}/view`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold transition-colors hover:bg-white/30"
          >
            <Icon name="external" size={14} /> Buka penuh
          </a>
        </figcaption>
        <iframe
          src={`https://drive.google.com/file/d/${INFOGRAFIK_ID}/preview`}
          title="Infografik Rata-rata Nilai Pantun"
          loading="lazy"
          className="h-[70vh] w-full border-0 bg-[#eaf2ff] sm:h-[82vh]"
        />
      </figure>

      {/* Stat highlight */}
      <div
        className="grid grid-cols-1 gap-4 rounded-[1.8rem] p-6 text-white shadow-[0_22px_50px_-26px_rgba(11,42,107,0.6)] sm:grid-cols-3 sm:p-7"
        style={{ background: BLUE_GRAD }}
      >
        {[
          { v: "77,9", l: "Rata-rata prates", c: "text-white/85" },
          { v: "95,4", l: "Setelah media", c: "text-[#FFD66B]" },
          { v: "100%", l: "Murid naik nilai", c: "text-white/85" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <p className={`font-display text-4xl font-black leading-none ${s.c}`}>{s.v}</p>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-white/75">{s.l}</p>
          </div>
        ))}
      </div>

      {/* 2. Gagasan dan Tujuan */}
      <Card n={2} judul="Gagasan dan Tujuan" icon="sparkles">
        <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#2563EB]/15 bg-[#2563EB]/5 p-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#071661] text-[#FFA800]">
            <Icon name="star" size={18} />
          </span>
          <p className="text-sm font-bold text-[#0B257A]">
            Gagasan: Kartu Domino Pantun Berbasis Susun-Cipta
          </p>
        </div>
        <div className="mb-5 grid gap-3 sm:grid-cols-3">
          {[
            { t: "Tahap Susun", d: "Mencocokkan & menyusun larik berdasarkan struktur, isi, dan rima.", ic: "mirror" as IconName },
            { t: "Tahap Cipta", d: "Mengembangkan gagasan dan menulis pantun secara mandiri.", ic: "pencil" as IconName },
            { t: "Interaktif", d: "Belajar lewat praktik langsung dan kolaborasi.", ic: "hands" as IconName },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="mb-2 inline-grid h-9 w-9 place-items-center rounded-xl bg-[#2563EB]/12 text-[#2563EB]">
                <Icon name={x.ic} size={16} />
              </span>
              <p className="font-bold text-[#0B257A]">{x.t}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
          <span className="font-bold text-[#0B257A]">Tujuan: </span>
          Meningkatkan keterampilan menulis pantun agar murid mampu menghasilkan pantun yang sesuai
          struktur, memiliki rima a-b-a-b, dan mengandung pesan yang jelas serta kreatif.
        </p>
      </Card>

      {/* 3. Kebaruan dan Keunggulan */}
      <Card n={3} judul="Kebaruan dan Keunggulan Media" icon="star">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { t: "Kebaruan", d: "Menggabungkan kegiatan menyusun larik dan menciptakan pantun sendiri." },
            { t: "Kreativitas", d: "Kartu domino bergambar dengan aktivitas mencocokkan larik." },
            { t: "Relevansi", d: "Sesuai pembelajaran Bahasa Indonesia kelas IX materi menulis pantun." },
            { t: "Kebermanfaatan", d: "Membantu murid memahami struktur, rima, dan keterkaitan isi pantun." },
            { t: "Hasil penerapan", d: "Rata-rata naik dari 77,9 (prates) menjadi 95,4, seluruh murid naik nilai." },
          ].map((x) => (
            <div key={x.t} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FFA800]/15 text-[#F97316]">
                <Icon name="spark" size={14} />
              </span>
              <p className="text-sm leading-relaxed text-slate-600">
                <span className="font-bold text-[#0B257A]">{x.t}. </span>
                {x.d}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* 4. Implementasi */}
      <Card n={4} judul="Implementasi dalam Pembelajaran" icon="book">
        <p className="mb-5 text-sm leading-relaxed text-slate-600">
          Media diterapkan melalui tiga pertemuan, masing-masing <b>2 JP (80 menit)</b>.
        </p>
        <div className="flex flex-col gap-3">
          {[
            { h: "Pertemuan 1 — Pra-siklus", d: "Asesmen diagnostik dan prates untuk mengetahui kemampuan awal murid." },
            { h: "Pertemuan 2 — Susun Pantun", d: "Mencocokkan larik dengan kartu domino, mempelajari struktur dan rima." },
            { h: "Pertemuan 3 — Cipta Pantun", d: "Menulis pantun sendiri, presentasi hasil karya, dan Gallery Walk." },
            { h: "Observasi Pembelajaran", d: "Guru mengamati keaktifan, kerja sama, penggunaan media, dan perkembangan keterampilan." },
          ].map((x, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                  {i + 1}
                </span>
                {i < 3 && <span className="mt-1 w-px flex-1 bg-[#2563EB]/20" />}
              </div>
              <div className="pb-1">
                <p className="font-bold text-[#0B257A]">{x.h}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 5. Hasil dan Dampak */}
      <Card n={5} judul="Hasil dan Dampak Pembelajaran" icon="heart">
        <NumList
          items={[
            { t: "Peningkatan keterampilan menulis pantun", d: "rata-rata naik dari 77,9 (prates) menjadi 95,4 setelah penggunaan media." },
            { t: "Pemahaman struktur dan ciri pantun", d: "murid memahami pola rima a-b-a-b sekaligus keterkaitan makna sampiran dan isi." },
            { t: "Meningkatnya kemandirian berkarya", d: "murid mengembangkan gagasan dan menulis pantun dengan kalimatnya sendiri." },
            { t: "Pembelajaran lebih aktif dan menarik", d: "mencocokkan, menyusun, berdiskusi, dan menciptakan pantun membuat menulis jadi interaktif." },
            { t: "Tumbuhnya kepercayaan diri dan apresiasi", d: "melalui Gallery Walk murid mempresentasikan dan menghargai karya teman." },
          ]}
        />
      </Card>

      {/* Penegas */}
      <div
        className="relative overflow-hidden rounded-[1.8rem] p-7 text-white shadow-[0_22px_50px_-26px_rgba(11,42,107,0.6)] sm:p-8"
        style={{ background: "linear-gradient(135deg,#1CB5F5 0%,#2563EB 55%,#0B2A6B 100%)" }}
      >
        <span className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <Icon name="sparkles" size={26} className="mb-3 text-[#FFD66B]" />
        <p className="font-display text-lg font-bold leading-relaxed sm:text-xl">
          Penggunaan Kartu Domino Pantun Berbasis Susun-Cipta menunjukkan hasil positif terhadap
          keterampilan menulis pantun, sekaligus memberikan pengalaman belajar yang lebih aktif,
          kreatif, dan bermakna bagi murid.
        </p>
      </div>

      {/* Modul Analisis → PPL2 Siklus 3 */}
      <Link
        href="/ppl2/pplm-3/artefak"
        className="group flex items-center gap-4 rounded-[1.8rem] border-2 border-dashed border-white/50 bg-white/10 p-6 text-white backdrop-blur transition-colors hover:bg-white/20"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#2563EB] shadow-pill">
          <Icon name="document" size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-base font-extrabold">Modul Analisis Pembelajaran</p>
          <p className="text-sm text-white/80">Lihat modul lengkap di PPL 2 — Siklus 3 PPLM</p>
        </div>
        <Icon name="arrowRight" size={20} className="shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
