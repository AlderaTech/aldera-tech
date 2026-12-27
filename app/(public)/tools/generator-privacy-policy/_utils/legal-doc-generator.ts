import {
  legalGeneratorSchema,
  type LegalGeneratorInput,
} from "@/lib/validations/free-tools";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GeneratedLegalResult =
  | {
      ok: true;
      title: string;
      sections: LegalSection[];
      markdown: string;
      html: string;
      filenameBase: string;
    }
  | { ok: false; error: string };

export function createDefaultLegalInput(
  effectiveDate: string
): LegalGeneratorInput {
  return {
    docKind: "both",
    businessName: "PT Contoh Bisnis Digital",
    siteName: "Toko Contoh",
    siteUrl: "https://contohbisnis.id",
    contactEmail: "halo@contohbisnis.id",
    city: "Jakarta, Indonesia",
    effectiveDate,
    platformType: "ecommerce",
    collectsIdentity: true,
    collectsAccount: true,
    collectsShipping: true,
    collectsPayment: true,
    usesCookiesAnalytics: true,
    usesPaymentGateway: true,
    usesShippingCourier: true,
    usesMessagingNotif: true,
  };
}

export function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildPrivacySections(input: LegalGeneratorInput): LegalSection[] {
  const collected: string[] = [];
  if (input.collectsIdentity) {
    collected.push(
      "Data identitas dan kontak seperti nama lengkap, email, dan nomor telepon/WhatsApp."
    );
  }
  if (input.collectsAccount) {
    collected.push(
      "Data akun pengguna seperti kredensial masuk terenkripsi dan preferensi profil."
    );
  }
  if (input.collectsShipping) {
    collected.push("Alamat pengiriman dan detail penerima pesanan.");
  }
  if (input.collectsPayment) {
    collected.push(
      "Riwayat transaksi, invoice, serta status pembayaran (kami tidak menyimpan data kartu kredit secara mentah)."
    );
  }
  if (input.usesCookiesAnalytics) {
    collected.push(
      "Data teknis dan cookie browser (alamat IP, jenis perangkat, halaman yang dikunjungi) untuk keamanan dan peningkatan layanan."
    );
  }

  const thirdParties: string[] = [];
  if (input.usesPaymentGateway) {
    thirdParties.push(
      "Penyedia gerbang pembayaran (payment gateway) berizin untuk memproses transaksi secara aman."
    );
  }
  if (input.usesShippingCourier) {
    thirdParties.push(
      "Mitra jasa ekspedisi dan logistik untuk mengirimkan pesanan ke alamat Anda."
    );
  }
  if (input.usesCookiesAnalytics) {
    thirdParties.push(
      "Layanan analitik dan infrastruktur hosting untuk menjaga keandalan serta performa situs."
    );
  }
  if (input.usesMessagingNotif) {
    thirdParties.push(
      "Layanan pengiriman notifikasi email atau WhatsApp untuk konfirmasi pesanan, OTP, dan pembaruan layanan."
    );
  }

  return [
    {
      heading: `Kebijakan Privasi — ${input.siteName}`,
      paragraphs: [
        `Berlaku efektif sejak ${input.effectiveDate || "tanggal publikasi"}.`,
        `${input.businessName} ("Kami") menghormati privasi setiap pengunjung dan pengguna ${input.siteName} (${input.siteUrl}). Kebijakan Privasi ini menjelaskan bagaimana Kami mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi Anda sesuai prinsip kehati-hatian dan semangat Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).`,
      ],
    },
    {
      heading: "1. Data Pribadi yang Kami Kumpulkan",
      paragraphs: [
        "Saat Anda mengakses atau menggunakan layanan Kami, data berikut dapat dikumpulkan secara langsung maupun otomatis:",
      ],
      bullets:
        collected.length > 0
          ? collected
          : [
              "Informasi yang Anda kirimkan secara sukarela melalui formulir kontak atau komunikasi langsung.",
            ],
    },
    {
      heading: "2. Tujuan Penggunaan Data",
      paragraphs: [
        "Kami memproses data pribadi secara terbatas dan relevan untuk:",
      ],
      bullets: [
        `Menyediakan, mengelola, dan meningkatkan layanan pada ${input.siteName}.`,
        "Memproses pertanyaan, pesanan, penagihan, serta dukungan pelanggan.",
        "Menjaga keamanan sistem, mencegah penyalahgunaan, serta memenuhi kewajiban hukum yang berlaku.",
      ],
    },
    {
      heading: "3. Pembagian Data dengan Pihak Ketiga",
      paragraphs: [
        "Kami tidak menjual data pribadi Anda. Data hanya dapat dibagikan secara terbatas apabila diperlukan untuk menjalankan layanan bersama:",
      ],
      bullets:
        thirdParties.length > 0
          ? thirdParties
          : [
              "Otoritas berwenang apabila diwajibkan berdasarkan peraturan perundang-undangan yang sah.",
            ],
    },
    {
      heading: "4. Penyimpanan, Keamanan & Hak Anda",
      paragraphs: [
        "Kami menerapkan langkah pengamanan teknis dan organisatoris yang wajar untuk melindungi data dari akses tidak sah. Data disimpan selama diperlukan untuk tujuan layanan atau sesuai ketentuan retensi hukum.",
        `Anda berhak meminta akses, koreksi, pembaruan, penarikan persetujuan, atau penghapusan data pribadi Anda dengan menghubungi ${input.contactEmail}.`,
      ],
    },
  ];
}

function buildTermsSections(input: LegalGeneratorInput): LegalSection[] {
  const platformScope =
    input.platformType === "ecommerce"
      ? "pemesanan produk, pembayaran, dan pengiriman barang"
      : input.platformType === "saas"
        ? "penggunaan aplikasi web, fitur berlangganan, dan akses akun"
        : "informasi layanan, formulir konsultasi, dan konten publik";

  return [
    {
      heading: `Syarat & Ketentuan — ${input.siteName}`,
      paragraphs: [
        `Dengan mengakses atau menggunakan ${input.siteName} (${input.siteUrl}) yang dikelola oleh ${input.businessName}, Anda menyetujui untuk terikat pada Syarat & Ketentuan ini.`,
      ],
    },
    {
      heading: "1. Ruang Lingkup & Penggunaan Layanan",
      paragraphs: [
        `Layanan pada ${input.siteName} mencakup ${platformScope}. Anda setuju untuk menggunakan situs hanya untuk tujuan yang sah, memberikan informasi yang akurat, dan tidak melakukan tindakan yang mengganggu keamanan maupun ketersediaan sistem.`,
      ],
    },
    ...(input.collectsAccount
      ? [
          {
            heading: "2. Akun & Keamanan Akses",
            paragraphs: [
              "Anda bertanggung jawab menjaga kerahasiaan kata sandi dan seluruh aktivitas yang terjadi melalui akun Anda. Segera hubungi Kami apabila mengetahui adanya penggunaan akun tanpa izin.",
            ],
          },
        ]
      : []),
    ...(input.platformType !== "company_profile"
      ? [
          {
            heading: "Transaksi, Harga & Pembayaran",
            paragraphs: [
              "Seluruh harga yang tercantum dapat berubah sewaktu-waktu sebelum transaksi terkonfirmasi. Pesanan atau aktivasi layanan diproses setelah pembayaran diverifikasi sesuai metode yang tersedia.",
            ],
          },
        ]
      : []),
    {
      heading: "Hak Kekayaan Intelektual & Batasan Tanggung Jawab",
      paragraphs: [
        `Seluruh merek, logo, teks, desain, dan kode pada ${input.siteName} merupakan milik ${input.businessName} atau pemberi lisensinya dan tidak boleh disalin secara komersial tanpa izin tertulis.`,
        "Layanan disediakan sebagaimana adanya. Sejauh diizinkan hukum, Kami tidak bertanggung jawab atas kerugian tidak langsung akibat gangguan jaringan pihak ketiga atau kesalahan penggunaan di luar kendali Kami.",
      ],
    },
    {
      heading: "Hukum yang Berlaku & Kontak",
      paragraphs: [
        "Syarat & Ketentuan ini diatur dan ditafsirkan berdasarkan hukum Negara Kesatuan Republik Indonesia.",
        `Untuk pertanyaan terkait dokumen ini, hubungi ${input.businessName} melalui ${input.contactEmail}${input.city ? ` (${input.city})` : ""}.`,
      ],
    },
  ];
}

export function generateLegalDocument(
  rawInput: LegalGeneratorInput
): GeneratedLegalResult {
  const parsed = legalGeneratorSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ??
        "Lengkapi informasi wajib bisnis dan website Anda.",
    };
  }

  const input = parsed.data;
  const sections: LegalSection[] = [
    ...(input.docKind === "privacy" || input.docKind === "both"
      ? buildPrivacySections(input)
      : []),
    ...(input.docKind === "terms" || input.docKind === "both"
      ? buildTermsSections(input)
      : []),
  ];

  const title =
    input.docKind === "privacy"
      ? `Kebijakan Privasi — ${input.siteName}`
      : input.docKind === "terms"
        ? `Syarat & Ketentuan — ${input.siteName}`
        : `Kebijakan Privasi & Syarat Ketentuan — ${input.siteName}`;

  const markdown = sections
    .map((sec) => {
      const parts = [`## ${sec.heading}`, ...sec.paragraphs];
      if (sec.bullets && sec.bullets.length > 0) {
        parts.push(sec.bullets.map((b) => `- ${b}`).join("\n"));
      }
      return parts.join("\n\n");
    })
    .join("\n\n---\n\n");

  const html = sections
    .map((sec) => {
      const heading = `  <h2>${escapeHtml(sec.heading)}</h2>`;
      const paragraphs = sec.paragraphs
        .map((p) => `  <p>${escapeHtml(p)}</p>`)
        .join("\n");
      const bullets =
        sec.bullets && sec.bullets.length > 0
          ? `\n  <ul>\n${sec.bullets.map((b) => `    <li>${escapeHtml(b)}</li>`).join("\n")}\n  </ul>`
          : "";
      return `<section>\n${heading}\n${paragraphs}${bullets}\n</section>`;
    })
    .join("\n\n");

  const slug = input.siteName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return {
    ok: true,
    title,
    sections,
    markdown,
    html,
    filenameBase: `${input.docKind}-${slug || "website"}`,
  };
}
