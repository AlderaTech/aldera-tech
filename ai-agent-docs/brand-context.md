# Aldera Tech: Brand Context & Identity Specification

Dokumen ini merupakan panduan tunggal kebenaran (_single source of truth_) identitas brand, filosofi bisnis, panduan komunikasi, serta pedoman visual aset **Aldera Tech** untuk agen kecerdasan buatan (AI / LLM) dan pengembang perangkat lunak.

---

## 1. Company Profile (Profil Perusahaan)

**Aldera Tech** adalah studio rekayasa perangkat lunak papan atas (_high-end software house_), agensi digital (_digital agency_), dan konsultan teknologi modern (_technology consultancy_) yang berbasis di Indonesia.

Aldera Tech berfokus pada perancangan, pengembangan, dan akselerasi platform web berkinerja tinggi, aplikasi mobile lintas platform (cross-platform), sistem enterprise kustom, serta arsitektur cloud terdistribusi. Dengan memadukan metodologi rekayasa modern, transparansi menyeluruh melalui dashboard real-time klien, dan kepedulian mendalam terhadap user experience (UX), Aldera Tech memosisikan diri sebagai mitra teknologi strategis jangka panjang bagi UMKM bertumbuh, startup ambisius, hingga korporasi besar.

### Informasi Bisnis Utama

- **Nama Resmi Brand**: Aldera Tech
- **Nama Pendek**: Aldera
- **Domain & Website**: `https://aldera.tech`
- **Email Kontak**: `hello@aldera.tech`
- **Lokasi**: Jakarta, Indonesia
- **Fokus Layanan**: Web Engineering (Next.js, React, Node.js), Mobile App Engineering (React Native), UI/UX Product Design, Cloud Architecture & DevOps, Konsultasi & Audit Teknologi.

---

## 2. Visi & Misi Perusahaan

### Visi

> **"Menjadi mitra teknologi strategis terdepan dalam merancang, membangun, dan mengakselerasi produk digital berkualitas tinggi dan berkelanjutan."**

### Misi

1. **Rekayasa Perangkat Lunak Berkualitas**: Mengedepankan arsitektur bersih (_clean architecture_), performa tinggi, dan skalabilitas jangka panjang tanpa kompromi kualitas.
2. **Transparansi Radikal**: Menyediakan pelaporan transparan, dashboard progres langsung, dan komunikasi terbuka tanpa celah bagi seluruh mitra bisnis.
3. **Solusi Berorientasi Hasil**: Menghadirkan solusi teknologi tepat guna yang memberi dampak nyata, terukur, dan berkelanjutan terhadap pertumbuhan bisnis mitra.

---

## 3. Core Values (Nilai Inti)

Empat pilar nilai inti yang melandasi seluruh keputusan teknis, etika kerja, dan komunikasi Aldera Tech:

1. **Engineering Excellence (Keunggulan Rekayasa)**:
   - Standar kode tinggi, type-safety menyeluruh, modularitas teruji, dan performa optimal (Core Web Vitals, runtime efficiency).
   - Menolak shortcut atau penumpukan hutang teknis (_technical debt_) yang merugikan klien di masa depan.

2. **Radical Transparency (Transparansi Radikal)**:
   - Tidak ada biaya tersembunyi, invoice tanpa rincian, atau progres yang dirahasiakan.
   - Klien memiliki akses real-time ke timeline milestone, commit aktivitas, log waktu, dan status tiket pekerjaan melalui dashboard terintegrasi.

3. **Agility & Speed (Kelincahan & Kecepatan Eksekusi)**:
   - Siklus rilis iteratif, time-to-market cepat, dan kemampuan beradaptasi dinamis terhadap kebutuhan pasar tanpa mengorbankan stabilitas arsitektur.

4. **Continuous Innovation (Inovasi Berkelanjutan)**:
   - Eksplorasi aktif terhadap ekosistem modern, tooling terkini (Next.js App Router, React Server Components, Turbopack, AI orchestration), serta otomatisasi alur kerja CI/CD.

---

## 4. Tone of Voice & Gaya Komunikasi

Gaya komunikasi Aldera Tech ditujukan kepada para pengambil keputusan (founder, CTO, direktur bisnis, product manager) dengan karakteristik utama:

- **Profesional & Kredibel**: Menggunakan peristilahan teknis dan bisnis yang tepat tanpa terkesan kaku atau jargon yang berlebihan. Berbicara berbasis fakta dan hasil terukur.
- **Percaya Diri & Terpercaya**: Menunjukkan keahlian mendalam dalam arsitektur digital dengan tenang, lugas, dan bertanggung jawab.
- **Modern & Visioner**: Mengadopsi sudut pandang inovatif terhadap masa depan teknologi dan transformasi digital produk.
- **Solutif & Humanis**: Menempatkan kebutuhan bisnis klien sebagai pusat prioritas; menjelaskan kompleksitas teknis dalam analogi yang mudah dipahami mitra.

### Panduan Penulisan Brand & Kata:

- Tuliskan selalu **Aldera Tech** (huruf A dan T kapital dengan spasi tunggal) atau **Aldera** dalam penyebutan kasual/pendek.
- Hindari penulisan seperti `aldera tech`, `Alderatech`, `SOLVO`, atau merujuk nama brand lama.
- Email resmi: `hello@aldera.tech`.

---

## 5. Brand Assets Directory Guide (`public/logo/`)

Direktori `public/logo/` berisi aset identitas visual resmi Aldera Tech yang telah dioptimasi untuk berbagai media dan format:

| Berkas                      | Format & Latar Belakang          | Deskripsi & Komposisi                                                                             | Rekomendasi Penggunaan Utama                                                                                                                          |
| :-------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logo-mark-blue.png`        | PNG (Latar Belakang Transparan)  | Ikon / simbol logo mandiri (_isolated logo mark_) dengan aksen biru tema.                         | • Komponen `Logo` navbar/header (`components/shared/logo.tsx`)<br>• Avatar brand & badge ringkas<br>• Pratinjau OpenGraph dan Twitter                 |
| `favicon.png`               | PNG persegi 512 × 512 transparan | Ikon Aldera untuk metadata halaman, Apple Touch Icon, dan ikon manifest.                          | • Metadata di `app/layout.tsx`<br>• Ikon manifest web browser (`app/manifest.ts`)                                                                     |
| `logo-full-transparent.png` | PNG (Latar Belakang Transparan)  | Lockup horizontal lengkap (ikon logo di sebelah kiri + tipografi "Aldera Tech" di sebelah kanan). | • Header landing page / public navigation bar<br>• Footer brand banner di atas latar kontras<br>• Presentasi & media kit dengan background transparan |
| `logo.jpg`                  | JPG (Latar Belakang Solid)       | Ikon logo bujur sangkar (_square icon_) di atas latar belakang solid.                             | • Foto profil media sosial (LinkedIn, GitHub, Instagram)<br>• Ikon katalog aplikasi/listing platform yang tidak mendukung transparansi                |
| `logo-text.jpg`             | JPG (Latar Belakang Solid)       | Tipografi brand "Aldera Tech" (_wordmark_) mandiri di atas latar solid putih/terang.              | • Header cetak dokumen resmi & proposal PDF formal<br>• Banner email marketing di atas latar belakang netral                                          |
| `logo-text-transparent.png` | PNG (Latar Belakang Transparan)  | Tipografi brand "Aldera Tech" (_wordmark_) tanpa ikon, dengan transparansi latar belakang.        | • Watermark dokumen & mockup presentasi produk<br>• Footer inline typography lockup pada background gelap maupun terang                               |
| `logo-full.jpg`             | JPG (Latar Belakang Solid)       | Lockup lengkap (ikon + nama brand) di atas latar belakang solid putih/terang.                     | • Gambar pratinjau media sosial (fallback OpenGraph / Twitter Card)<br>• Header invoice cetak & dokumen formal cetak                                  |

### Aturan Khusus Integritas Aset Visual:

Aksen biru pada seluruh varian logo yang memuat simbol mengikuti warna tema beranda `--home-blue` (`#245FE5`).

- **Dilarang menggunakan berkas logo lama di root `public/`** karena telah dihapus dan digantikan oleh keluarga varian aset di dalam folder `public/logo/`.
- Komponen web dan metadata wajib mereferensikan aset logo dengan path relatif/root: `/logo/logo-mark-blue.png` atau varian yang sesuai.

---

## 6. Sistem Desain & Token Warna (Design System & Color Tokens)

Beranda memakai komposisi terpusat dengan maskot, tipografi besar, gradasi biru muda dan putih, serta panel konsultasi dengan teks navy. Tentang memakai Hero dua kolom dengan pose maskot berbeda. Halaman publik dengan navigasi studio memakai palet bersama melalui kelas CSS Module `studioTheme` pada `public-shell.module.css`.

### Palet Bersama Beranda dan Tentang

| Token               | Nilai     | Penggunaan                                                                     |
| :------------------ | :-------- | :----------------------------------------------------------------------------- |
| `--home-ink`        | `#102651` | Headline, panel konsultasi, teks utama                                         |
| `--home-blue`       | `#245FE5` | Wordmark besar, tombol, garis dekorasi                                         |
| `--home-blue-hover` | `#174DC7` | Hover tombol biru                                                              |
| `--home-sky`        | `#E6F0FC` | Dasar navbar Beranda dan Hero                                                  |
| `--home-ice`        | `#E7ECF3` | Transisi biru muda ke abu-abu                                                  |
| `--home-slate`      | `#DCE4ED` | Akhir gradasi banner konsultasi                                                |
| `--home-slate-deep` | `#CFD9E6` | Aksen slate dan kartu rekayasa                                                 |
| `--home-paper`      | `#FFFFFF` | Kanvas, kartu, cekungan, teks footer                                           |
| `--home-soft`       | `#F5F8FD` | Latar bagian layanan dan portfolio                                             |
| `--home-muted`      | `#465872` | Deskripsi dan label sekunder dengan kontras AA pada permukaan terang dan slate |
| `--home-line`       | `#DCE5F2` | Border dan pemisah ringan                                                      |

Token brand dan primary diwariskan dari palet studio hanya di dalam wrapper Beranda dan Tentang tersebut. Tombol biru memakai teks putih; navigasi, CTA, dan tautan detail memiliki indikator fokus keyboard.

### Palet Dasar Aplikasi

| Token Desain                      | Kode Hex / Variabel              | Peran & Penggunaan Visual                                                             | Standar Kontras (WCAG 2.1)                               |
| :-------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------ | :------------------------------------------------------- |
| **Deep Navy (Brand Dark)**        | `#0F263A` / `--brand-navy`       | Warna dasar brand dark, teks judul utama, kontainer kartu dark, dan sidebar navigasi. | Kontras **11:1+** terhadap putih (`#FFFFFF`)             |
| **Deep Navy Light**               | `#1A3B54` / `--brand-navy-light` | State hover untuk elemen dark, gradien sekunder dark tech.                            | Kontras tinggi                                           |
| **Electric Cyan (Brand Primary)** | `#00B1E1` / `--primary`          | Warna aksen utama, tombol CTA primer, indikator aktif, dan aksen garis pil.           | Kontras **7.8:1** terhadap teks `#0F263A` (**WCAG AAA**) |
| **Cyan Hover / Active**           | `#0094BD` / `--primary-hover`    | State hover dan active pada tombol Electric Cyan.                                     | Kontras tinggi                                           |
| **Canvas Light**                  | `#F8FAFC` / `--background`       | Warna latar belakang kanvas halaman publik dan workspace auth.                        | Latar terang bersih                                      |
| **Surface White**                 | `#FFFFFF` / `--card`             | Latar belakang kartu, modal dialog, formulir input, dan popover.                      | Kontras maksimum                                         |
| **Divider / Border**              | `#E2E8F0` / `--border`           | Garis pemisah struktural, batas input, dan border kartu minimalis.                    | Border halus                                             |

### Aturan Kontras Tinggi (High Contrast Rule)

- **Tombol Primer Electric Cyan**: Wajib menggunakan teks tebal Deep Navy (`bg-[#00B1E1] text-[#0F263A] font-bold`) dengan rasio kontras 7.8:1 (memenuhi standar WCAG AAA). Dilarang menggunakan teks putih pada latar `#00B1E1` karena rasio kontrasnya hanya 2.4:1.
- **Tombol Dark**: Menggunakan latar Deep Navy dengan teks putih dan hover ke navy light (`bg-[#0F263A] text-white hover:bg-[#1A3B54]`).
- **Elemen Interaktif Dark**: Menggunakan aksen glow Electric Cyan (`#00B1E1`) di atas canvas Deep Navy (`#0F263A`) dengan rasio kontras tajam > 11:1.

---

## 7. Sistem Tipografi (Typography System)

Mengadopsi hierarki tipografi sans-serif modern dengan headline tegas dan keterbacaan tinggi:

1. **Beranda & Public Shell**:
   - Font: **Plus Jakarta Sans** untuk headline, body text, navigasi, dan footer.
   - Skala bersama tersedia sebagai token `--public-type-*` di `public-shell.module.css`: judul hero, judul bagian, lead, judul kartu, body 16 px, teks sekunder 14 px, navigasi 15 px, dan metadata 12 px.
   - Headline memakai bobot 700–800; subjudul 600–700; body 400–500; label dan navigasi 600–650. Bobot 800 dipakai untuk headline utama, bukan paragraf atau label.
   - Body utama berukuran minimal 16 px dengan line-height 1.65–1.8; teks sekunder 14 px; metadata yang tetap berguna minimal 12 px. Teks input dan textarea pada halaman publik minimal 16 px agar tetap nyaman dibaca saat mengetik di ponsel.
   - Headline memakai line-height 1.05–1.2 dan letter-spacing negatif secukupnya. Jangan memakai `word-spacing` positif untuk membentuk komposisi judul; atur lebar kontainer dan line wrapping.
   - Warna teks menggunakan Deep Navy pada latar terang dan putih pada panel Deep Navy.

2. **Technical Data & Telemetry**:
   - Font: **Geist Mono** (`font-mono`) untuk kode program, metrik token, ID sistem, dan log terminal.

3. **Integritas Klaim Numerik Beranda**:
   - Angka proyek, kepuasan, dan retensi tidak ditampilkan karena tidak berasal dari data bisnis terverifikasi. Klaim numerik baru harus memiliki sumber sebelum ditampilkan.

---

## 8. Bahasa visual lintas halaman

- Gunakan sudut kartu yang lapang, aksen cyan seperlunya, dan CTA yang jelas; pertahankan kontras teks dan hierarki yang konsisten.
- Ikuti token warna dan tipografi pada bagian sebelumnya. Jangan membuat token global untuk kebutuhan satu halaman.
- Area dashboard memakai tema navy/biru, kanvas kebiruan, kartu putih, dan tipografi workspace yang telah ditetapkan.
- Detail layout dan responsive behavior mengikuti implementasi halaman yang aktif; panduan brand ini menyimpan aturan visual yang berlaku lintas halaman.

## 9. Ikon dan maskot

- Gunakan ikon Lucide yang mewakili fungsi; jangan memakai emoji Unicode sebagai pengganti ikon status.
- Jangan memakai robot atau gimmick visual AI. Visual AI harus merujuk pada sistem atau layanan nyata.
- Maskot utama adalah kucing putih 3D dengan hoodie putih beraksen merah-biru, headphone gelap, kacamata hitam, dan sneakers. Gunakan hanya variasi aset yang disetujui dan cocok dengan konteks; jangan memaksakan maskot pada setiap halaman.
- Gunakan varian aset yang tersedia di `public/images`. Jangan menyimpan prompt atau riwayat pembuatan aset dalam panduan brand.

## 10. Performa aset gambar

- Pilih WebP untuk foto/render dan SVG untuk ikon atau ilustrasi vektor jika sesuai.
- Hindari gambar PNG besar tanpa kompresi. Gunakan optimasi gambar Next.js, ukuran responsif, dan lazy loading untuk aset di bawah viewport.
- Gambar LCP mengikuti panduan Next.js yang berlaku dan implementasi halaman; jangan menyalin nilai preload atau ukuran file ke catatan brand.
