// Mesin tema warna — ubah warna situs secara dinamis dari CMS tanpa rebuild.
// Token Tailwind membaca CSS variable (channel "R G B"); fungsi di sini
// menghasilkan blok :root yang menimpa default bila ada nilai dari CMS.

export type TemaWarna = {
  preset?: string
  primary?: string
  textHeading?: string
  textBody?: string
  bgPage?: string
  accent?: string
  card1?: string
  card2?: string
  card3?: string
}

type Slots = Omit<Required<TemaWarna>, 'preset'>

// Preset tema siap-pakai (klik sekali → seluruh situs berubah).
export const PRESETS: Record<string, Slots> = {
  pink: {
    primary: '#fd83b9', textHeading: '#021a54', textBody: '#454650',
    bgPage: '#fffdf8', accent: '#fffbde', card1: '#ec4899', card2: '#8e1ea2', card3: '#1864ab',
  },
  biru: {
    primary: '#3b82f6', textHeading: '#0b2a4a', textBody: '#44505c',
    bgPage: '#f6fbff', accent: '#dbeafe', card1: '#3b82f6', card2: '#6366f1', card3: '#0ea5e9',
  },
  ungu: {
    primary: '#a855f7', textHeading: '#2e1065', textBody: '#4b4560',
    bgPage: '#fcf8ff', accent: '#ede9fe', card1: '#a855f7', card2: '#d946ef', card3: '#7c3aed',
  },
  hijau: {
    primary: '#10b981', textHeading: '#052e26', textBody: '#44544c',
    bgPage: '#f5fffb', accent: '#d1fae5', card1: '#10b981', card2: '#14b8a6', card3: '#22c55e',
  },
  oranye: {
    primary: '#f97316', textHeading: '#4a1d05', textBody: '#574636',
    bgPage: '#fffaf5', accent: '#ffedd5', card1: '#f97316', card2: '#fb923c', card3: '#ef4444',
  },
}

export const PRESET_LABEL: Record<string, string> = {
  custom: 'Kustom (atur manual)',
  pink: 'Pink (bawaan)',
  biru: 'Biru',
  ungu: 'Ungu',
  hijau: 'Hijau',
  oranye: 'Oranye',
}

// --- util warna ---
function hexToRgb(hex?: string): [number, number, number] | null {
  if (!hex) return null
  let h = hex.trim().replace(/^#/, '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}
const chan = (rgb: [number, number, number]) => `${rgb[0]} ${rgb[1]} ${rgb[2]}`
function mix(rgb: [number, number, number], target: 0 | 255, amt: number): [number, number, number] {
  const f = (c: number) => Math.round(c + (target - c) * amt)
  return [f(rgb[0]), f(rgb[1]), f(rgb[2])]
}

// Rasio campur untuk membangun 1 keluarga pink (blossom 50..900) dari 1 warna primer.
const SCALE: { stop: number; to: 0 | 255; amt: number }[] = [
  { stop: 50, to: 255, amt: 0.9 }, { stop: 100, to: 255, amt: 0.8 }, { stop: 200, to: 255, amt: 0.7 },
  { stop: 300, to: 255, amt: 0.35 }, { stop: 400, to: 255, amt: 0.12 }, { stop: 500, to: 255, amt: 0 },
  { stop: 600, to: 0, amt: 0.12 }, { stop: 700, to: 0, amt: 0.38 }, { stop: 800, to: 0, amt: 0.5 },
  { stop: 900, to: 0, amt: 0.64 },
]

// Resolusi warna efektif: field manual → preset (bila dipilih) → kosong (pakai default globals.css).
// Preset 'pink' = default bawaan (globals.css, gradasi tangan) → tak dipakai sebagai sumber
// agar tampilan default tetap identik; hanya deviasi yang di-inject.
function resolve(tema: TemaWarna): Partial<Slots> {
  const usePreset = tema.preset && tema.preset !== 'custom' && tema.preset !== 'pink'
  const preset = usePreset ? PRESETS[tema.preset as string] : undefined
  const pick = (k: keyof Slots) => tema[k] || preset?.[k]
  return {
    primary: pick('primary'), textHeading: pick('textHeading'), textBody: pick('textBody'),
    bgPage: pick('bgPage'), accent: pick('accent'),
    card1: pick('card1'), card2: pick('card2'), card3: pick('card3'),
  }
}

// Bangun blok <style> :root dari tema CMS. Kosong → '' (pakai default bawaan).
export function buildThemeCss(tema?: TemaWarna | null): string {
  if (!tema) return ''
  const s = resolve(tema)
  const lines: string[] = []

  const primary = hexToRgb(s.primary)
  if (primary) {
    for (const { stop, to, amt } of SCALE) {
      lines.push(`--blossom-${stop}:${chan(amt === 0 ? primary : mix(primary, to, amt))};`)
    }
  }
  const heading = hexToRgb(s.textHeading)
  if (heading) {
    lines.push(`--ink:${chan(heading)};`, `--navy:${chan(heading)};`,
      `--navy-light:${chan(mix(heading, 255, 0.18))};`)
  }
  const body = hexToRgb(s.textBody)
  if (body) lines.push(`--ink-soft:${chan(body)};`, `--ink-muted:${chan(mix(body, 255, 0.28))};`)
  const bg = hexToRgb(s.bgPage)
  if (bg) lines.push(`--bg-page:${chan(bg)};`)
  const accent = hexToRgb(s.accent)
  if (accent) lines.push(`--accent:${chan(accent)};`)
  const c1 = hexToRgb(s.card1); if (c1) lines.push(`--card1:${chan(c1)};`)
  const c2 = hexToRgb(s.card2); if (c2) lines.push(`--card2:${chan(c2)};`)
  const c3 = hexToRgb(s.card3); if (c3) lines.push(`--card3:${chan(c3)};`)

  return lines.length ? `:root{${lines.join('')}}` : ''
}
