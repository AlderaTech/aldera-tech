import { PUBLIC_ROUTES } from "@/lib/routes";

export type ToolCategoryId =
  "bisnis" | "media" | "dokumen" | "marketing" | "website";

export type ToolIconName =
  | "calculator"
  | "fileText"
  | "qrCode"
  | "eraser"
  | "imageDown"
  | "stamp"
  | "briefcase"
  | "scale"
  | "penTool"
  | "globe"
  | "code2";

export type ToolCategory = {
  id: ToolCategoryId;
  label: string;
  description: string;
};

export type ToolFaqItem = {
  question: string;
  answer: string;
};

export type ToolCtaConfig = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type FreeToolDefinition = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  seoDescription: string;
  category: ToolCategoryId;
  iconName: ToolIconName;
  badge: string;
  privacyLabel?: string;
  processingNote: string;
  keywords: string[];
  faq: ToolFaqItem[];
  cta: ToolCtaConfig;
};

export const TOOL_CATEGORIES: readonly ToolCategory[] = [
  {
    id: "bisnis",
    label: "Bisnis & UMKM",
    description: "Hitung HPP, biaya marketplace, dan margin keuntungan bisnis.",
  },
  {
    id: "media",
    label: "Foto & Media",
    description:
      "Hapus latar belakang foto produk, kompres WebP, dan watermark massal.",
  },
  {
    id: "dokumen",
    label: "Dokumen & Keuangan",
    description: "Buat dokumen bisnis siap cetak dan unduh PDF langsung.",
  },
  {
    id: "marketing",
    label: "WhatsApp & QR",
    description: "Permudah pelanggan menghubungi dan memesan dari bisnis Anda.",
  },
  {
    id: "website",
    label: "Website & SEO",
    description:
      "Periksa kesehatan SEO halaman web dan susun meta tag OpenGraph.",
  },
] as const;

export const FREE_TOOLS: readonly FreeToolDefinition[] = [
  {
    slug: "kalkulator-biaya-jualan",
    title: "Kalkulator Biaya Jualan & Margin Marketplace",
    shortTitle: "Kalkulator Biaya Jualan",
    tagline:
      "Hitung harga jual optimal, potongan admin Shopee/Tokopedia/TikTok Shop, dan profit bersih per produk.",
    description:
      "Simulasikan HPP, kemasan, biaya admin marketplace, ongkir gratis, iklan, serta target margin agar harga jual produk Anda tidak merugi.",
    seoDescription:
      "Kalkulator biaya jualan gratis untuk UMKM dan seller online. Hitung HPP, potongan biaya admin Shopee, Tokopedia, TikTok Shop, target profit, dan bandingkan margin dengan website toko sendiri.",
    category: "bisnis",
    iconName: "calculator",
    badge: "UMKM & Marketplace",
    processingNote:
      "Diproses 100% di browser Anda — angka modal dan margin tidak disimpan di server.",
    keywords: [
      "kalkulator biaya jualan",
      "kalkulator hpp",
      "potongan admin shopee",
      "margin marketplace",
      "harga jual produk",
    ],
    faq: [
      {
        question:
          "Apakah persentase biaya admin marketplace bisa diubah sesuai kategori toko saya?",
        answer:
          "Ya. Preset Shopee, Tokopedia, dan TikTok Shop hanya sebagai titik awal. Anda bebas mengubah persentase biaya admin, biaya layanan/ongkir gratis, biaya iklan, maupun biaya tetap per pesanan sesuai kategori produk Anda.",
      },
      {
        question:
          "Apa perbedaan mode Target Margin (%) dan Target Profit (Rp)?",
        answer:
          "Target Margin (%) menghitung harga jual sehingga profit bersih setara persentase tertentu dari harga jual akhir. Target Profit (Rp) menghitung harga jual agar Anda menerima nominal untung bersih rupiah tertentu di luar seluruh biaya dan potongan.",
      },
      {
        question: "Kenapa ada perbandingan dengan website toko online sendiri?",
        answer:
          "Perbandingan ini memakai angka HPP dan volume penjualan Anda sendiri untuk menunjukkan estimasi potongan biaya marketplace setiap bulan dibanding transaksi langsung melalui website toko sendiri.",
      },
    ],
    cta: {
      eyebrow: "Kurangi ketergantungan potongan marketplace",
      title: "Bangun website toko online milik brand Anda sendiri",
      description:
        "Dengan website toko sendiri, margin lebih terjaga, data pelanggan menjadi milik Anda, dan alur pemesanan bisa diotomatisasi sesuai operasional bisnis.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource(
        "tool-kalkulator-biaya-jualan"
      ),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource(
        "tool-kalkulator-biaya-jualan"
      ),
    },
  },
  {
    slug: "generator-invoice",
    title: "Generator Invoice & Kwitansi PDF Gratis",
    shortTitle: "Generator Invoice PDF",
    tagline:
      "Buat invoice atau kwitansi profesional dengan logo usaha, rincian item, pajak, dan unduh PDF instan.",
    description:
      "Susun tagihan rapi untuk klien atau pelanggan, lihat pratinjau langsung, lalu unduh file PDF tanpa tanda air dan tanpa perlu membuat akun.",
    seoDescription:
      "Generator invoice dan kwitansi PDF gratis Bahasa Indonesia. Tambah logo bisnis, item tagihan, diskon, PPN, info rekening pembayaran, dan unduh PDF langsung di browser.",
    category: "dokumen",
    iconName: "fileText",
    badge: "PDF Instan",
    processingNote:
      "PDF dibuat langsung di perangkat Anda — data klien, nominal, dan logo tidak diunggah ke server.",
    keywords: [
      "generator invoice gratis",
      "buat invoice pdf",
      "template kwitansi online",
      "tagihan umkm",
      "invoice bisnis indonesia",
    ],
    faq: [
      {
        question: "Apakah invoice PDF yang diunduh memiliki watermark?",
        answer:
          "Tidak. Anda dapat mengunduh invoice atau kwitansi PDF secara gratis tanpa watermark dan langsung mengirimkannya ke klien.",
      },
      {
        question: "Apakah logo dan data klien saya disimpan di server Aldera?",
        answer:
          "Tidak. Seluruh pembuatan dokumen PDF dan pembacaan gambar logo berlangsung sepenuhnya di browser Anda.",
      },
      {
        question:
          "Kapan bisnis sebaiknya beralih ke sistem invoice otomatis berbasis web?",
        answer:
          "Jika volume tagihan sudah puluhan per bulan dan Anda butuh penomoran otomatis, status pembayaran real-time, pembayaran QRIS/Virtual Account, serta riwayat klien terpusat, sistem billing web akan menghemat banyak waktu operasional.",
      },
    ],
    cta: {
      eyebrow: "Otomatisasi penagihan bisnis Anda",
      title: "Butuh sistem invoice & pembayaran online terintegrasi?",
      description:
        "Tim Aldera Tech dapat membangun portal klien lengkap dengan penagihan otomatis, pembayaran QRIS/VA, dan laporan keuangan real-time untuk bisnis Anda.",
      primaryLabel: "Estimasi Sistem Web",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource("tool-generator-invoice"),
      secondaryLabel: "Diskusi dengan Tim Kami",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-generator-invoice"),
    },
  },
  {
    slug: "generator-link-wa-qr",
    title: "Generator Link WhatsApp & QR Code Bisnis",
    shortTitle: "Link WhatsApp & QR Code",
    tagline:
      "Buat tautan wa.me dengan pesan order otomatis sekaligus QR Code PNG/SVG siap cetak untuk kemasan atau meja kasir.",
    description:
      "Konversi nomor HP Indonesia menjadi link WhatsApp siap pakai dengan template pesan pelanggan, atau buat QR Code tajam untuk tautan katalog dan website bisnis Anda.",
    seoDescription:
      "Generator link WhatsApp (wa.me) dengan pesan otomatis dan QR Code bisnis gratis. Format nomor Indonesia otomatis, unduh QR Code PNG resolusi tinggi atau SVG siap cetak.",
    category: "marketing",
    iconName: "qrCode",
    badge: "WhatsApp & QR",
    processingNote:
      "Tautan dan gambar QR Code diproses sepenuhnya di browser Anda tanpa pelacakan pihak ketiga.",
    keywords: [
      "generator link whatsapp",
      "buat link wa me",
      "qr code whatsapp gratis",
      "qr code bisnis",
      "link order whatsapp",
    ],
    faq: [
      {
        question: "Bagaimana format nomor WhatsApp yang didukung?",
        answer:
          "Anda dapat mengetik nomor dalam format 0812-3456-7890, +62 812..., maupun 62812.... Sistem akan otomatis menormalkannya menjadi format internasional wa.me yang valid.",
      },
      {
        question: "Apakah QR Code yang diunduh memiliki masa berlaku?",
        answer:
          "Tidak. QR Code yang dihasilkan bersifat statis langsung menuju tautan WhatsApp atau URL tujuan Anda, sehingga tidak akan kedaluwarsa selama nomor atau tautan tersebut aktif.",
      },
      {
        question: "Format apa yang sebaiknya dipilih untuk dicetak?",
        answer:
          "Gunakan format SVG untuk kebutuhan cetak besar seperti spanduk, banner, atau kemasan karena tidak pecah saat diperbesar. Gunakan PNG untuk dibagikan cepat ke media sosial atau dokumen.",
      },
    ],
    cta: {
      eyebrow: "Ubah chat manual jadi alur order yang rapi",
      title: "Ingin katalog produk online yang terhubung ke WhatsApp?",
      description:
        "Tampilkan daftar produk, variasi harga, dan formulir pemesanan profesional di website bisnis Anda agar pelanggan bisa langsung checkout atau kirim ringkasan order ke WhatsApp.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource(
        "tool-generator-link-wa-qr"
      ),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource(
        "tool-generator-link-wa-qr"
      ),
    },
  },
  {
    slug: "hapus-latar-foto",
    title: "Hapus Latar Foto Produk (AI di Browser)",
    shortTitle: "Hapus Latar Foto",
    tagline:
      "Hilangkan background foto produk atau pasfoto otomatis dengan AI lokal—bisa transparan PNG atau ganti warna latar.",
    description:
      "Unggah foto produk, potret, atau pasfoto lalu hapus latar belakangnya langsung di perangkat Anda tanpa antre server dan tanpa kehilangan privasi.",
    seoDescription:
      "Tool hapus latar foto (background remover) gratis bertenaga AI langsung di browser. Cocok untuk foto produk UMKM, pasfoto merah/biru/putih, dan ekspor PNG transparan tanpa watermark.",
    category: "media",
    iconName: "eraser",
    badge: "AI Client-Side",
    processingNote:
      "Model AI berjalan 100% di browser Anda — foto pribadi maupun foto produk tidak pernah diunggah ke server.",
    keywords: [
      "hapus latar foto",
      "remove background gratis",
      "hapus background foto produk",
      "ganti background pasfoto merah biru",
      "png transparan",
    ],
    faq: [
      {
        question:
          "Kenapa proses pertama kali membutuhkan waktu sedikit lebih lama?",
        answer:
          "Saat pertama kali digunakan, browser Anda mengunduh model AI ringan sekali saja agar pemrosesan gambar dapat berjalan sepenuhnya secara lokal di perangkat Anda. Pemrosesan foto berikutnya akan jauh lebih cepat karena model tersimpan di cache browser.",
      },
      {
        question: "Apakah foto saya diunggah ke server Aldera Tech?",
        answer:
          "Tidak. Seluruh proses penghapusan latar belakang dan penggantian warna latar dijalankan langsung di memori browser perangkat Anda.",
      },
      {
        question:
          "Apakah bisa langsung mengganti background warna putih atau pasfoto?",
        answer:
          "Ya. Setelah latar dihapus, Anda dapat langsung memilih hasil PNG transparan, latar putih bersih untuk katalog marketplace, warna merah/biru untuk pasfoto, atau warna kustom lainnya secara instan.",
      },
    ],
    cta: {
      eyebrow: "Tampilkan katalog produk Anda lebih meyakinkan",
      title: "Siap punya website katalog atau toko online berkecepatan tinggi?",
      description:
        "Foto produk yang bersih akan tampil jauh lebih profesional di website brand Anda sendiri dengan optimasi gambar otomatis dan pengalaman belanja yang cepat.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource("tool-hapus-latar-foto"),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-hapus-latar-foto"),
    },
  },
  {
    slug: "kompres-gambar",
    title: "Kompres & Konversi Gambar Massal (WebP)",
    shortTitle: "Kompres Gambar WebP",
    tagline:
      "Perkecil ukuran foto produk dan ubah JPG/PNG ke WebP secara massal di browser agar website dan katalog lebih cepat.",
    description:
      "Kompres banyak foto sekaligus, atur kualitas dan lebar maksimum, lihat persentase penghematan ukuran file, lalu unduh satuan atau sekaligus dalam satu file ZIP.",
    seoDescription:
      "Kompres gambar massal dan konversi JPG/PNG ke WebP gratis di browser. Kecilkan ukuran foto produk untuk website cepat dan upload marketplace tanpa mengunggah file ke server.",
    category: "media",
    iconName: "imageDown",
    badge: "Batch & WebP",
    processingNote:
      "Seluruh kompresi dan konversi gambar berjalan di browser Anda — file asli tidak dikirim ke server.",
    keywords: [
      "kompres gambar online",
      "konversi jpg ke webp",
      "perkecil ukuran foto massal",
      "optimasi gambar website",
      "resize foto produk",
    ],
    faq: [
      {
        question: "Mengapa format WebP disarankan untuk website bisnis?",
        answer:
          "WebP umumnya menghasilkan ukuran file 25–40% lebih kecil dibanding JPG atau PNG pada kualitas visual yang setara, sehingga halaman website terbuka lebih cepat dan skor SEO Core Web Vitals meningkat.",
      },
      {
        question: "Berapa banyak foto yang bisa dikompres sekaligus?",
        answer:
          "Anda dapat memilih hingga 20 foto sekaligus per sesi (maksimal 15 MB per file) lalu mengunduh seluruh hasilnya dalam satu arsip ZIP.",
      },
      {
        question: "Apakah kualitas gambar akan pecah?",
        answer:
          "Anda memiliki kendali penuh atas tingkat kualitas (10–100%) dan batas lebar maksimum piksel. Nilai bawaan 82% pada WebP memberikan keseimbangan terbaik antara ketajaman visual dan ukuran file kecil.",
      },
    ],
    cta: {
      eyebrow: "Kecepatan website menentukan konversi penjualan",
      title: "Website bisnis Anda terasa lambat atau skor SEO belum optimal?",
      description:
        "Tim Aldera Tech membangun website modern berbasis Next.js dengan optimasi gambar otomatis, arsitektur cepat, dan standar Core Web Vitals tinggi.",
      primaryLabel: "Estimasi Pembuatan Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource("tool-kompres-gambar"),
      secondaryLabel: "Diskusi Optimasi Web",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-kompres-gambar"),
    },
  },
  {
    slug: "watermark-foto",
    title: "Watermark Foto Produk Massal",
    shortTitle: "Watermark Foto Massal",
    tagline:
      "Lindungi katalog foto produk Anda dengan watermark teks atau logo brand secara massal langsung di browser.",
    description:
      "Pasang watermark teks maupun logo PNG transparan dengan pilihan posisi sudut, tengah, atau pola diagonal berulang ke banyak foto sekaligus lalu unduh sebagai ZIP.",
    seoDescription:
      "Tool pasang watermark foto produk massal gratis di browser. Mendukung watermark teks dan logo transparan, pola diagonal anti-crop, serta unduh satuan atau ZIP.",
    category: "media",
    iconName: "stamp",
    badge: "Proteksi Katalog",
    processingNote:
      "Foto katalog dan logo brand Anda diproses 100% di browser tanpa pernah meninggalkan perangkat.",
    keywords: [
      "watermark foto massal",
      "tambah logo ke foto produk",
      "watermark katalog online shop",
      "watermark gambar gratis",
      "anti curi foto produk",
    ],
    faq: [
      {
        question:
          "Mana yang lebih aman: posisi sudut atau pola diagonal berulang?",
        answer:
          "Posisi sudut kanan bawah cocok untuk tampilan katalog yang tetap bersih dan estetik. Pola diagonal berulang (tile) jauh lebih sulit dipotong (crop) oleh kompetitor yang mencoba mengambil foto produk Anda.",
      },
      {
        question: "Apakah bisa memakai logo usaha sendiri?",
        answer:
          "Ya. Pilih mode Watermark Logo lalu unggah file logo PNG/WebP transparan dari perangkat Anda, kemudian atur skala ukuran dan tingkat transparansi sesuai selera.",
      },
      {
        question: "Apakah resolusi asli foto saya tetap terjaga?",
        answer:
          "Ya. Pemrosesan dilakukan pada dimensi asli gambar Anda sehingga hasil ekspor tetap tajam untuk diunggah ke marketplace, media sosial, maupun website toko.",
      },
    ],
    cta: {
      eyebrow: "Jaga identitas visual brand di setiap saluran",
      title: "Ingin katalog produk profesional di domain brand sendiri?",
      description:
        "Kami merancang website perusahaan dan toko online yang memperkuat kepercayaan pelanggan terhadap brand Anda sejak kunjungan pertama.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource("tool-watermark-foto"),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-watermark-foto"),
    },
  },
  {
    slug: "cv-generator",
    title: "CV / Resume ATS Generator PDF Gratis",
    shortTitle: "CV ATS Generator",
    tagline:
      "Buat CV profesional ramah sistem ATS dalam hitungan menit, lihat pratinjau langsung, dan unduh PDF tanpa watermark.",
    description:
      "Susun profil karier, pengalaman kerja, pendidikan, serta keahlian dengan struktur bersih yang mudah dibaca HRD maupun mesin ATS—langsung ekspor ke PDF.",
    seoDescription:
      "CV Generator ATS gratis Bahasa Indonesia tanpa watermark. Buat resume profesional, pratinjau real-time, simpan draf lokal di browser, dan unduh PDF siap kirim lamaran.",
    category: "dokumen",
    iconName: "briefcase",
    badge: "ATS Friendly PDF",
    processingNote:
      "Data pribadi dan pembuatan PDF diproses 100% di browser Anda — CV Anda tidak disimpan di server kami.",
    keywords: [
      "cv generator gratis",
      "buat cv ats online",
      "resume builder indonesia",
      "cv pdf tanpa watermark",
      "template cv ats",
    ],
    faq: [
      {
        question: "Apa yang membuat template CV ini ramah ATS?",
        answer:
          "Struktur satu kolom bersih, hierarki heading standar (Ringkasan, Pengalaman Kerja, Pendidikan, Keahlian), font standar tanpa grafis rumit, serta teks PDF yang dapat diseleksi penuh sehingga mudah dibaca sistem pelacakan pelamar (ATS).",
      },
      {
        question: "Apakah CV saya tersimpan di server Aldera Tech?",
        answer:
          "Tidak. Data CV Anda hanya diproses di browser perangkat Anda. Anda juga bisa menyimpan draf sementara secara lokal di browser agar tidak hilang saat menutup tab.",
      },
      {
        question: "Apakah hasil unduhan PDF mengandung watermark?",
        answer:
          "Tidak ada watermark sama sekali. File PDF dapat langsung digunakan untuk melamar pekerjaan maupun kebutuhan portofolio profesional Anda.",
      },
    ],
    cta: {
      eyebrow: "Bangun personal branding & kredibilitas online",
      title:
        "Ingin website portofolio pribadi atau company profile profesional?",
      description:
        "Selain CV PDF, website portofolio atau profil usaha sendiri membantu Anda tampil lebih menonjol di hadapan klien, rekruter, dan mitra bisnis.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource("tool-cv-generator"),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-cv-generator"),
    },
  },
  {
    slug: "generator-privacy-policy",
    title: "Generator Privacy Policy & Terms of Service Indonesia",
    shortTitle: "Privacy Policy & ToS",
    tagline:
      "Buat draf Kebijakan Privasi (selaras prinsip UU PDP) dan Syarat & Ketentuan Bahasa Indonesia untuk website atau toko online Anda.",
    description:
      "Jawab beberapa pertanyaan tentang website atau aplikasi Anda untuk menghasilkan halaman Kebijakan Privasi dan Syarat & Ketentuan siap salin dalam format teks, Markdown, atau HTML.",
    seoDescription:
      "Generator Privacy Policy (Kebijakan Privasi) dan Terms of Service (Syarat & Ketentuan) Bahasa Indonesia gratis untuk website, toko online, dan aplikasi web. Siap salin HTML atau Markdown.",
    category: "dokumen",
    iconName: "scale",
    badge: "Website & Legal",
    processingNote:
      "Draf dokumen disusun langsung di browser Anda sebagai template awal (bukan pengganti nasihat hukum profesional).",
    keywords: [
      "generator privacy policy indonesia",
      "kebijakan privasi website",
      "terms of service indonesia",
      "syarat dan ketentuan toko online",
      "template uu pdp",
    ],
    faq: [
      {
        question:
          "Mengapa website dan toko online wajib punya halaman Kebijakan Privasi?",
        answer:
          "Halaman Kebijakan Privasi menjelaskan secara transparan bagaimana data pengguna dikumpulkan dan dijaga, menjadi syarat integrasi payment gateway/iklan digital, serta selaras dengan semangat transparansi UU Pelindungan Data Pribadi (UU PDP).",
      },
      {
        question:
          "Apakah dokumen hasil generator ini merupakan nasihat hukum resmi?",
        answer:
          "Tidak. Hasil generator ini merupakan draf awal siap pakai untuk membantu operasional website/UMKM. Untuk bisnis dengan regulasi khusus (fintech, kesehatan, dsb.), tetap disarankan meninjau ulang bersama konsultan hukum.",
      },
      {
        question: "Format apa saja yang bisa langsung dipakai ke website saya?",
        answer:
          "Anda bisa menyalin langsung versi HTML untuk ditempel ke CMS/halaman web, menyalin Markdown untuk dokumentasi/Next.js, atau mengunduh berkasnya langsung.",
      },
    ],
    cta: {
      eyebrow: "Sedang menyiapkan peluncuran website baru?",
      title: "Percayakan pembangunan website bisnis Anda ke tim profesional",
      description:
        "Tim Aldera Tech membantu merancang dan membangun website cepat, aman, siap SEO, dan terintegrasi payment gateway dari awal hingga live.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource(
        "tool-generator-privacy-policy"
      ),
      secondaryLabel: "Diskusikan Proyek Anda",
      secondaryHref: PUBLIC_ROUTES.contactWithSource(
        "tool-generator-privacy-policy"
      ),
    },
  },
  {
    slug: "tanda-tangan-digital",
    title: "Pembuat Tanda Tangan Digital Transparan (PNG)",
    shortTitle: "Tanda Tangan Digital",
    tagline:
      "Gambar tanda tangan halus dengan mouse atau layar sentuh, rapikan otomatis (auto-crop), lalu unduh PNG transparan untuk dokumen & kontrak.",
    description:
      "Buat tanda tangan digital bersih dengan pilihan warna tinta dan ketebalan pena—langsung siap ditempel ke surat, invoice, proposal, maupun dokumen PDF.",
    seoDescription:
      "Pembuat tanda tangan digital PNG transparan gratis di browser. Gambar tanda tangan halus lewat mouse atau HP, auto-crop area kosong, dan unduh instan tanpa unggah ke server.",
    category: "dokumen",
    iconName: "penTool",
    badge: "PNG Transparan",
    processingNote:
      "Goresan tanda tangan hanya berada di kanvas browser Anda dan tidak pernah dikirim ke server.",
    keywords: [
      "tanda tangan digital online",
      "buat tanda tangan png transparan",
      "signature maker gratis",
      "tanda tangan pdf",
      "tanda tangan dokumen",
    ],
    faq: [
      {
        question:
          "Apakah gambar tanda tangan ini bisa dipakai di Word dan PDF?",
        answer:
          "Ya. Hasil ekspor PNG transparan tidak memiliki latar putih kotak, sehingga terlihat rapi dan menyatu saat ditempel di atas garis tanda tangan pada Google Docs, Microsoft Word, maupun editor PDF.",
      },
      {
        question: "Apa fungsi opsi Auto-Crop Area Kosong?",
        answer:
          "Auto-crop secara otomatis memotong ruang kosong di sekitar goresan tanda tangan Anda dengan sedikit margin aman, sehingga ukuran gambar pas dan tidak memakan area berlebih pada dokumen.",
      },
      {
        question: "Apakah tanda tangan saya aman dan tidak disimpan?",
        answer:
          "100% aman. Kanvas berjalan sepenuhnya lokal di browser Anda dan langsung hilang saat halaman ditutup atau dibersihkan.",
      },
    ],
    cta: {
      eyebrow: "Kelola proposal & kontrak klien tanpa ribet",
      title: "Butuh sistem proposal digital & tanda tangan klien di web Anda?",
      description:
        "Aldera Tech berpengalaman membangun portal klien lengkap dengan alur penawaran, tanda tangan digital berverifikasi, dan konversi proyek otomatis.",
      primaryLabel: "Estimasi Sistem Web",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource(
        "tool-tanda-tangan-digital"
      ),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource(
        "tool-tanda-tangan-digital"
      ),
    },
  },
  {
    slug: "cek-seo-website",
    title: "Cek SEO & Meta Tag Website Gratis",
    shortTitle: "Cek SEO Website",
    tagline:
      "Masukkan URL website Anda untuk mengecek skor SEO teknis, title, meta description, OpenGraph, heading H1–H3, dan atribut alt gambar.",
    description:
      "Audit cepat halaman website publik Anda dalam hitungan detik—lihat simulasi tampilan di Google & WhatsApp beserta daftar perbaikan prioritas.",
    seoDescription:
      "Tool cek SEO dan meta tag website gratis Bahasa Indonesia. Analisis title, meta description, OpenGraph, canonical, heading H1-H3, alt gambar, dan kecepatan respons halaman web Anda.",
    category: "website",
    iconName: "globe",
    badge: "Audit SEO Cepat",
    privacyLabel: "Gratis · Audit Real-Time",
    processingNote:
      "Pemeriksaan hanya membaca HTML halaman publik dari URL yang Anda masukkan tanpa menyimpan konten situs Anda.",
    keywords: [
      "cek seo website gratis",
      "audit seo online",
      "cek meta tag website",
      "cek opengraph whatsapp",
      "seo analyzer indonesia",
    ],
    faq: [
      {
        question: "Elemen SEO apa saja yang diperiksa oleh tool ini?",
        answer:
          "Tool ini memeriksa HTTPS, waktu respons server, panjang title & meta description, canonical URL, meta viewport mobile, atribut lang, kelengkapan OpenGraph & Twitter Card, struktur heading H1–H3, atribut alt gambar, serta keberadaan JSON-LD structured data.",
      },
      {
        question: "Kenapa beberapa website tidak bisa diperiksa?",
        answer:
          "Sebagian situs memblokir permintaan otomatis melalui firewall/Cloudflare atau hanya dapat diakses dari jaringan privat. Demi keamanan, alamat IP lokal/privat juga tidak diperbolehkan untuk diperiksa.",
      },
      {
        question: "Apa langkah selanjutnya jika skor SEO website saya rendah?",
        answer:
          "Mulai perbaiki item bertanda 'Perlu Diperbaiki' seperti title, deskripsi, satu heading H1 utama, dan tag OpenGraph. Anda juga bisa menggunakan Generator Meta Tag kami atau berdiskusi dengan tim Aldera Tech untuk optimasi menyeluruh.",
      },
    ],
    cta: {
      eyebrow: "Ingin skor SEO & kecepatan website bisnis meningkat nyata?",
      title: "Perbaiki atau bangun ulang website Anda bersama Aldera Tech",
      description:
        "Kami membantu audit teknis, redesign website lama yang lambat, hingga membangun website baru berbasis Next.js yang ramah SEO dan cepat diakses di ponsel.",
      primaryLabel: "Hitung Estimasi Redesign",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource("tool-cek-seo-website"),
      secondaryLabel: "Konsultasi Audit Web",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-cek-seo-website"),
    },
  },
  {
    slug: "generator-meta-tag",
    title: "Generator Meta Tag, OpenGraph & Next.js Metadata",
    shortTitle: "Generator Meta Tag",
    tagline:
      "Susun title, meta description, dan OpenGraph dengan pratinjau Google & kartu share media sosial—ekspor ke HTML atau Next.js Metadata.",
    description:
      "Pastikan tautan website Anda tampil menarik saat muncul di pencarian Google maupun dibagikan ke WhatsApp, LinkedIn, dan X dengan kode meta tag siap tempel.",
    seoDescription:
      "Generator Meta Tag SEO, OpenGraph, Twitter Card, dan Next.js Metadata gratis dengan pratinjau hasil pencarian Google serta kartu share media sosial secara real-time.",
    category: "website",
    iconName: "code2",
    badge: "HTML & Next.js",
    processingNote:
      "Seluruh pratinjau dan pembuatan kode meta tag berlangsung 100% di browser Anda.",
    keywords: [
      "generator meta tag seo",
      "opengraph generator",
      "preview google search snippet",
      "nextjs metadata generator",
      "meta tag html",
    ],
    faq: [
      {
        question: "Berapa panjang ideal untuk Title dan Meta Description?",
        answer:
          "Title umumnya tampil paling baik di kisaran 30–60 karakter, sedangkan Meta Description di kisaran 110–160 karakter agar tidak terpotong di hasil pencarian Google.",
      },
      {
        question:
          "Berapa ukuran gambar OpenGraph (og:image) yang direkomendasikan?",
        answer:
          "Gunakan rasio 1,91:1 dengan ukuran 1200 × 630 piksel (JPG/PNG/WebP di bawah 1 MB) agar kartu pratinjau tampil tajam di WhatsApp, Facebook, LinkedIn, dan X.",
      },
      {
        question:
          "Apakah kode hasil generator bisa langsung dipakai di Next.js?",
        answer:
          "Ya. Selain snippet HTML standar untuk tag <head>, tersedia tab khusus Next.js App Router yang menghasilkan objek export const metadata siap tempel ke file page.tsx.",
      },
    ],
    cta: {
      eyebrow: "Siap tampil di halaman pertama Google?",
      title:
        "Bangun website dengan fondasi SEO teknis yang kuat sejak hari pertama",
      description:
        "Setiap website yang dibangun Aldera Tech dilengkapi metadata dinamis, sitemap otomatis, structured data JSON-LD, dan performa tinggi.",
      primaryLabel: "Hitung Estimasi Website",
      primaryHref: PUBLIC_ROUTES.calculatorWithSource(
        "tool-generator-meta-tag"
      ),
      secondaryLabel: "Konsultasi Gratis",
      secondaryHref: PUBLIC_ROUTES.contactWithSource("tool-generator-meta-tag"),
    },
  },
] as const;

const FEATURED_TOOL_SLUGS = [
  "hapus-latar-foto",
  "kalkulator-biaya-jualan",
  "generator-invoice",
  "cv-generator",
  "generator-link-wa-qr",
  "cek-seo-website",
] as const;

export function getFreeTools(): readonly FreeToolDefinition[] {
  return FREE_TOOLS;
}

export function getFeaturedTools(
  limit: number = FEATURED_TOOL_SLUGS.length
): readonly FreeToolDefinition[] {
  return FEATURED_TOOL_SLUGS.map((slug) => getFreeToolBySlug(slug))
    .filter((tool): tool is FreeToolDefinition => Boolean(tool))
    .slice(0, limit);
}

export function getToolCountByCategory(): Record<ToolCategoryId, number> {
  const counts: Record<ToolCategoryId, number> = {
    bisnis: 0,
    media: 0,
    dokumen: 0,
    marketing: 0,
    website: 0,
  };
  for (const tool of FREE_TOOLS) {
    counts[tool.category] += 1;
  }
  return counts;
}

export function getFreeToolBySlug(
  slug: string
): FreeToolDefinition | undefined {
  return FREE_TOOLS.find((tool) => tool.slug === slug);
}

export function getRelatedTools(
  currentSlug: string,
  limit = 3
): readonly FreeToolDefinition[] {
  const current = getFreeToolBySlug(currentSlug);
  const others = FREE_TOOLS.filter((tool) => tool.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((t) => t.category === current.category);
  const otherCategory = others.filter((t) => t.category !== current.category);
  return [...sameCategory, ...otherCategory].slice(0, limit);
}

export function getCategoryLabel(categoryId: ToolCategoryId): string {
  return (
    TOOL_CATEGORIES.find((cat) => cat.id === categoryId)?.label ?? categoryId
  );
}

export function filterFreeTools(params: {
  category?: string;
  q?: string;
}): readonly FreeToolDefinition[] {
  const normalizedCategory = params.category?.trim().toLowerCase();
  const normalizedQuery = params.q?.trim().toLowerCase();

  return FREE_TOOLS.filter((tool) => {
    if (
      normalizedCategory &&
      normalizedCategory !== "all" &&
      tool.category !== normalizedCategory
    ) {
      return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      tool.title,
      tool.shortTitle,
      tool.tagline,
      tool.description,
      tool.badge,
      getCategoryLabel(tool.category),
      ...tool.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
