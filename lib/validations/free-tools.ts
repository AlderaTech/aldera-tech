import { z } from "zod";

export const sellingTargetModeSchema = z.enum([
  "margin_percent",
  "profit_nominal",
]);

export const sellingChannelPresetSchema = z.enum([
  "shopee",
  "tokopedia",
  "tiktok",
  "website",
  "custom",
]);

export const sellingCalculatorSchema = z.object({
  channel: sellingChannelPresetSchema,
  hpp: z.number().finite().min(0, "HPP tidak boleh negatif"),
  packagingCost: z
    .number()
    .finite()
    .min(0, "Biaya kemasan tidak boleh negatif"),
  adminFeePercent: z
    .number()
    .finite()
    .min(0)
    .max(95, "Biaya admin maksimal 95%"),
  serviceFeePercent: z
    .number()
    .finite()
    .min(0)
    .max(95, "Biaya layanan maksimal 95%"),
  adsFeePercent: z.number().finite().min(0).max(95, "Biaya iklan maksimal 95%"),
  discountPercent: z.number().finite().min(0).max(95, "Diskon maksimal 95%"),
  fixedFee: z.number().finite().min(0, "Biaya tetap tidak boleh negatif"),
  targetMode: sellingTargetModeSchema,
  targetValue: z
    .number()
    .finite()
    .min(0, "Target keuntungan tidak boleh negatif"),
  monthlyUnits: z
    .number()
    .int()
    .min(1, "Minimal 1 unit per bulan")
    .max(1_000_000),
});

export type SellingCalculatorInput = z.infer<typeof sellingCalculatorSchema>;

export const freeInvoiceDocTypeSchema = z.enum(["INVOICE", "KWITANSI"]);

export const freeInvoiceItemSchema = z.object({
  id: z.string().min(1),
  description: z.string().trim().min(1, "Deskripsi item wajib diisi"),
  quantity: z.number().finite().positive("Jumlah harus lebih dari 0"),
  unitPrice: z.number().finite().min(0, "Harga satuan tidak boleh negatif"),
});

export const freeInvoiceSchema = z.object({
  docType: freeInvoiceDocTypeSchema,
  number: z.string().trim().min(1, "Nomor dokumen wajib diisi"),
  issueDate: z.string().trim().min(1, "Tanggal terbit wajib diisi"),
  dueDate: z.string().trim(),
  senderName: z.string().trim().min(1, "Nama usaha / pengirim wajib diisi"),
  senderEmail: z.string().trim(),
  senderPhone: z.string().trim(),
  senderAddress: z.string().trim(),
  clientName: z.string().trim().min(1, "Nama klien / penerima wajib diisi"),
  clientEmail: z.string().trim(),
  clientPhone: z.string().trim(),
  clientAddress: z.string().trim(),
  items: z.array(freeInvoiceItemSchema).min(1, "Tambahkan minimal 1 item"),
  discountPercent: z.number().finite().min(0).max(100),
  taxPercent: z.number().finite().min(0).max(100),
  paymentInfo: z.string().trim(),
  notes: z.string().trim(),
});

export type FreeInvoiceInput = z.infer<typeof freeInvoiceSchema>;

export const waQrModeSchema = z.enum(["whatsapp", "url"]);

export const waQrSchema = z.object({
  mode: waQrModeSchema,
  phone: z.string().trim(),
  message: z.string().max(1000, "Pesan maksimal 1.000 karakter"),
  customUrl: z.string().trim().max(2048, "URL maksimal 2.048 karakter"),
  fgColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Format warna tidak valid"),
  bgColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Format warna tidak valid"),
  size: z.number().int().min(160).max(1024),
});

export type WaQrInput = z.infer<typeof waQrSchema>;

export const imageOutputFormatSchema = z.enum(["webp", "jpeg", "png"]);

export const imageCompressOptionsSchema = z.object({
  format: imageOutputFormatSchema,
  quality: z.number().int().min(10).max(100),
  maxWidth: z.number().int().min(0).max(8000),
});

export type ImageCompressOptions = z.infer<typeof imageCompressOptionsSchema>;

export const watermarkModeSchema = z.enum(["text", "logo"]);

export const watermarkPositionSchema = z.enum([
  "bottom-right",
  "bottom-left",
  "top-right",
  "top-left",
  "center",
  "tile",
]);

export const imageWatermarkOptionsSchema = z.object({
  mode: watermarkModeSchema,
  text: z.string().max(120, "Teks watermark maksimal 120 karakter"),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Format warna tidak valid"),
  opacity: z.number().min(0.1).max(1),
  fontSizePercent: z.number().min(2).max(15),
  logoScalePercent: z.number().min(5).max(50),
  position: watermarkPositionSchema,
  rotation: z.number().min(-45).max(45),
  outputFormat: imageOutputFormatSchema,
});

export type ImageWatermarkOptions = z.infer<typeof imageWatermarkOptionsSchema>;

export const cvTemplateSchema = z.enum(["ats_classic", "modern_navy"]);

export const cvExperienceSchema = z.object({
  id: z.string().min(1),
  role: z.string().trim(),
  company: z.string().trim(),
  location: z.string().trim(),
  period: z.string().trim(),
  highlights: z.string(),
});

export const cvEducationSchema = z.object({
  id: z.string().min(1),
  institution: z.string().trim(),
  degree: z.string().trim(),
  period: z.string().trim(),
  note: z.string().trim(),
});

export const cvGeneratorSchema = z.object({
  template: cvTemplateSchema,
  fullName: z.string().trim().min(1, "Nama lengkap wajib diisi"),
  headline: z.string().trim().min(1, "Posisi / judul profil wajib diisi"),
  email: z.string().trim().min(1, "Email wajib diisi"),
  phone: z.string().trim(),
  location: z.string().trim(),
  website: z.string().trim(),
  summary: z.string().trim(),
  experiences: z.array(cvExperienceSchema),
  educations: z.array(cvEducationSchema),
  skillsText: z.string(),
  languagesText: z.string(),
});

export type CvGeneratorInput = z.infer<typeof cvGeneratorSchema>;

export const legalDocKindSchema = z.enum(["privacy", "terms", "both"]);

export const legalPlatformTypeSchema = z.enum([
  "company_profile",
  "ecommerce",
  "saas",
]);

export const legalGeneratorSchema = z.object({
  docKind: legalDocKindSchema,
  businessName: z
    .string()
    .trim()
    .min(1, "Nama bisnis atau perusahaan wajib diisi"),
  siteName: z.string().trim().min(1, "Nama website atau aplikasi wajib diisi"),
  siteUrl: z.string().trim().min(1, "URL website wajib diisi"),
  contactEmail: z.string().trim().min(1, "Email kontak wajib diisi"),
  city: z.string().trim(),
  effectiveDate: z.string().trim(),
  platformType: legalPlatformTypeSchema,
  collectsIdentity: z.boolean(),
  collectsAccount: z.boolean(),
  collectsShipping: z.boolean(),
  collectsPayment: z.boolean(),
  usesCookiesAnalytics: z.boolean(),
  usesPaymentGateway: z.boolean(),
  usesShippingCourier: z.boolean(),
  usesMessagingNotif: z.boolean(),
});

export type LegalGeneratorInput = z.infer<typeof legalGeneratorSchema>;

export const seoCheckRequestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "Masukkan URL website yang ingin diperiksa.")
    .max(2048, "URL terlalu panjang."),
});

export type SeoCheckRequest = z.infer<typeof seoCheckRequestSchema>;

export const metaTagGeneratorSchema = z.object({
  title: z.string().trim().max(160),
  description: z.string().trim().max(320),
  siteName: z.string().trim().max(100),
  canonicalUrl: z.string().trim().max(2048),
  ogImageUrl: z.string().trim().max(2048),
  ogType: z.enum(["website", "article"]),
  twitterCard: z.enum(["summary_large_image", "summary"]),
  robots: z.enum([
    "index, follow",
    "noindex, follow",
    "index, nofollow",
    "noindex, nofollow",
  ]),
  locale: z.enum(["id_ID", "en_US"]),
});

export type MetaTagGeneratorInput = z.infer<typeof metaTagGeneratorSchema>;

export const toolUsageEventSchema = z.enum(["VIEW", "USE"]);

export const toolUsageTrackSchema = z.object({
  toolSlug: z
    .string()
    .trim()
    .min(1, "Slug tool wajib diisi.")
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Format slug tool tidak valid."),
  eventType: toolUsageEventSchema.default("VIEW"),
  visitorId: z
    .string()
    .trim()
    .min(8)
    .max(64)
    .regex(/^[a-zA-Z0-9_-]+$/, "Format visitorId tidak valid.")
    .optional(),
});

export type ToolUsageTrackInput = z.infer<typeof toolUsageTrackSchema>;
