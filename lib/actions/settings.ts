"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requirePermission, PERMISSIONS } from "@/lib/permissions";
import { defaultSiteSettings, SITE_SETTING_ID } from "@/lib/public-settings";
import { siteSettingsSchema } from "@/lib/validations/settings";
import { ADMIN_ROUTES, PUBLIC_ROUTES } from "@/lib/routes";

export type SettingsActionState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

function clean(value: unknown) {
  const text = String(value ?? "").trim();
  return text || null;
}

function collectErrors(error: {
  issues: { path: PropertyKey[]; message: string }[];
}) {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (key) errors[key] = issue.message;
  }
  return errors;
}

export async function updateSiteSettingsAction(
  _: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  await requirePermission(PERMISSIONS.SETTINGS_MANAGE);
  const parsed = siteSettingsSchema.safeParse({
    brandName: formData.get("brandName"),
    footerDescription: formData.get("footerDescription"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    mapsUrl: formData.get("mapsUrl"),
    operatingHours: formData.get("operatingHours"),
    responseTime: formData.get("responseTime"),
    githubUrl: formData.get("githubUrl"),
    instagramUrl: formData.get("instagramUrl"),
    threadsUrl: formData.get("threadsUrl"),
    tiktokUrl: formData.get("tiktokUrl"),
    seoTitle: formData.get("seoTitle"),
    seoDescription: formData.get("seoDescription"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Periksa kembali input settings.",
      errors: collectErrors(parsed.error),
    };
  }

  const data = parsed.data;
  await prisma.siteSetting.upsert({
    where: { id: SITE_SETTING_ID },
    create: {
      id: SITE_SETTING_ID,
      brandName: data.brandName,
      footerDescription: data.footerDescription,
      email: clean(data.email),
      phone: clean(data.phone),
      address: clean(data.address),
      mapsUrl: clean(data.mapsUrl),
      operatingHours: clean(data.operatingHours),
      responseTime: data.responseTime,
      githubUrl: clean(data.githubUrl),
      instagramUrl: clean(data.instagramUrl),
      threadsUrl: clean(data.threadsUrl),
      tiktokUrl: clean(data.tiktokUrl),
      linkedinUrl: null,
      twitterUrl: null,
      youtubeUrl: null,
      facebookUrl: null,
      discordUrl: null,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
    },
    update: {
      brandName: data.brandName,
      footerDescription: data.footerDescription,
      email: clean(data.email),
      phone: clean(data.phone),
      address: clean(data.address),
      mapsUrl: clean(data.mapsUrl),
      operatingHours: clean(data.operatingHours),
      responseTime: data.responseTime,
      githubUrl: clean(data.githubUrl),
      instagramUrl: clean(data.instagramUrl),
      threadsUrl: clean(data.threadsUrl),
      tiktokUrl: clean(data.tiktokUrl),
      linkedinUrl: null,
      twitterUrl: null,
      youtubeUrl: null,
      facebookUrl: null,
      discordUrl: null,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
    },
  });

  revalidateSettingsPaths();
  return { ok: true, message: "Informasi website berhasil disimpan." };
}

export async function ensureDefaultSettings() {
  await prisma.siteSetting.upsert({
    where: { id: SITE_SETTING_ID },
    update: {
      brandName: defaultSiteSettings.brandName,
      footerDescription: defaultSiteSettings.footerDescription,
      email: clean(defaultSiteSettings.email),
      phone: clean(defaultSiteSettings.phone),
      linkedinUrl: null,
      twitterUrl: null,
      youtubeUrl: null,
      facebookUrl: null,
      discordUrl: null,
      seoTitle: defaultSiteSettings.seoTitle,
      seoDescription: defaultSiteSettings.seoDescription,
    },
    create: {
      id: SITE_SETTING_ID,
      ...defaultSiteSettings,
      email: clean(defaultSiteSettings.email),
      phone: clean(defaultSiteSettings.phone),
      address: clean(defaultSiteSettings.address),
      mapsUrl: clean(defaultSiteSettings.mapsUrl),
      operatingHours: clean(defaultSiteSettings.operatingHours),
      githubUrl: clean(defaultSiteSettings.githubUrl),
      instagramUrl: clean(defaultSiteSettings.instagramUrl),
      threadsUrl: clean(defaultSiteSettings.threadsUrl),
      tiktokUrl: clean(defaultSiteSettings.tiktokUrl),
      linkedinUrl: null,
      twitterUrl: null,
      youtubeUrl: null,
      facebookUrl: null,
      discordUrl: null,
    },
  });
}

function revalidateSettingsPaths() {
  revalidatePath(PUBLIC_ROUTES.home, "layout");
  revalidatePath(PUBLIC_ROUTES.pricing);
  revalidatePath(PUBLIC_ROUTES.about);
  revalidatePath(ADMIN_ROUTES.settings);
}
