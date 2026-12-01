import type { Metadata, Viewport } from "next";
import { Poppins, Pacifico } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuickAccess from "@/components/layout/QuickAccess";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import NavScopeProvider from "@/components/layout/NavScope";
import { getSiteContent } from "@/lib/site-content";
import { SiteContentProvider } from "@/lib/site-content-context";
import { buildThemeCss } from "@/lib/theme";

const sans = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

// Poppins juga dipakai untuk heading (display) agar konsisten dengan desain
const display = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

// Script untuk wordmark "Portofolio"
const script = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getSiteContent();
  return {
    title: {
      default: `${meta.nama}, ${meta.gelar} — E-Portofolio PPG`,
      template: `%s · E-Portofolio ${meta.nama}`,
    },
    description: `E-Portofolio ${meta.nama}, ${meta.gelar} — ${meta.program} di ${meta.kampus}. Dokumentasi karya, artefak, video, dan kegiatan PPL di ${meta.sekolah}.`,
    keywords: [
      "portofolio",
      "PPG",
      "Calon Guru 2026",
      meta.nama,
      meta.kampus,
      meta.sekolah,
    ],
    authors: [{ name: `${meta.nama}, ${meta.gelar}` }],
    openGraph: {
      title: `${meta.nama}, ${meta.gelar} — E-Portofolio PPG`,
      description: `Portofolio ${meta.program} di ${meta.kampus}.`,
      type: "website",
      locale: "id_ID",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#ff5c9d",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSiteContent();
  const themeCss = buildThemeCss(site.tema);
  return (
    <html
      lang="id"
      className={`${sans.variable} ${display.variable} ${script.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        {themeCss ? (
          <style id="tema-warna" dangerouslySetInnerHTML={{ __html: themeCss }} />
        ) : null}
        <SiteContentProvider value={site}>
          <NavScopeProvider>
            <Navbar />
            <QuickAccess />
            <main id="konten" className="flex-1 pb-20 pt-28 sm:pt-32">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
          </NavScopeProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
