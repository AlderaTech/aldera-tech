import {
  Code2,
  Smartphone,
  Cloud,
  BrainCircuit,
  Palette,
  ShieldCheck,
  Search,
  ShoppingCart,
  Layers,
  Globe,
  Server,
  Cpu,
  Terminal,
  Database,
  Zap,
  Box,
  Boxes,
  Shield,
  GitBranch,
  Layout,
  BookOpen,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/services-data";
import { prisma } from "@/lib/prisma";
import { safeDb } from "@/lib/safe-db";
import {
  ServicePreviewCard,
  type ServicePreviewItem,
} from "./service-preview-card";
import shared from "../studio.module.css";
import styles from "./services-preview.module.css";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Cloud,
  BrainCircuit,
  Palette,
  ShieldCheck,
  Search,
  ShoppingCart,
  Layers,
  Globe,
  Server,
  Cpu,
  Terminal,
  Database,
  Zap,
  Box,
  Boxes,
  Shield,
  GitBranch,
  Layout,
  BookOpen,
  Sparkles,
};

function resolveServiceIcon(icon: string | LucideIcon | undefined): LucideIcon {
  if (typeof icon === "function") return icon;
  if (typeof icon === "string" && iconMap[icon]) return iconMap[icon];
  return Code2;
}

export async function ServicesPreview() {
  const fallbackItems: ServicePreviewItem[] = services.map((item) => ({
    slug: item.slug,
    title: item.title,
    icon: item.icon,
    description: item.description,
    deliverables: item.deliverables,
  }));

  const preview = await safeDb<ServicePreviewItem[]>(async () => {
    const data = await prisma.service.findMany({
      where: { active: true },
      orderBy: { order: "asc" },
    });
    if (!data || data.length === 0) {
      return fallbackItems;
    }
    return data.map((item) => ({
      slug: item.slug,
      title: item.title,
      icon: resolveServiceIcon(item.icon),
      description: item.description,
      deliverables: item.deliverables,
    }));
  }, fallbackItems);

  return (
    <section
      className={styles.section}
      id="keahlian-studio"
      aria-labelledby="services-preview-heading"
    >
      <div className={shared.container}>
        <FadeUp className={styles.header}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">01</span>
              Keahlian studio
            </p>
            <h2 id="services-preview-heading" className={styles.heading}>
              Enam Jalur Layanan, <span>Satu Standar Rekayasa.</span>
            </h2>
          </div>
          <div className={styles.overview}>
            <p className={styles.description}>
              Setiap layanan dirancang seperti sprint produk: terukur
              cakupannya, jelas timeline pengerjaannya, dan rapi serah
              terimanya.
            </p>
          </div>
        </FadeUp>

        <StaggerContainer className={styles.serviceGrid}>
          {preview.map((service, index) => (
            <StaggerItem key={service.slug} className="h-full min-w-0">
              <ServicePreviewCard
                service={service}
                index={index}
                featured={index === 0}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
