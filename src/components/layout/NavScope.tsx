"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

type Scope = string | null;

const NavScopeContext = createContext<{
  scope: Scope;
  setScope: (s: Scope) => void;
}>({ scope: null, setScope: () => {} });

export const useNavScope = () => useContext(NavScopeContext);

/**
 * Konteks navigasi "scope" untuk 3 tombol utama (LK.4 PPLT / UTS / UAS).
 * Saat scope aktif → navbar & sidebar hanya menampilkan halaman grup itu.
 * Saat di Dashboard ("/") → scope direset (tampil semua).
 * State bertahan antar-navigasi (provider di layout) + localStorage.
 */
export default function NavScopeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [scope, setScope] = useState<Scope>(null);

  // Pulihkan scope dari localStorage (kecuali sedang di Dashboard)
  useEffect(() => {
    const saved = localStorage.getItem("navScope");
    if (saved && pathname !== "/") setScope(saved);
    // hanya saat mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Simpan scope
  useEffect(() => {
    if (scope) localStorage.setItem("navScope", scope);
    else localStorage.removeItem("navScope");
  }, [scope]);

  // Dashboard selalu reset ke "semua"
  useEffect(() => {
    if (pathname === "/") setScope(null);
  }, [pathname]);

  return (
    <NavScopeContext.Provider value={{ scope, setScope }}>
      {children}
    </NavScopeContext.Provider>
  );
}
