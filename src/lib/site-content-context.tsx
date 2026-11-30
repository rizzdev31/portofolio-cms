'use client'

import { createContext, useContext, type ReactNode } from 'react'

import { content as staticContent } from '@/data/content'
import type { SiteContent } from '@/types'

// Context agar komponen client membaca konten (dari CMS) tanpa import const statis.
// Ganti: import { content } from "@/data/content"  →  const content = useSiteContent()
const SiteContentContext = createContext<SiteContent>(staticContent)

export function SiteContentProvider({
  value,
  children,
}: {
  value: SiteContent
  children: ReactNode
}) {
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
}

export function useSiteContent(): SiteContent {
  return useContext(SiteContentContext)
}
