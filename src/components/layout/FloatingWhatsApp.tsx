"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { content } from "@/data/content";

const { kontak, footer } = content;

const waHref = kontak.whatsapp
  ? `https://wa.me/${kontak.whatsapp}?text=${encodeURIComponent(kontak.pesan)}`
  : (footer.sosial[0]?.url ?? "#");

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor" aria-hidden="true">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.02zM12.05 20.1h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

/**
 * Tombol WhatsApp mengambang (FAB) di semua halaman — pojok kanan bawah.
 * Pulse ring + label yang muncul saat hover (desktop). Responsif untuk mobile.
 */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith("/portofolio-ct") || pathname.startsWith("/ppl2") || pathname.startsWith("/ppg")) return null;

  return (
    <motion.a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi via WhatsApp"
      initial={{ opacity: 0, scale: 0, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-5 right-4 z-30 flex items-center gap-0 sm:bottom-6 sm:right-6"
    >
      {/* Label (muncul saat hover, desktop) */}
      <span className="pointer-events-none mr-0 hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full bg-white py-2.5 text-sm font-bold text-emerald-600 opacity-0 shadow-card transition-all duration-300 group-hover:mr-2 group-hover:max-w-[220px] group-hover:px-4 group-hover:opacity-100 md:block">
        Chat via WhatsApp
      </span>

      {/* Tombol bulat WhatsApp */}
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)]">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <span className="absolute inset-0 rounded-full ring-4 ring-white/40" />
        <span className="relative">
          <WhatsAppGlyph />
        </span>
      </span>
    </motion.a>
  );
}
