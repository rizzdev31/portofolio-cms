import PageTransition from "@/components/motion/PageTransition";

/**
 * `template.tsx` di-render ulang di setiap navigasi route, sehingga animasi
 * page transition berjalan tiap pindah halaman (PRD §9 alur render).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
