import path from 'path'
import { fileURLToPath } from 'url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { id } from '@payloadcms/translations/languages/id'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { FotoKegiatan } from './collections/FotoKegiatan'
import { Lokasi } from './collections/Lokasi'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { AnalisisArtefak } from './globals/AnalisisArtefak'
import { AnalisisMendalam } from './globals/AnalisisMendalam'
import { ArtefakLampiran } from './globals/ArtefakLampiran'
import { Dokumentasi } from './globals/Dokumentasi'
import { Filosofi } from './globals/Filosofi'
import { ModelGuru } from './globals/ModelGuru'
import { LampiranPenilaian } from './globals/LampiranPenilaian'
import { PetaPenilaian } from './globals/PetaPenilaian'
import { Portal } from './globals/Portal'
import { Profil } from './globals/Profil'
import { Refleksi } from './globals/Refleksi'
import { Settings } from './globals/Settings'
import { TemaWarna } from './globals/TemaWarna'
import { Video } from './globals/Video'
import { VideoPage } from './globals/VideoPage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — Admin Portofolio',
    },
  },
  collections: [Users, Media, FotoKegiatan, Lokasi],
  globals: [
    Settings, Portal, PetaPenilaian, Video, TemaWarna,
    Profil, Filosofi, Refleksi, VideoPage, LampiranPenilaian,
    Dokumentasi, ArtefakLampiran, AnalisisArtefak, AnalisisMendalam, ModelGuru,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  // Panel admin Bahasa Indonesia saja
  i18n: {
    fallbackLanguage: 'id',
    supportedLanguages: { id },
  },
  sharp,
})
