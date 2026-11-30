# PRD — Halaman Tambahan E‑Portofolio PPG (Ayu Wulansari, S.Pd)

> Dokumen ini memandu penambahan **4 halaman baru**, **kartu pemetaan penilaian di Dashboard**, dan **sidebar akses cepat**. Semua **konten materi diambil verbatim** dari `Tambahan.docx` (tidak diubah/diringkas). Dikerjakan **bertahap**: selesaikan 1 halaman → berhenti → lanjut berikutnya.

---

## 0. Prinsip & Sinkronisasi Desain

- **Frontend‑only**, konten statis terpusat di `src/data/content.ts` (+ tipe di `src/types/index.ts`).
- **Pakai ulang token & komponen yang sudah ada** agar konsisten:
  - Warna: blossom pink `#FD83B9`, navy `ink #021A54`, `creamy #FFFBDE`; gradient `bg-blossom-gradient`.
  - Font: Poppins (display/sans) + Pacifico (script/wordmark).
  - Komponen: `SectionTitle`, `ScrollReveal`, `StaggerGrid`, `AliveImage`, `HeroVideo`, `Blossom`, `Icon`, `Badge`, `YouTubeEmbed`, `ImagePlaceholder`, `LampiranCover`, `ArtefakSlideshow`.
  - Pola animasi: entrance (`fadeIn/popIn/scaleIn/slideIn`), float (`animate-float-slow`), hover lift + zoom, polaroid (border putih, tilt, selotip washi, bunga).
- **PDF Google Drive**: tempel **ID file** ke `driveFileId`; URL preview/view dibangun helper `drivePreviewUrl()` / `driveViewUrl()` (sudah ada). File Drive harus **"Anyone with link → Viewer"**.
- **Gambar berisi spasi/karakter** → selalu salin ke nama kebab‑case bersih sebelum dipakai. Setelah ganti gambar: `rm -rf .next/cache/images` + `Ctrl+F5`.

---

## 1. Navigasi & Routing

### Route baru
| Halaman | Route | Posisi navbar |
|---|---|---|
| Lampiran Penilaian | `/lampiran-penilaian` | setelah **Artefak** (`/lampiran`) |
| Analisis Mendalam Artefak | `/analisis-mendalam` | setelah **Analisis Artefak** (`/artefak`) |
| Refleksi Akhir PPLT | `/refleksi` | setelah **Analisis Mendalam Artefak** |
| Filosofi Mengajar | `/filosofi` | sebelum **Model Guru** |

### Urutan navbar final (di `content.nav`)
1. Dashboard `/`
2. Profil `/profil`
3. Analisis Artefak `/artefak`
4. **Analisis Mendalam** `/analisis-mendalam` ⟵ baru
5. **Refleksi PPLT** `/refleksi` ⟵ baru
6. Artefak `/lampiran`
7. **Lampiran Penilaian** `/lampiran-penilaian` ⟵ baru
8. Video `/video`
9. Dokumentasi `/dokumentasi`
10. **Filosofi Mengajar** `/filosofi` ⟵ baru
11. Model Guru `/model-guru`

> Catatan: 11 item terlalu padat untuk pill di `lg`. **Penyesuaian navbar**: kecilkan padding pill + perpendek label ("Analisis Mendalam", "Refleksi PPLT", "Lampiran Nilai"), dan untuk layar `<xl` tetap pakai hamburger (MobileNav). Navigasi cepat penilaian dialihkan ke **sidebar** (bagian 7) + **kartu Dashboard** (bagian 6).

---

## 2. Halaman 1 — Lampiran Penilaian (`/lampiran-penilaian`)

**Tujuan:** menampilkan Penilaian Guru Pamong tiap siklus sebagai PDF.

**Layout (atas → bawah):**
1. **Sampul** di awal halaman (banner gradient blossom + judul "Lampiran **Penilaian**" + sub "Penilaian Guru Pamong" + dekor bunga/animasi).
2. **3 kartu** (Siklus 1, 2, 3) — **1 kartu per siklus**. Fungsi kartu: **membuka file PDF** (modal preview iframe Drive + tombol "Buka di tab baru").
   - Kartu menarik: ikon dokumen, label siklus, badge "Penilaian Guru Pamong", animasi entrance `popIn` + hover lift + kilau.
   - PDF diambil dari `driveBySiklus[n].penilaian` (sudah terisi: S1 `14EGws3fWQ--HX4eHXXx_Np76SLG8YQDq`, S2 `1SjaINTH_rjl_LVpW_07BBhvVTizyaZMP`, S3 `1IrX7tnM1M4qOWWH2ckaoT8dDiXBID2Vy`).
   - Jika `driveFileId` kosong → kartu placeholder (nonaktif).

**Konten (judul):** "PENILAIAN GURU PAMONG" → Siklus 1, Siklus 2, Siklus 3 (dari docx).

---

## 3. Halaman 2 — Analisis Mendalam Artefak (`/analisis-mendalam`)

**Tujuan:** uraian "HASIL ANALISIS MENDALAM" untuk 3 siklus.

**Layout per siklus (3×):**
1. **Judul Siklus** (mis. "Siklus 1") sebagai pembuka.
2. **Card sampul materi** berupa **gambar** (cover siklus).
3. **Layout penjelasan** — 4 sub‑analisis per siklus, masing‑masing kartu dengan **ikon sesuai**:
   - *Analisis Modul Ajar* → ikon `book`
   - *Analisis Media Pembelajaran* → ikon `slides`
   - *Analisis Hasil Kerja Murid (LKPD)* → ikon `pencil`/`document`
   - *Analisis Penilaian Guru Pamong (GP)* → ikon `star`
4. Animasi smooth & lucu (entrance stagger, float dekor, hover).

### KONTEN VERBATIM

**Siklus 1**

**Analisis Modul Ajar**
Pembelajaran siklus 1 mengarahkan murid mengidentifikasi, menganalisis, dan menyusun struktur teks pidato (pembuka, isi, penutup) serta mengenali fakta, data, opini, dan kata ilmiah. Pertemuan pertama menggunakan Problem-Based Learning melalui tantangan menyusun pidato dari potongan teks acak, dan pertemuan kedua memakai Project-Based Learning untuk menganalisis isi serta membuat poster lewat Gallery Walk. Tujuan untuk membangun pemahaman dasar struktur pidato sebagai bekal menulis pidato utuh di siklus berikutnya. Kelebihannya terletak pada game ular tangga edukatif (Genially) dan pembagian kelompok dengan spinner yang meningkatkan motivasi siswa. Kekurangannya adalah alokasi waktu yang tidak realistis, terutama tahap "Melihat Ulang dan Mengevaluasi" yang hanya satu menit. Secara teoretis, modul siklus 1 menerapkan PBL untuk memicu penalaran kritis, Game-Based Learning sebagai penguat motivasi, serta pendekatan saintifik dengan teknik scaffolding melalui pertanyaan guru.

**Analisis Media Pembelajaran**
Media dirancang untuk tahap memahami dan mengaplikasi, menampilkan materi struktur pidato melalui PPT dan permainan ular tangga edukatif berbasis Genially sebagai stimulus. Tujuannya agar siswa menemukan bagian pembuka, isi, dan penutup secara mandiri, lalu menyusunnya kembali setelah menjawab soal dalam game. Kelebihannya adalah visualisasi struktur pidato yang jelas sehingga pembelajaran konseptual menjadi menyenangkan, sekaligus mengintegrasikan lintas disiplin TIK dan PJOK. Kekurangannya adalah keaktifan siswa yang belum optimal pada praktik pertama serta kondisi guru yang masih sedikit bingung—hal lazim pada praktik perdana. Secara teoretis, media ini mencerminkan Konstruktivisme melalui penemuan terbimbing, Game-Based Learning untuk motivasi intrinsik, serta pemanfaatan teknologi spesifik-konten (TPACK).

**Analisis Hasil Kerja Murid (LKPD)**
Hasil kerja berupa LKPD kelompok: murid mengidentifikasi topik dan tujuan pidato, lalu mengisi tabel struktur beserta bukti dan tabel identifikasi fakta, data, opini, serta kata ilmiah pada teks "Masalah Sampah". Tujuan untuk menguji kemampuan siswa membedah anatomi teks pidato dan mengklasifikasikan unsur kebahasaan. Kelebihannya adalah struktur tabel yang memandu siswa secara bertahap dan keterkaitan langsung dengan teks konkret. Kekurangannya adalah belum adanya diferensiasi tingkat kesulitan teks, sehingga semua kelompok memikul beban kognitif yang sama tanpa mempertimbangkan asesmen diagnostik awal. Secara teoretis, hasil kerja ini menerapkan Prinsip Scaffolding melalui kerangka tabel dan taksonomi Bloom pada level menganalisis (C4).

**Analisis Penilaian Guru Pamong (GP)**
Penilaian siklus 1 dilakukan pada praktik perdana untuk mengukur kesiapan perangkat dan pelaksanaan pembelajaran. Kelebihan yang dicatat adalah kelengkapan identitas, kesesuaian materi dengan kajian teori dan teknik scaffolding, serta media yang sesuai lingkungan belajar. Kekurangannya adalah perumusan tujuan yang belum terpisah, capaian pembelajaran yang belum utuh, dan pemilihan asesmen yang perlu lebih cermat. Secara teoretis, mencerminkan tahap survival/self-concerns dalam Teori Keprihatinan Guru (Fuller & Bown) serta keselarasan konstruktif (constructive alignment) yang masih perlu diperkuat pada perumusan tujuan dan asesmen.

**Siklus 2**

**Analisis Modul Ajar**
Pembelajaran siklus 2 merupakan pengembangan dari siklus sebelumnya. Murid mengidentifikasi kalimat persuasif dan ungkapan simpati melalui mind map, lalu membandingkan dua teks pidato (benar dan salah) untuk menganalisis struktur, isi, dan kebahasaan. Kedua pertemuan menggunakan Discovery Learning dengan strategi Game-Based Learning dan Cooperative Learning. Tujuan untuk mengasah berpikir kritis murid dari memahami menuju mengevaluasi teks. Kelebihannya adalah peningkatan diferensiasi dibanding siklus sebelumnya. Pertemuan kedua menyediakan teks dengan tingkat kesulitan berbeda, serta teknik Gallery Walk dan Peer Assessment yang memperkuat keterlibatan. Kekurangannya adalah padatnya alokasi waktu kegiatan inti untuk menghasilkan dua produk sekaligus. Secara teoretis, modul ini menerapkan Discovery Learning untuk penemuan konsep mandiri serta Konstruktivisme Sosial Vygotsky melalui peer assessment dan kerja kelompok yang memanfaatkan zona perkembangan proksimal.

**Analisis Media Pembelajaran**
Media siklus 2 menyajikan dua gambar teks pidato (benar dan salah) serta memanfaatkan Canva untuk poster dan Zep Quiz/Wayground untuk kuis interaktif. Tujuan agar siswa membedakan teks pidato yang baik dari yang kurang tepat, lalu menyajikan analisis secara visual dan menarik. Kelebihannya adalah pendekatan komparatif "pidato benar vs salah" yang efektif membangun keterampilan berpikir tingkat tinggi (HOTS) serta variasi platform digital. Kekurangannya adalah penentuan jenis game yang perlu pertimbangan lebih matang agar selaras dengan tujuan. Secara teoretis, media siklus 2 mencerminkan pembelajaran berbasis perbandingan (compare-and-contrast), Konstruktivisme melalui penemuan konsep secara induktif, serta TPACK yang berkembang lebih variatif dibanding siklus pertama.

**Analisis Hasil Kerja Murid (LKPD)**
Hasil kerja berupa mind map individu memuat pengertian, ciri, contoh, dan perbedaan kalimat persuasif serta ungkapan simpati, dilengkapi LKPD kelompok berupa tabel analisis dua teks pidato beserta bukti kutipan. Tujuan untuk menguji kemampuan siswa menyajikan konsep secara kreatif dan menganalisis teks secara kritis berbasis bukti. Kelebihannya adalah peer assessment yang melatih objektivitas serta tuntutan bukti kutipan yang mendorong analisis berbasis data. Kekurangannya adalah hasil asesmen diagnostik belum dimanfaatkan untuk mengelompokkan siswa, sehingga pengelompokan masih seragam. Secara teoretis, hasil kerja ini mencerminkan Discovery Learning, Asesmen Autentik melalui produk mind map, serta peer assessment sebagai bentuk assessment as learning.

**Analisis Penilaian Guru Pamong (GP)**
Penilaian siklus 2 dilakukan untuk mengukur perbaikan setelah refleksi siklus pertama. Kelebihan yang dicatat adalah materi yang sesuai CP, media bervariasi mengikuti alur pembelajaran, serta penguasaan kelas yang lebih baik dibanding siklus pertama. Kekurangannya adalah diferensiasi sumber belajar yang belum mendalam, penentuan game yang perlu pertimbangan, serta sebagian siswa yang belum berkesempatan presentasi. Secara teoretis, hal ini menunjukkan pergeseran mahasiswa dari tahap survival menuju task concerns dalam Teori Keprihatinan Guru (Fuller & Bown), sekaligus membuktikan efektivitas siklus refleksi Kemmis & McTaggart.

**Siklus 3**

**Analisis Modul Ajar**
Pembelajaran siklus 3 mengarahkan murid menulis teks pidato secara mandiri berdasarkan topik dan metode pilihan sendiri, lalu membacakannya di depan kelas dengan memperhatikan lafal, intonasi, dan sikap. Tujuannya agar murid mampu mencipta produk tulisan utuh sekaligus mendemonstrasikannya sebagai keterampilan hidup nyata. Kelebihannya mencakup keterpaduan ranah kognitif, afektif, dan psikomotor serta scaffolding intensif berupa bimbingan kerangka, bertukar tulisan antarteman, dan ice breaking afirmatif sebelum tampil. Kekurangannya adalah kebutuhan waktu besar untuk umpan balik individu pada setiap siswa, serta kesalahan administratif berupa rubrik metode pidato yang keliru menempatkan metode sebagai tingkatan skor padahal metode adalah pilihan strategi. Secara teoretis, modul ini menerapkan Project-Based Learning untuk menghasilkan produk nyata serta Konstruktivisme Vygotsky melalui scaffolding yang mengantar siswa ke kemampuan potensialnya.

**Analisis Media**
Media siklus 3 dirancang untuk dua tahap: menstimulus penulisan pidato melalui pertanyaan pemantik tentang topik, serta menayangkan rubrik penilaian dan cuplikan video pembicara publik sebagai model unjuk kerja. Tujuannya agar murid memahami struktur dan teknik penulisan pidato, lalu mengetahui standar penampilan yang baik sebelum tampil. Kelebihannya adalah pemodelan (modeling) melalui video pembicara nyata, transparansi rubrik yang membantu siswa memahami kriteria sejak awal, serta pemanfaatan video rekaman sebagai media refleksi diri. Kekurangannya adalah keterbatasan waktu guru untuk menyunting dan memberikan umpan balik mendalam. Secara teoretis, media ini mencerminkan pemodelan dalam Teori Belajar Sosial, Asesmen Autentik melalui rubrik performa, serta Konstruktivisme melalui penyusunan gagasan secara mandiri.

**Analisis Hasil Kerja Murid (LKPD)**
Hasil kerja berupa LKPD individu memuat rencana pidato (judul, topik, tujuan, metode, alasan), kerangka pidato terstruktur, serta lembar peer assessment dan catatan persiapan tampil. Tujuannya menguji kemampuan murid menerapkan teori struktur dan kebahasaan pidato ke dalam produk tulisan utuh yang dibacakan. Kelebihannya adalah asesmen autentik berbasis produk dan performa, kebebasan memilih topik dan metode sebagai bentuk diferensiasi produk, serta peer assessment yang melatih apresiasi santun antarteman. Kekurangannya adalah tuntutan ketelitian tinggi bagi guru dalam mengoreksi aspek mikro kebahasaan (ejaan, tanda baca, keefektifan kalimat). Secara teoretis, hasil kerja ini mencerminkan Project-Based Learning sebagai puncak proyek, Prinsip Scaffolding melalui kerangka pidato, serta Diferensiasi Produk melalui kebebasan memilih topik dan metode.

**Analisis Penilaian Guru Pamong (GP)**
Penilaian siklus 3 dilakukan saat murid memproduksi dan membacakan pidato, untuk mengevaluasi keterhubungan teori dengan produk akhir. Kelebihan yang dicatat adalah tercapainya partisipasi total siswa, materi yang sangat sinkron dengan tujuan, serta umpan balik dan refleksi akhir yang optimal. Kekurangannya adalah perlunya kedisiplinan manajemen waktu yang lebih ketat (terutama durasi aktivitas dan pengumpulan tugas) serta peningkatan variasi game. Secara teoretis, kemampuan guru memandu siswa merumuskan kesimpulan mandiri menunjukkan keberhasilan Konstruktivisme, sedangkan keaktifan kolektif siswa merupakan dampak positif Project-Based Learning.

---

## 4. Halaman 3 — Refleksi Akhir PPLT (`/refleksi`)

**Layout:**
1. **Sampul berupa foto** di awal halaman.
2. **Layout teks** sesuai urutan, rapi & menarik, animasi sesuai (entrance + reveal bertahap).
3. **1 foto di tengah layout** sebagai gambaran materi.

### KONTEN VERBATIM

**REFLEKSI AKHIR PPLT**

Setiap tahapan PPL Terbimbing meninggalkan jejak pembelajaran yang berbeda dan saling melengkapi.

**Hal yang telah dipelajari**
Pada tahap orientasi dan observasi, saya belajar bahwa seorang guru tidak pernah memasuki kelas dengan tangan kosong. Saya belajar mengelola kelas, membangun kedekatan dengan murid, dan membaca dinamika ruang belajar dari guru pamong, sekaligus mengenali keberagaman karakter murid kelas VIII.
Pada tahap asistensi, saya berlatih menerjemahkan teori yang diperoleh di bangku perkuliahan ke dalam perangkat pembelajaran yang nyata. Saya berlatih menyusun modul, merumuskan tujuan berbasis taksonomi Bloom, serta menyiapkan media dan asesmen. Tahap ini mengajarkan saya bahwa perencanaan yang matang adalah separuh dari keberhasilan pembelajaran.
Pada tahap praktik, seluruh persiapan diuji dalam situasi nyata. Melalui tiga siklus, saya menerapkan Problem-Based Learning, Project-Based Learning, dan Discovery Learning yang dipadu Game-Based Learning. Selain itu, saya belajar bahwa keterampilan berbahasa dapat dibangun secara utuh dan bertahap mulai dari memahami struktur teks pidato, menganalisis isinya, hingga akhirnya murid mampu menulis dan membacakan pidato karya mereka sendiri dengan penuh percaya diri.
Pelajaran paling membekas yaitu saya belajar bahwa refleksi adalah jantung dari pertumbuhan seorang guru. Setiap selesai mengajar, saya menimbang kembali apa yang berhasil dan apa yang belum, lalu memperbaikinya pada siklus berikutnya. Perjalanan inilah yang membuat saya tumbuh.

**Pengalaman menantang dan solusi**
Setiap siklus menghadirkan tantangannya sendiri, dan setiap tantangan saya menemukan pelajaran untuk memperbaiki diri.
Pada Siklus 1, manajemen waktu yang meleset dan koneksi internet tidak stabil membuat refleksi serta post-test terpotong. Solusinya, saya menetapkan batas waktu lebih tegas dan menyiapkan media non-digital sebagai cadangan.
Pada Siklus 2, sebagian murid sulit membedakan ungkapan simpati dan kalimat persuasif, dan sebagian murid belum menuntaskan produk mind map mereka, serta peer assessment belum berstandar jelas. Solusinya, saya menyusun petunjuk permainan tertulis, melengkapi peer assessment dengan rubrik objektif, dan menyeimbangkan media digital dengan non-digital.
Pada Siklus 3, sebagian murid kesulitan memilih metode pidato dan belum semua berkesempatan tampil. Solusinya, saya memberi scaffolding bertahap, menyusun jadwal tampil yang merata, serta menyiapkan rubrik penilaian diri dan teman. Hasilnya membanggakan yaitu murid yang semula malu kini berani tampil dengan percaya diri.

**Umpan balik atau saran konstruktif**
Diskusi refleksi akhir bersama guru pamong dan dosen pembimbing menghasilkan empat masukan. Pertama, terus mematangkan manajemen waktu, khususnya pada fase pembuatan dan pengumpulan tugas. Kedua, memperkuat diferensiasi pembelajaran dengan menjadikan hasil asesmen diagnostik sebagai dasar nyata merancang pembelajaran aspek yang belum sepenuhnya terlihat sepanjang tiga siklus. Ketiga, menggunakan media yang bervariasi agar selalu selaras dengan tujuan, bukan sekadar menarik. Keempat, menjaga kejelasan rubrik asesmen dan pemerataan kesempatan bagi seluruh murid.

**Penutup**
Tiga siklus PPL Terbimbing mengajarkan saya bahwa menjadi guru adalah proses belajar yang tak pernah usai. Saya menyaksikan murid-murid bertumbuh, dan saya pun tumbuh bersama mereka. Setiap kekurangan bukanlah kegagalan, melainkan kesempatan untuk menjadi lebih baik. Dengan bekal ini, saya melangkah menuju PPL Mandiri dengan keyakinan yang lebih besar dan tekad menjadi guru yang mengajar sekaligus menginspirasi.
"Berani berbicara adalah langkah pertama untuk mengubah dunia. Teruslah berlatih dan percaya diri, karena suara kalian berharga." — pesan yang saya sampaikan kepada murid, dan kini menjadi pengingat bagi diri saya sendiri.

---

## 5. Halaman 4 — Filosofi Mengajar (`/filosofi`)

**Layout:**
1. **Sampul + judul halaman** di awal.
2. **3 card gambar** pada tiap layout teks (1 card gambar mendampingi tiap paragraf/blok materi) agar menarik.
3. Teks materi di‑layout rapi dan sesuai.

### KONTEN VERBATIM

**FILOSOFI MENGAJAR**

Bagi saya mengajar bukan hanya menyampaikan materi saja, tetapi proses membimbing, memahami dan memanusiakan murid. Saya percaya bahwa setiap proses memiliki waktunya sendiri untuk bertumbuh. Keyakinan inilah yang menjadi dasar cara saya mengajar bahwa setiap murid punya musim mekarnya masing-masing, dan tugas saya sebagai guru bukan memaksa mereka tumbuh seragam, melainkan menyediakan ruang yang aman dan bermakna agar mereka berkembang sesuai potensinya. Pandangan ini sejalan dengan pemikiran Ki Hajar Dewantara bahwa pendidikan adalah menuntun, bukan menuntut. Selama proses observasi, asistensi, hingga praktik mengajar, keyakinan ini semakin kuat ketika saya menyaksikan murid yang awalnya malu dan ragu perlahan berani membacakan pidato karyanya sendiri. Dari situ saya sadar, keberanian itu bukan saya yang memberi tetapi sudah ada dalam diri mereka, dan saya hanya hadir untuk menyalakannya.

Saya juga meyakini bahwa pembelajaran yang paling membekas adalah yang dekat dengan kehidupan murid dan melibatkan mereka secara langsung. Karena itu saya berusaha merancang kegiatan yang menyenangkan dan bermakna lewat permainan, diskusi, dan karya nyata, agar murid tidak sekadar tahu materi, tetapi mampu menggunakannya untuk menyuarakan gagasan mereka. Filosofi ini berkaitan dengan teori konstruktivisme yang menyatakan bahwa pengetahuan dibangun melalui pengalaman dan interaksi belajar. Selaras dengan prinsip learning by doing dari John Dewey dan konsep scaffolding Vygotsky, di mana guru menemani murid mencapai kemampuan yang sebelumnya tak mereka kira sanggup mereka raih.

Bagi saya, menjadi guru juga berarti tidak pernah berhenti belajar. Setiap kekurangan dalam pembelajaran bukan kegagalan, melainkan refleksi untuk memperbaiki diri. Dengan pribadi yang ceria, disiplin, bertanggung jawab, dan senang belajar hal baru, saya bercita-cita menjadi guru yang kehadirannya dirindukan murid. Guru yang mengajar dengan hati, menuntun dengan ilmu, dan terus bertumbuh bersama murid-muridnya.

---

## 6. Dashboard — Kartu Pemetaan Penilaian (untuk Dosen)

**Lokasi:** di Dashboard, **sebelum** section "LPTK Universitas Katolik Widya Mandala Surabaya".

**Tujuan:** memudahkan dosen menilai — 3 kartu pemetaan yang mengelompokkan halaman per tugas. Klik kartu → tampil daftar halaman terkait (link cepat). Beri **judul section yang sesuai tujuan**, mis. "Peta Penilaian — Panduan Dosen".

**3 kartu:**
1. **LK.4 PPLT** → Profil Mahasiswa, Artefak, **Analisis Mendalam Artefak**, Lampiran Penilaian, Model Guru
2. **UTS** → Profil Mahasiswa, Artefak, **Analisis Artefak**, Lampiran Penilaian, Model Guru
3. **UAS** → Profil Mahasiswa, Refleksi Akhir PPLT, Filosofi Mengajar

> Tiap item di kartu adalah link langsung ke route halaman terkait. Desain kartu: gradient/blossom, ikon, hover lift, entrance stagger — konsisten dengan kartu lain.

**Pemetaan label → route:**
- Profil Mahasiswa → `/profil`
- Artefak → `/lampiran`
- Analisis Artefak → `/artefak`
- Analisis Mendalam Artefak → `/analisis-mendalam`
- Lampiran Penilaian → `/lampiran-penilaian`
- Model Guru → `/model-guru`
- Refleksi Akhir PPLT → `/refleksi`
- Filosofi Mengajar → `/filosofi`

---

## 7. Sidebar — Akses Cepat (LK.4 PPLT / UTS / UAS)

- **Floating quick‑access** (mis. tombol/rail di tepi kiri) berisi 3 pintasan: **LK.4 PPLT**, **UTS**, **UAS**.
- Klik → scroll mulus ke kartu pemetaan di Dashboard (anchor) **atau** buka panel daftar halaman grup tsb.
- Muncul di semua halaman; ringkas & tidak mengganggu konten; bisa disembunyikan di mobile.
- Navbar disesuaikan agar tidak bentrok (lihat bagian 1).

---

## 8. Aset yang Perlu Disediakan User

| Halaman | Aset | Status |
|---|---|---|
| Lampiran Penilaian | PDF Penilaian Guru Pamong S1–S3 | ✅ sudah (Drive ID di `driveBySiklus`) |
| Lampiran Penilaian | (opsional) foto sampul | ⏳ bila ingin foto, jika tidak → sampul gradient |
| Analisis Mendalam | 3 gambar **card sampul materi** per siklus | ⏳ taruh di `public/assets/analisis-mendalam/` |
| Refleksi PPLT | foto **sampul** + 1 foto **tengah** | ⏳ taruh di `public/assets/refleksi/` |
| Filosofi Mengajar | foto sampul + **3 gambar** card | ⏳ taruh di `public/assets/filosofi/` |

> Sebelum aset tersedia, halaman tampil dengan **placeholder** (tidak rusak).

---

## 9. Urutan Pengerjaan (bertahap)
1. **Halaman 1 — Lampiran Penilaian** → selesai → berhenti, review.
2. Halaman 2 — Analisis Mendalam Artefak.
3. Halaman 3 — Refleksi Akhir PPLT.
4. Halaman 4 — Filosofi Mengajar.
5. Dashboard — Kartu Pemetaan (LK.4/UTS/UAS) + section title.
6. Sidebar akses cepat + penyesuaian navbar.

> Setiap langkah: update `content.ts` + `types`, buat route/komponen, `npm run build` bersih, lalu lapor.
