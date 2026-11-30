// Route sementara: generate importMap lewat runtime Next (hindari bug tsx CLI).
// Hapus setelah importMap terisi.
import configPromise from '@payload-config'
import { generateImportMap } from 'payload'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  // Hanya untuk development (CLI `payload generate:importmap` bentrok dgn tsx di Node 24).
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Nonaktif di produksi' }, { status: 404 })
  }
  const config = await configPromise
  await generateImportMap(config, { log: true, force: true })
  return NextResponse.json({ ok: true, message: 'importMap generated' })
}
