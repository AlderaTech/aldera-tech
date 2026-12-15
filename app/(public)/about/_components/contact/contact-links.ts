import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";
import type { PublicSiteSettings } from "@/lib/public-settings";

export type ContactInfoItem = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string | null;
  actions?: { label: string; href: string; icon: LucideIcon }[];
};

export function getContactInfo(
  settings: PublicSiteSettings
): ContactInfoItem[] {
  return [
    settings.email
      ? {
          icon: Mail,
          label: "Email",
          value: settings.email,
          href: `mailto:${settings.email}`,
        }
      : null,
    settings.phone
      ? {
          icon: Phone,
          label: "Telepon & WhatsApp",
          value: settings.phone,
          href: null,
          actions: [
            {
              label: "Telepon",
              href: `tel:${settings.phone.replace(/\s/g, "")}`,
              icon: PhoneCall,
            },
            {
              label: "WhatsApp",
              href: toWhatsappHref(settings.phone),
              icon: MessageCircle,
            },
          ],
        }
      : null,
    settings.address
      ? {
          icon: MapPin,
          label: "Lokasi",
          value: settings.address,
          href: settings.mapsUrl || null,
        }
      : null,
  ].filter(Boolean) as ContactInfoItem[];
}

export function toWhatsappHref(value: string) {
  if (!value) return "";
  if (value.startsWith("http")) return value;
  const digits = value.replace(/\D/g, "");
  if (!digits) return value;

  let normalized = digits;
  if (digits.startsWith("0")) {
    normalized = "62" + digits.slice(1);
  } else if (!digits.startsWith("62")) {
    normalized = "62" + digits;
  }

  return `https://wa.me/${normalized}`;
}
