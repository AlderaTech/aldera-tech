import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";
import {
  defaultPricingPlans,
  defaultSiteSettings,
  SITE_SETTING_ID,
} from "../lib/public-settings";

async function main() {
  console.log("🌱 Seeding database…");

  const defaultPassword = "password";
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  // Disable legacy seeded users without deleting their related records.
  await prisma.user.updateMany({
    where: {
      email: {
        in: [
          "budi@example.com",
          "admin@solvo.tech",
          "dev@solvo.tech",
          "siti@example.com",
        ],
      },
    },
    data: { isActive: false, securityVersion: { increment: 1 } },
  });

  // ----------------------------------------------------------------
  // 1. Staff Users (ADMIN & DEVELOPER)
  // ----------------------------------------------------------------
  const staffGading = await prisma.user.upsert({
    where: { email: "gading@gmail.com" },
    update: {
      name: "Alfian Gading Saputra",
      phone: "0895363116378",
      roles: ["ADMIN", "DEVELOPER"],
      phoneVerified: new Date(),
    },
    create: {
      email: "gading@gmail.com",
      name: "Alfian Gading Saputra",
      phone: "0895363116378",
      roles: ["ADMIN", "DEVELOPER"],
      password: hashedPassword,
      mustChangePassword: true,
      isActive: true,
      emailVerified: new Date(),
      phoneVerified: new Date(),
    },
  });

  await prisma.user.upsert({
    where: { email: "dery@gmail.com" },
    update: {
      name: "Dery Wahyu Perdana",
      phone: "082377341268",
      roles: ["ADMIN", "DEVELOPER"],
      phoneVerified: new Date(),
    },
    create: {
      email: "dery@gmail.com",
      name: "Dery Wahyu Perdana",
      phone: "082377341268",
      roles: ["ADMIN", "DEVELOPER"],
      password: hashedPassword,
      mustChangePassword: true,
      isActive: true,
      emailVerified: new Date(),
      phoneVerified: new Date(),
    },
  });

  await prisma.user.upsert({
    where: { email: "rafli@gmail.com" },
    update: {
      name: "Rafli Maulana",
      phone: "085367271303",
      roles: ["ADMIN", "DEVELOPER"],
      phoneVerified: new Date(),
    },
    create: {
      email: "rafli@gmail.com",
      name: "Rafli Maulana",
      phone: "085367271303",
      roles: ["ADMIN", "DEVELOPER"],
      password: hashedPassword,
      mustChangePassword: true,
      isActive: true,
      emailVerified: new Date(),
      phoneVerified: new Date(),
    },
  });

  // ----------------------------------------------------------------
  // 2. Client Users (CLIENT)
  // ----------------------------------------------------------------
  const clientGading = await prisma.user.upsert({
    where: { email: "gading-client@gmail.com" },
    update: {
      name: "Gading",
      phone: "0895363116378",
      roles: ["CLIENT"],
      phoneVerified: new Date(),
    },
    create: {
      email: "gading-client@gmail.com",
      name: "Gading",
      phone: "0895363116378",
      roles: ["CLIENT"],
      password: hashedPassword,
      mustChangePassword: true,
      isActive: true,
      emailVerified: new Date(),
      phoneVerified: new Date(),
    },
  });

  const clientDery = await prisma.user.upsert({
    where: { email: "dery-client@gmail.com" },
    update: {
      name: "Dery",
      phone: "082377341268",
      roles: ["CLIENT"],
      phoneVerified: new Date(),
    },
    create: {
      email: "dery-client@gmail.com",
      name: "Dery",
      phone: "082377341268",
      roles: ["CLIENT"],
      password: hashedPassword,
      mustChangePassword: true,
      isActive: true,
      emailVerified: new Date(),
      phoneVerified: new Date(),
    },
  });

  const clientRafli = await prisma.user.upsert({
    where: { email: "rafli-client@gmail.com" },
    update: {
      name: "Rafli",
      phone: "085367271303",
      roles: ["CLIENT"],
      phoneVerified: new Date(),
    },
    create: {
      email: "rafli-client@gmail.com",
      name: "Rafli",
      phone: "085367271303",
      roles: ["CLIENT"],
      password: hashedPassword,
      mustChangePassword: true,
      isActive: true,
      emailVerified: new Date(),
      phoneVerified: new Date(),
    },
  });

  const admin = staffGading;
  const client1 = clientGading;
  const client2 = clientDery;
  const client3 = clientRafli;

  console.log("✔ Users seeded");

  // ----------------------------------------------------------------
  // Public website settings + pricing
  // ----------------------------------------------------------------
  await prisma.siteSetting.upsert({
    where: { id: SITE_SETTING_ID },
    update: {
      brandName: defaultSiteSettings.brandName,
      footerDescription: defaultSiteSettings.footerDescription,
      email: defaultSiteSettings.email,
      phone: defaultSiteSettings.phone,
      address: defaultSiteSettings.address,
      mapsUrl: defaultSiteSettings.mapsUrl,
      operatingHours: "Senin - Jumat, 09:00 - 18:00 WIB",
      responseTime: "< 2 jam",
      githubUrl: "https://github.com/AlderaTech",
      linkedinUrl: null,
      instagramUrl: "https://www.instagram.com/aldera.tech/",
      threadsUrl: "https://www.threads.com/@aldera.tech",
      twitterUrl: null,
      youtubeUrl: null,
      tiktokUrl: "https://www.tiktok.com/@aldera.tech",
      facebookUrl: null,
      discordUrl: null,
      seoTitle: defaultSiteSettings.seoTitle,
      seoDescription: defaultSiteSettings.seoDescription,
    },
    create: {
      id: SITE_SETTING_ID,
      brandName: defaultSiteSettings.brandName,
      footerDescription: defaultSiteSettings.footerDescription,
      email: defaultSiteSettings.email,
      phone: defaultSiteSettings.phone,
      address: defaultSiteSettings.address,
      mapsUrl: defaultSiteSettings.mapsUrl,
      operatingHours: "Senin - Jumat, 09:00 - 18:00 WIB",
      responseTime: "< 2 jam",
      githubUrl: "https://github.com/AlderaTech",
      linkedinUrl: null,
      instagramUrl: "https://www.instagram.com/aldera.tech/",
      threadsUrl: "https://www.threads.com/@aldera.tech",
      twitterUrl: null,
      youtubeUrl: null,
      tiktokUrl: "https://www.tiktok.com/@aldera.tech",
      facebookUrl: null,
      discordUrl: null,
      seoTitle: defaultSiteSettings.seoTitle,
      seoDescription: defaultSiteSettings.seoDescription,
    },
  });

  for (const plan of defaultPricingPlans) {
    const saved = await prisma.pricingPlan.upsert({
      where: { slug: plan.slug },
      update: {},
      create: {
        slug: plan.slug,
        name: plan.name,
        tagline: plan.tagline,
        priceFrom: plan.priceFrom,
        featured: plan.featured,
        ctaLabel: plan.ctaLabel,
        ctaHref: plan.ctaHref,
        order: plan.order,
      },
      select: { id: true },
    });
    const featureCount = await prisma.pricingPlanFeature.count({
      where: { planId: saved.id },
    });
    if (featureCount === 0) {
      await prisma.pricingPlanFeature.createMany({
        data: plan.features.map((feature) => ({
          planId: saved.id,
          text: feature.text,
          included: feature.included,
          order: feature.order,
        })),
      });
    }
  }

  // ----------------------------------------------------------------
  // Tech Tools (Categorized by Frontend, Backend, Mobile, Cloud & DevOps, UI/UX, AI/LLM)
  // ----------------------------------------------------------------
  await prisma.techTool.deleteMany();
  await prisma.techTool.createMany({
    data: [
      // Frontend
      {
        name: "Next.js",
        category: "Frontend",
        icon: "Globe",
        order: 1,
        active: true,
      },
      {
        name: "React",
        category: "Frontend",
        icon: "Code2",
        order: 2,
        active: true,
      },
      {
        name: "TypeScript",
        category: "Frontend",
        icon: "FileCode",
        order: 3,
        active: true,
      },
      {
        name: "Tailwind CSS",
        category: "Frontend",
        icon: "Palette",
        order: 4,
        active: true,
      },
      {
        name: "Vue.js",
        category: "Frontend",
        icon: "Layers",
        order: 5,
        active: true,
      },

      // Backend
      {
        name: "Node.js",
        category: "Backend",
        icon: "Server",
        order: 1,
        active: true,
      },
      { name: "Go", category: "Backend", icon: "Cpu", order: 2, active: true },
      {
        name: "Python",
        category: "Backend",
        icon: "Terminal",
        order: 3,
        active: true,
      },
      {
        name: "PostgreSQL",
        category: "Backend",
        icon: "Database",
        order: 4,
        active: true,
      },
      {
        name: "Redis",
        category: "Backend",
        icon: "Zap",
        order: 5,
        active: true,
      },
      {
        name: "Prisma",
        category: "Backend",
        icon: "Layers",
        order: 6,
        active: true,
      },

      // Mobile
      {
        name: "React Native",
        category: "Mobile",
        icon: "Smartphone",
        order: 1,
        active: true,
      },
      {
        name: "Flutter",
        category: "Mobile",
        icon: "Smartphone",
        order: 2,
        active: true,
      },
      {
        name: "Swift (iOS)",
        category: "Mobile",
        icon: "Smartphone",
        order: 3,
        active: true,
      },
      {
        name: "Kotlin (Android)",
        category: "Mobile",
        icon: "Smartphone",
        order: 4,
        active: true,
      },

      // Cloud & DevOps
      {
        name: "Docker",
        category: "Cloud & DevOps",
        icon: "Box",
        order: 1,
        active: true,
      },
      {
        name: "Kubernetes",
        category: "Cloud & DevOps",
        icon: "Boxes",
        order: 2,
        active: true,
      },
      {
        name: "AWS",
        category: "Cloud & DevOps",
        icon: "Cloud",
        order: 3,
        active: true,
      },
      {
        name: "Cloudflare",
        category: "Cloud & DevOps",
        icon: "Shield",
        order: 4,
        active: true,
      },
      {
        name: "GitHub Actions",
        category: "Cloud & DevOps",
        icon: "GitBranch",
        order: 5,
        active: true,
      },

      // UI/UX
      {
        name: "Figma",
        category: "UI/UX",
        icon: "Palette",
        order: 1,
        active: true,
      },
      {
        name: "Framer",
        category: "UI/UX",
        icon: "Layout",
        order: 2,
        active: true,
      },
      {
        name: "Storybook",
        category: "UI/UX",
        icon: "BookOpen",
        order: 3,
        active: true,
      },

      // AI/LLM
      {
        name: "OpenAI",
        category: "AI/LLM",
        icon: "BrainCircuit",
        order: 1,
        active: true,
      },
      {
        name: "Anthropic",
        category: "AI/LLM",
        icon: "Sparkles",
        order: 2,
        active: true,
      },
      {
        name: "DeepSeek",
        category: "AI/LLM",
        icon: "Zap",
        order: 3,
        active: true,
      },
      {
        name: "LangChain",
        category: "AI/LLM",
        icon: "Layers",
        order: 4,
        active: true,
      },
      {
        name: "Hugging Face",
        category: "AI/LLM",
        icon: "Cpu",
        order: 5,
        active: true,
      },
    ],
  });
  console.log("✔ Tech tools seeded");

  // ----------------------------------------------------------------
  // Engineering Services (6 Core Services)
  // ----------------------------------------------------------------
  await prisma.service.deleteMany();
  await prisma.service.createMany({
    data: [
      {
        slug: "web-application-engineering",
        title: "Web Application Engineering",
        icon: "Code2",
        summary:
          "Pengembangan web application skala enterprise yang performan, aman, dan siap scale.",
        description:
          "Mulai dari SaaS modern, portal korporat, hingga platform interaktif berlatensi rendah. Dibangun dengan Next.js, React, TypeScript, dan arsitektur microservices atau serverless yang scalable.",
        deliverables: [
          "Arsitektur frontend performa tinggi (Next.js / TypeScript)",
          "Core Web Vitals hijau & optimasi SEO teknis mendalam",
          "REST & GraphQL API terstandarisasi, aman, dan terdokumentasi",
          "Desain responsif lintas perangkat dan browser modern",
          "Automated CI/CD pipeline dan containerization Docker",
        ],
        order: 1,
        active: true,
      },
      {
        slug: "mobile-app-development",
        title: "Mobile App Development",
        icon: "Smartphone",
        summary:
          "Aplikasi mobile iOS & Android berperforma native dengan siklus rilis gesit.",
        description:
          "Solusi mobile komprehensif menggunakan React Native dan Flutter. Menghadirkan performa mulus, integrasi hardware (kamera, bluetooth, GPS), serta offline-first synchronization.",
        deliverables: [
          "Aplikasi iOS dan Android dari basis kode yang teruji dan efisien",
          "Offline-first architecture & sinkronisasi data background andal",
          "Integrasi push notification, payment gateway, & autentikasi biometrik",
          "Publikasi & kepatuhan rilis App Store dan Google Play Store",
          "Crash analytics, logging terdistribusi, dan pemantauan performa",
        ],
        order: 2,
        active: true,
      },
      {
        slug: "enterprise-cloud-devops",
        title: "Enterprise Cloud & DevOps",
        icon: "Cloud",
        summary:
          "Infrastruktur cloud berstandar tinggi, otomatisasi deployment, dan ketahanan sistem 99.9%.",
        description:
          "Perancangan arsitektur multi-cloud di AWS, GCP, atau Bare-Metal dengan prinsip Infrastructure as Code (Terraform), Kubernetes cluster orchestration, dan observabilitas menyeluruh.",
        deliverables: [
          "Infrastructure as Code menggunakan Terraform & Ansible",
          "Kubernetes container orchestration & auto-scaling cerdas",
          "Continuous Integration / Continuous Deployment (CI/CD) pipelines",
          "Monitoring 24/7, alert tracing, dan automated backup berkala",
          "Security hardening, audit kepatuhan, dan strategi disaster recovery",
        ],
        order: 3,
        active: true,
      },
      {
        slug: "ai-machine-learning-solutions",
        title: "AI & Machine Learning Solutions",
        icon: "BrainCircuit",
        summary:
          "Integrasi LLM aggregator, autonomous agents, dan pipeline machine learning terapan.",
        description:
          "Mengembangkan kapabilitas AI generatif ke dalam alur kerja bisnis: enterprise RAG (Retrieval-Augmented Generation), fine-tuned domain models, AI API relays berkinerja tinggi, dan bot cerdas multi-channel.",
        deliverables: [
          "Integrasi multi-LLM (OpenAI, Anthropic Claude, DeepSeek, Local Models)",
          "Retrieval-Augmented Generation (RAG) dengan vector database",
          "High-throughput AI Relay Proxy dengan balance & quota ledger transparan",
          "Omnichannel conversational bots (Telegram, WhatsApp, Web Playground)",
          "Evaluasi akurasi prompt, guardrails mitigasi halusinasi, & audit logs",
        ],
        order: 4,
        active: true,
      },
      {
        slug: "ui-ux-product-design",
        title: "UI/UX & Product Design",
        icon: "Palette",
        summary:
          "Riset pengguna, prototipe interaktif, dan design system yang berorientasi konversi bisnis.",
        description:
          "Merancang antarmuka produk digital intuitif yang menyatukan estetika modern dan kemudahan navigasi. Kami membangun design system lengkap di Figma yang siap diterjemahkan ke komponen kode.",
        deliverables: [
          "User journey mapping, wireframing, & interactive high-fidelity prototyping",
          "Comprehensive design system & UI component library terstandar",
          "Usability testing dan feedback validation dengan calon pengguna nyata",
          "Spesifikasi design handoff lengkap untuk kemudahan tim engineering",
          "Audit aksesibilitas (WCAG 2.1) & responsivitas layar menyeluruh",
        ],
        order: 5,
        active: true,
      },
      {
        slug: "maintenance-quality-engineering",
        title: "Maintenance & Quality Engineering",
        icon: "ShieldCheck",
        summary:
          "Audit kode, pemeliharaan berkelanjutan, pengujian otomatis, dan mitigasi downtime.",
        description:
          "Menjaga stabilitas dan keamanan aplikasi produksi dengan uji regresi berkala, automated unit & E2E testing, patching celah keamanan, optimasi query database, dan SLA tanggap cepat.",
        deliverables: [
          "Automated test coverage komprehensif (Unit, Integration, dan E2E)",
          "Audit keamanan berkala & dependency vulnerability patching",
          "Optimasi performa query database & indexing PostgreSQL mendalam",
          "Pemeliharaan server berkala dengan jaminan Service Level Agreement (SLA)",
          "Laporan kesehatan sistem berkala dan rekomendasi roadmap teknologi",
        ],
        order: 6,
        active: true,
      },
    ],
  });
  console.log("✔ Services seeded");

  console.log("✔ Public settings and pricing seeded");

  // ----------------------------------------------------------------
  // Projects + Milestones + Activity Logs
  await prisma.activityLog.deleteMany();
  await prisma.task.deleteMany();
  await prisma.milestone.deleteMany();
  await prisma.invoiceItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.project.deleteMany();

  const project1 = await prisma.project.create({
    data: {
      title: "Website E-Commerce Kopi Kenangan",
      description:
        "Platform e-commerce lengkap untuk Kopi Kenangan Nusantara dengan integrasi pembayaran, manajemen inventory, dan dashboard admin.",
      status: "IN_PROGRESS",
      progress: 65,
      clientId: client1.id,
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      budget: "25000000",
      milestones: {
        create: [
          {
            title: "Discovery & Wireframing",
            description: "Riset kebutuhan, persona, dan wireframe awal.",
            status: "COMPLETED",
            order: 1,
            dueDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
            completedAt: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000),
          },
          {
            title: "UI/UX Design",
            description:
              "Desain high-fidelity di Figma, siap untuk development.",
            status: "COMPLETED",
            order: 2,
            dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
            completedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Frontend Development",
            description: "Implementasi halaman storefront dan product detail.",
            status: "IN_PROGRESS",
            order: 3,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Backend + Payment",
            description: "API, integrasi Midtrans, dan order management.",
            status: "PENDING",
            order: 4,
            dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
          },
          {
            title: "QA & Launch",
            description: "Testing, staging, deployment produksi.",
            status: "PENDING",
            order: 5,
            dueDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
          },
        ],
      },
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: "Mobile App Batik Nusantara",
      description:
        "Aplikasi mobile iOS & Android untuk showcase dan penjualan batik dengan fitur AR preview.",
      status: "PENDING",
      progress: 10,
      clientId: client2.id,
      deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      budget: "45000000",
      milestones: {
        create: [
          {
            title: "Riset & Prototype",
            description: "Riset user, prototype interaktif, validasi konsep.",
            status: "IN_PROGRESS",
            order: 1,
            dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Desain Visual",
            status: "PENDING",
            order: 2,
            dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Development",
            status: "PENDING",
            order: 3,
            dueDate: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000),
          },
        ],
      },
    },
  });

  const project3 = await prisma.project.create({
    data: {
      title: "SaaS Dashboard & Analytics ERP",
      description:
        "Platform dashboard analitik dan manajemen operasional multi-cabang terintegrasi dengan laporan real-time dan export PDF otomatis.",
      status: "IN_PROGRESS",
      progress: 75,
      clientId: client3.id,
      deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      budget: "38500000",
      milestones: {
        create: [
          {
            title: "Discovery & Perancangan Arsitektur",
            description:
              "Riset kebutuhan, spesifikasi teknis, skema database, dan diagram arsitektur sistem.",
            status: "COMPLETED",
            order: 1,
            dueDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            completedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Desain UI/UX & Design System",
            description:
              "Wireframing, prototyping di Figma, design system, dan usability testing antarmuka.",
            status: "COMPLETED",
            order: 2,
            dueDate: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000),
            completedAt: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Frontend & Integrasi Dashboard Analytics",
            description:
              "Implementasi chart visualisasi data real-time, filter tanggal, dan komponen interaktif.",
            status: "COMPLETED",
            order: 3,
            dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            completedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Integrasi Pembayaran & Export Laporan PDF",
            description:
              "Payment gateway otomatis, background processing penjadwalan, dan generator PDF laporan bulanan.",
            status: "IN_PROGRESS",
            order: 4,
            dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
          },
          {
            title: "Uji Keamanan & Peluncuran Produksi",
            description:
              "Security audit, stress test performa tinggi, staging deployment, dan migrasi DNS produksi.",
            status: "PENDING",
            order: 5,
            dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
          },
        ],
      },
    },
  });

  // Activity logs for project1 and project3
  await prisma.activityLog.createMany({
    data: [
      {
        projectId: project1.id,
        userId: admin.id,
        action: "PROJECT_CREATED",
        description: "Proyek dibuat dan client di-assign.",
      },
      {
        projectId: project1.id,
        userId: admin.id,
        action: "MILESTONE_COMPLETED",
        description: "Milestone 'Discovery & Wireframing' selesai.",
      },
      {
        projectId: project1.id,
        userId: admin.id,
        action: "MILESTONE_COMPLETED",
        description: "Milestone 'UI/UX Design' selesai.",
      },
      {
        projectId: project1.id,
        userId: admin.id,
        action: "PROGRESS_UPDATED",
        description: "Progress diperbarui menjadi 65%.",
      },
      {
        projectId: project1.id,
        userId: admin.id,
        action: "NOTE_ADDED",
        description:
          "Integrasi Midtrans terkonfirmasi, menunggu approval API key.",
      },
      {
        projectId: project3.id,
        userId: admin.id,
        action: "PROJECT_CREATED",
        description: "Proyek dibuat dan client di-assign.",
      },
      {
        projectId: project3.id,
        userId: admin.id,
        action: "MILESTONE_COMPLETED",
        description:
          "Milestone 'Discovery & Perancangan Arsitektur' berhasil diselesaikan.",
      },
      {
        projectId: project3.id,
        userId: admin.id,
        action: "MILESTONE_COMPLETED",
        description:
          "Milestone 'Desain UI/UX & Design System' disetujui oleh client.",
      },
      {
        projectId: project3.id,
        userId: admin.id,
        action: "MILESTONE_COMPLETED",
        description:
          "Milestone 'Frontend & Integrasi Dashboard Analytics' selesai dikembangkan.",
      },
      {
        projectId: project3.id,
        userId: admin.id,
        action: "PROGRESS_UPDATED",
        description:
          "Progress proyek diperbarui menjadi 75% sesuai pencapaian sprint 3.",
      },
    ],
  });

  console.log("✔ Projects + milestones + activity logs seeded");

  // ----------------------------------------------------------------
  // Blog Categories + Posts
  // ----------------------------------------------------------------
  const catDev = await prisma.blogCategory.upsert({
    where: { slug: "development" },
    update: {},
    create: {
      slug: "development",
      name: "Development",
      description: "Tips pengembangan.",
    },
  });
  const catDesign = await prisma.blogCategory.upsert({
    where: { slug: "design" },
    update: {},
    create: {
      slug: "design",
      name: "Design",
      description: "UI/UX dan design system.",
    },
  });
  const catBiz = await prisma.blogCategory.upsert({
    where: { slug: "business" },
    update: {},
    create: {
      slug: "business",
      name: "Business",
      description: "Strategi digital untuk bisnis.",
    },
  });

  const blogSeeds = [
    {
      slug: "kenapa-bisnis-anda-butuh-website-modern",
      title: "Kenapa Bisnis Anda Butuh Website Modern di 2026",
      excerpt:
        "Website modern bukan sekadar etalase digital. Pelajari bagaimana website membangun kepercayaan, menarik prospek, dan mendukung proses bisnis secara terukur.",
      content: `
        <p>Calon pelanggan sering mengenal sebuah bisnis lewat pencarian, rekomendasi, atau media sosial sebelum menghubungi timnya. Di momen itu, mereka ingin memastikan siapa Anda, apa yang ditawarkan, dan bagaimana cara memulai. Website yang dirancang dengan tujuan jelas dapat menjawab pertanyaan tersebut kapan saja, sekaligus mengarahkan pengunjung menuju langkah berikutnya.</p>

        <h2>Website adalah kanal yang Anda kendalikan</h2>
        <p>Media sosial berguna untuk menjangkau audiens, tetapi jangkauan dan formatnya mengikuti aturan platform. Website memberi bisnis ruang yang lebih konsisten untuk menjelaskan layanan, menampilkan portofolio, menerbitkan panduan, serta mengumpulkan permintaan penawaran. Kanal-kanal itu dapat saling mendukung: konten sosial menarik perhatian, sementara website memberi konteks dan membantu pengunjung mengambil keputusan.</p>
        <p>Artinya, website bukan otomatis menjadi mesin penjualan hanya karena sudah online. Hasilnya bergantung pada kecocokan antara kebutuhan pelanggan, informasi yang disediakan, dan tindakan yang diminta dari mereka.</p>

        <h2>Mulai dari pekerjaan yang harus diselesaikan</h2>
        <p>Sebelum memilih desain atau teknologi, tentukan hasil utama yang diharapkan. Apakah website perlu menghasilkan prospek, menjual produk, menerima reservasi, menjelaskan layanan yang kompleks, atau membantu pelanggan yang sudah ada? Tujuan ini membantu menentukan struktur halaman dan fitur yang benar-benar dibutuhkan.</p>
        <ul>
          <li><strong>Kenali pengunjung utama.</strong> Catat pertanyaan, kekhawatiran, dan informasi yang mereka perlukan sebelum menghubungi bisnis Anda.</li>
          <li><strong>Susun jalur yang sederhana.</strong> Buat pengunjung mudah memahami penawaran, bukti kerja, harga atau proses, lalu cara menghubungi Anda.</li>
          <li><strong>Pilih satu tindakan utama.</strong> Gunakan ajakan yang jelas seperti meminta konsultasi, melihat katalog, atau membuat akun.</li>
        </ul>

        <h2>Pengalaman yang baik harus terasa cepat dan mudah</h2>
        <p>Banyak kunjungan berasal dari ponsel dan koneksi yang beragam. Karena itu, halaman perlu terbaca tanpa zoom, tombolnya nyaman disentuh, gambar tidak memperlambat pemuatan, dan formulir meminta informasi secukupnya. Navigasi yang konsisten juga mengurangi kebingungan saat pengunjung berpindah dari satu halaman ke halaman lain.</p>
        <p>Aksesibilitas termasuk dalam kualitas dasar tersebut. Kontras teks, ukuran huruf, label formulir, fokus keyboard, dan deskripsi gambar membantu lebih banyak orang menggunakan website dengan nyaman. Praktik ini juga membuat antarmuka lebih jelas bagi semua pengunjung.</p>

        <h2>Bangun kepercayaan dengan bukti yang relevan</h2>
        <p>Pernyataan promosi saja sulit membantu pelanggan menilai risiko. Tampilkan contoh pekerjaan, studi kasus, proses kerja, testimoni yang dapat dipertanggungjawabkan, serta informasi kontak yang aktif. Jelaskan batas layanan dan apa yang akan terjadi setelah formulir dikirim. Detail ini membuat pengalaman terasa transparan sebelum percakapan dimulai.</p>
        <p>Untuk bisnis yang menerima transaksi atau data pelanggan, keamanan dan privasi harus ikut direncanakan. Batasi data yang dikumpulkan, gunakan koneksi aman, atur hak akses, dan siapkan prosedur untuk memperbarui maupun mencadangkan sistem.</p>

        <h2>Hubungkan website dengan proses operasional</h2>
        <p>Nilai website dapat meningkat ketika informasi dari formulir mengalir ke alat yang memang digunakan tim, misalnya CRM, sistem tiket, inventori, atau layanan pembayaran. Integrasi mengurangi entri data berulang dan membantu permintaan pelanggan ditindaklanjuti. Namun, setiap integrasi menambah biaya dan kebutuhan perawatan, jadi pilih berdasarkan masalah nyata, bukan sekadar daftar fitur.</p>

        <h2>Ukur hasilnya, lalu perbaiki</h2>
        <p>Tetapkan ukuran yang terkait dengan tujuan bisnis: jumlah prospek berkualitas, tingkat penyelesaian pembelian, permintaan demo, atau waktu yang dibutuhkan untuk merespons pelanggan. Pantau perjalanan dari sumber kunjungan hingga tindakan yang selesai. Jika banyak pengunjung berhenti pada langkah tertentu, gunakan data itu untuk menguji perubahan pada konten, navigasi, atau formulir.</p>
        <p>Performa teknis dan kemudahan penggunaan juga perlu diperiksa secara berkala. Gambar baru, perubahan katalog, dan skrip pihak ketiga dapat memperlambat halaman. Pembaruan rutin menjaga konten tetap akurat serta membantu tim mengetahui masalah sebelum berdampak luas.</p>

        <h2>Mulai secukupnya dan kembangkan berdasarkan kebutuhan</h2>
        <p>Website yang efektif tidak harus memuat semua kemungkinan fitur sejak hari pertama. Mulailah dengan halaman, konten, dan alur utama yang paling mendukung tujuan bisnis. Setelah digunakan oleh pelanggan, prioritaskan perbaikan berdasarkan pertanyaan yang berulang dan data penggunaan. Pendekatan bertahap membantu investasi tetap fokus dan mengurangi pekerjaan ulang.</p>
        <p>Website modern adalah bagian dari layanan dan operasi bisnis, bukan proyek desain yang selesai saat diluncurkan. Ketika informasi jelas, pengalaman nyaman, dan proses di belakangnya siap menindaklanjuti, website dapat menjadi fondasi pertumbuhan yang lebih terukur.</p>
      `,
      categoryId: catBiz.id,
      featuredImage: "/images/blog/website-strategy-business-owner.webp",
      published: true,
    },
    {
      slug: "next-js-16-apa-yang-baru",
      title: "Next.js 16: Apa yang Baru dan Kenapa Penting?",
      excerpt:
        "Next.js 16 menstabilkan Turbopack, mengubah middleware menjadi proxy, dan menuntaskan migrasi API request asinkron. Ini ringkasan perubahan dan cara menilainya saat upgrade.",
      content: `
        <p>Next.js 16 membawa perubahan pada cara aplikasi dikembangkan, dirutekan, dan di-cache. Sebagian perubahan memperbaiki alur kerja, sebagian lain memerlukan migrasi kode. Memahami batas masing-masing fitur membantu tim menghindari anggapan bahwa setiap aplikasi otomatis menjadi lebih cepat atau aman hanya dengan mengganti versi.</p>

        <h2>Turbopack menjadi bundler default</h2>
        <p>Turbopack kini stabil dan digunakan secara default oleh <code>next dev</code> dan <code>next build</code>. Tim tidak perlu lagi menambahkan flag khusus untuk memilihnya. Proyek dapat merasakan proses development yang lebih responsif, tetapi hasil aktual tetap bergantung pada ukuran aplikasi, plugin, konfigurasi, dan karakteristik build.</p>
        <p>Periksa konfigurasi kustom sebelum upgrade. Jika proyek memiliki konfigurasi Webpack, build dengan Turbopack dapat meminta penyesuaian. Dokumentasi menyediakan opsi untuk memigrasikan konfigurasi atau sementara memilih Webpack dengan flag <code>--webpack</code>.</p>

        <h2>Middleware berganti nama menjadi Proxy</h2>
        <p>Konvensi file <code>middleware.ts</code> bergeser ke <code>proxy.ts</code>, termasuk perubahan nama fungsi ekspor yang disarankan. Tujuannya memperjelas peran kode yang berjalan di batas jaringan untuk memeriksa atau mengubah request sebelum diteruskan. Pada Next.js 16, Proxy berjalan di runtime Node.js.</p>
        <p>Proxy cocok untuk pemeriksaan awal, redirect, rewrite, dan pengaturan header. Jangan menjadikannya satu-satunya lapisan otorisasi. Validasi izin tetap harus dilakukan dekat dengan data dan operasi yang dilindungi, misalnya di Server Actions, route handlers, atau fungsi akses database. Dengan begitu, request yang melewati jalur lain tetap diperiksa.</p>

        <h2>API request harus diakses secara asinkron</h2>
        <p>Next.js 15 memperkenalkan API request asinkron dengan masa transisi kompatibilitas. Pada versi 16, akses sinkron yang lama sudah dihapus. Ini berlaku untuk <code>cookies()</code>, <code>headers()</code>, <code>draftMode()</code>, serta <code>params</code> dan <code>searchParams</code> di lokasi yang mendukungnya.</p>
        <p>Audit komponen, layout, halaman, dan route handler untuk menemukan pemanggilan yang belum menggunakan <code>await</code>. Perubahan ini membuat ketergantungan pada data request lebih jelas dan perlu diperhitungkan ketika menyusun pemuatan data.</p>
        <pre><code>const { slug } = await params;
const cookieStore = await cookies();
const requestHeaders = await headers();</code></pre>

        <h2>Cache Components memberi pilihan caching yang lebih eksplisit</h2>
        <p>Next.js 16 memperkenalkan model Cache Components yang dapat diaktifkan melalui konfigurasi <code>cacheComponents</code>. Model ini menggabungkan bagian halaman yang bisa dipra-render dengan bagian yang membutuhkan data saat request, serta menyediakan direktif <code>use cache</code> untuk menandai hasil yang ingin disimpan dan digunakan kembali.</p>
        <p>Caching bukan pengaturan yang sebaiknya diterapkan tanpa memahami umur data. Tentukan data mana yang aman dipakai ulang, kapan ia kedaluwarsa, dan bagaimana perubahan harus terlihat bagi pengguna. Untuk data personal atau transaksi, kebijakan cache harus ditinjau dengan hati-hati.</p>

        <h2>Prefetching dan navigasi ikut diperbarui</h2>
        <p>Router mengurangi unduhan layout yang sama ketika beberapa tautan berbagi struktur halaman, dan dapat melakukan prefetch secara bertahap sesuai kebutuhan. Perubahan ini ditujukan untuk membuat navigasi lebih efisien tanpa banyak perubahan kode aplikasi. Saat mengukur dampaknya, lihat ukuran data yang benar-benar diterima dan pengalaman pengguna, bukan hanya jumlah request jaringan.</p>

        <h2>Checklist upgrade yang praktis</h2>
        <ol>
          <li>Pastikan lingkungan memenuhi persyaratan versi, termasuk Node.js 20.9 atau lebih baru dan TypeScript 5.1 atau lebih baru.</li>
          <li>Jalankan codemod resmi, lalu tinjau perubahan yang dibuat secara manual.</li>
          <li>Ubah akses API request dan evaluasi penggunaan <code>middleware.ts</code>.</li>
          <li>Uji konfigurasi bundler, proses autentikasi, route dinamis, gambar, dan caching.</li>
          <li>Jalankan pemeriksaan tipe, lint, build, serta pengujian alur utama sebelum deploy.</li>
        </ol>
        <p>Upgrade yang baik dimulai dengan inventaris perubahan, bukan sekadar menaikkan nomor dependensi. Lakukan pada branch terpisah, catat masalah yang muncul, lalu ukur perubahan performa pada kondisi yang mendekati produksi.</p>

        <h2>Bacaan resmi</h2>
        <ul>
          <li><a href="https://nextjs.org/blog/next-16" target="_blank" rel="noopener noreferrer">Pengumuman Next.js 16</a></li>
          <li><a href="https://nextjs.org/docs/app/guides/upgrading/version-16" target="_blank" rel="noopener noreferrer">Panduan upgrade ke Next.js 16</a></li>
          <li><a href="https://nextjs.org/docs/app/getting-started/proxy" target="_blank" rel="noopener noreferrer">Panduan Proxy</a></li>
        </ul>
      `,
      categoryId: catDev.id,
      featuredImage: "/images/blog/nextjs-16-engineer-workspace.webp",
      published: true,
    },
    {
      slug: "micro-interactions-yang-meningkatkan-ux",
      title: "5 Micro-interactions yang Bikin UX Anda Menonjol",
      excerpt:
        "Micro-interaction membantu antarmuka merespons tindakan pengguna dengan jelas. Berikut lima pola praktis, cara merancangnya, dan batas agar animasi tetap membantu.",
      content: `
        <p>Produk digital terasa lebih mudah dipahami ketika antarmuka segera memberi tahu apa yang terjadi setelah seseorang melakukan tindakan. Tombol yang menunjukkan status proses, formulir yang menjelaskan kesalahan, atau transisi yang menandai perubahan keadaan dapat mengurangi keraguan. Respons kecil seperti ini sering disebut micro-interaction.</p>

        <h2>Mulai dari respons, bukan dari animasi</h2>
        <p>Micro-interaction bukan sekadar efek hover. Ia menghubungkan pemicu, aturan, respons antarmuka, dan hasil yang bisa dipahami pengguna. Pemicu dapat berupa klik, pengetikan, atau perubahan data. Responsnya bisa visual, berupa pesan singkat, atau kombinasi keduanya. Sebelum menambahkan gerakan, tanyakan informasi apa yang perlu diketahui pengguna pada momen itu.</p>

        <h2>1. Beri umpan balik langsung pada tombol</h2>
        <p>Perubahan warna, bayangan ringan, atau pergeseran kecil saat tombol ditekan membuat aksi terasa diterima. Saat pointer meninggalkan tombol, hover membantu menandakan bahwa elemen bisa dipilih. Pada perangkat sentuh, pastikan juga ada keadaan pressed yang jelas karena tidak ada hover.</p>
        <p>Gunakan animasi singkat dan tidak berlebihan. Tombol utama perlu tetap mudah dibaca dalam keadaan normal, hover, fokus keyboard, disabled, dan ditekan. Jangan mengandalkan warna saja untuk membedakan status.</p>

        <h2>2. Jelaskan kesalahan formulir di tempatnya</h2>
        <p>Validasi yang muncul setelah pengguna menekan tombol tanpa menunjuk kolom terkait membuat perbaikan terasa sulit. Tampilkan pesan dekat field, jelaskan cara memperbaiki kesalahan, dan pertahankan nilai yang sudah diketik. Untuk masalah yang baru bisa dipastikan server, tampilkan hasil setelah proses selesai, bukan menebak terlalu dini.</p>
        <p>Label dan pesan harus terbaca oleh teknologi bantu. Tandai field yang bermasalah secara semantik, pindahkan fokus dengan bijak pada error penting, dan sediakan ringkasan jika formulir panjang.</p>

        <h2>3. Tunjukkan status saat pekerjaan berlangsung</h2>
        <p>Ketika pengguna mengirim permintaan, menyimpan perubahan, atau mengunggah berkas, tombol dapat berganti menjadi status memproses dan mencegah pengiriman ganda. Untuk tugas singkat, indikator sederhana cukup. Untuk tugas yang memakan waktu, tampilkan progres jika durasinya bisa diukur atau jelaskan bahwa pekerjaan sedang berlangsung.</p>
        <p>Skeleton berguna saat struktur konten sudah diketahui tetapi datanya belum tersedia. Ia memberi gambaran bentuk halaman, tetapi tidak tepat untuk semua operasi. Gunakan pesan atau indikator yang sesuai dengan pekerjaan, dan sediakan pembatalan ketika proses memang bisa dihentikan.</p>

        <h2>4. Tandai perubahan keadaan dengan transisi</h2>
        <p>Menu yang terbuka, tab aktif, item yang dipilih, atau panel yang diperluas perlu memberi petunjuk visual yang konsisten. Transisi pendek dapat membantu pengguna mengikuti perubahan tanpa mengganggu pembacaan. Pastikan state yang sama bisa dicapai dengan keyboard dan ditandai melalui atribut aksesibilitas yang tepat.</p>
        <p>Efek gerak tidak boleh menjadi satu-satunya petunjuk. Sertakan label, ikon yang bermakna, batas, atau perubahan teks bila diperlukan. Hormati preferensi <code>prefers-reduced-motion</code> agar antarmuka dapat mengurangi gerakan bagi orang yang membutuhkannya.</p>

        <h2>5. Beri hasil yang jelas setelah aksi selesai</h2>
        <p>Pesan sukses membantu pengguna memastikan perubahan tersimpan, sedangkan empty state dapat menunjukkan cara memulai ketika belum ada data. Pesan error sebaiknya menyebut masalah yang terjadi dan langkah berikutnya, bukan hanya mengatakan bahwa sesuatu gagal. Untuk notifikasi yang menghilang otomatis, beri cukup waktu untuk membacanya dan jangan menutup informasi penting terlalu cepat.</p>

        <h2>Rancang dengan aturan yang konsisten</h2>
        <p>Buat daftar keadaan untuk setiap komponen penting: normal, hover, fokus, ditekan, memproses, berhasil, gagal, dan disabled jika relevan. Gunakan durasi, kurva gerak, warna, dan gaya pesan yang seragam di seluruh produk. Konsistensi membantu pengguna belajar sekali lalu memakai pola yang sama di tempat lain.</p>
        <p>Uji micro-interaction pada perangkat dan koneksi yang berbeda. Pastikan halaman tidak bergeser tanpa alasan, gerakan tidak memperlambat tindakan, dan status tetap jelas saat animasi dimatikan. Jika sebuah efek tidak membantu pengguna memahami atau menyelesaikan tugas, hilangkan efek tersebut.</p>

        <h2>Detail kecil harus mendukung tujuan pengguna</h2>
        <p>Micro-interaction yang baik membuat tindakan terasa terhubung dengan hasilnya. Ia tidak perlu mencuri perhatian atau membuat antarmuka selalu bergerak. Pilih beberapa momen penting, rancang respons yang berguna, lalu periksa apakah pengguna dapat menyelesaikan tugas dengan lebih yakin dan lebih sedikit kebingungan.</p>
      `,
      categoryId: catDesign.id,
      featuredImage: "/images/blog/micro-interactions-touch.webp",
      published: true,
    },
  ];

  for (const post of blogSeeds) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        featuredImage: post.featuredImage,
      },
      create: {
        ...post,
        authorId: admin.id,
        publishedAt: new Date(),
      },
    });
  }

  console.log("✔ Blog posts seeded");

  // ----------------------------------------------------------------
  // Testimonials
  // ----------------------------------------------------------------
  // Add initial homepage content only on an empty table so seed reruns
  // preserve testimonials curated by admins.
  const testimonialCount = await prisma.testimonial.count();
  if (testimonialCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          clientName: "Andi Wijaya",
          clientRole: "CEO, PT Finansial Nusantara",
          content:
            "Aldera Tech benar-benar mengerti visi bisnis kami. Dashboard dan arsitektur AI Relay yang mereka rancang memangkas latensi sistem hingga 40% dan membuat kontrol anggaran API menjadi sangat transparan.",
          rating: 5,
          published: true,
          order: 1,
        },
        {
          clientName: "Linda Kusuma",
          clientRole: "Head of Product, RetailGo",
          content:
            "Tim yang sangat profesional, responsif, dan terorganisir. Dari fase discovery hingga launching mobile app di App Store & Play Store, semuanya on time dan on budget.",
          rating: 5,
          published: true,
          order: 2,
        },
        {
          clientName: "Ridho Pratama",
          clientRole: "VP of Engineering, Logistics Pro",
          content:
            "Kualitas arsitektur cloud dan pipeline CI/CD yang dibangun Aldera Tech sangat solid. Downtime sistem kami terpangkas drastis dan skalabilitas traffic peak season aman terkendali.",
          rating: 5,
          published: true,
          order: 3,
        },
        {
          clientName: "Maya Lestari",
          clientRole: "Marketing Director, Kopi Kita",
          content:
            "Mereka bukan sekadar ngoding, melainkan partner strategis. Storefront baru kami meningkatkan conversion rate hingga 2.5x lipat dalam kurun waktu tiga bulan pertama.",
          rating: 5,
          published: true,
          order: 4,
        },
        {
          clientName: "Bambang Sudiro",
          clientRole: "CTO, Medika Digital Solusi",
          content:
            "Implementasi sistem keamanan data pasien dan audit trail sesuai standar kepatuhan regulasi diselesaikan dengan cermat dan tepat waktu. Kerja sama yang luar biasa.",
          rating: 5,
          published: true,
          order: 5,
        },
        {
          clientName: "Jessica Tan",
          clientRole: "Founder, EduKits EdTech",
          content:
            "Design system di Figma sangat konsisten dan langsung match dengan kode komponen frontend. Sangat mempercepat tim internal kami saat merilis modul pembelajaran baru.",
          rating: 5,
          published: true,
          order: 6,
        },
      ],
    });
  }

  console.log("✔ Testimonials seeded");

  // ----------------------------------------------------------------
  // Case Studies
  // ----------------------------------------------------------------
  const caseStudies = [
    {
      slug: "ruang-tenang-refleksi-mahasiswa",
      title: "Ruang Tenang: Platform Refleksi Diri Mahasiswa",
      client: "Ruang Tenang",
      industry: "Mental Wellness & Pendidikan",
      summary:
        "Platform refleksi diri yang menyatukan check-in suasana hati, jurnal, percakapan AI, latihan napas, musik relaksasi, dan dukungan komunitas.",
      challenge:
        "Ruang Tenang perlu menyatukan beragam aktivitas perawatan diri ke dalam pengalaman yang ringan dan mudah dijelajahi. Batas penggunaan juga perlu dijelaskan dengan lembut: platform ini mendukung refleksi diri dan bukan pengganti bantuan profesional.",
      solution:
        "Menyusun perjalanan dari pengenalan fitur hingga aktivitas refleksi harian. Pengunjung dapat menjelajahi check-in suasana hati, menulis jurnal, berbincang dengan pendamping AI, mengambil jeda lewat latihan napas atau musik, lalu melihat progres dan cerita komunitas.",
      result:
        "Satu platform publik kini memperkenalkan aktivitas refleksi, perjalanan bertahap, komunitas, dan bacaan dalam alur yang saling terhubung. Pengunjung dapat memahami pendekatannya sebelum memulai, termasuk penjelasan bahwa layanan ini bukan pengganti bantuan profesional.",
      featuredImage: "/images/portfolio/ruang-tenang.webp",
      projectUrl: "https://ruang-tenang.my.id/",
      techStack: ["Next.js", "AI Companion"],
      published: true,
      order: 1,
    },
    {
      slug: "guardian-lab-keamanan-digital",
      title: "Guardian Lab: Platform Analisis URL, QR, dan APK",
      client: "Guardian Lab",
      industry: "Cybersecurity & Edukasi Digital",
      summary:
        "Platform keamanan digital untuk meninjau pola tautan dan QR, memeriksa APK secara statis, serta membuka situs melalui browser terisolasi di server.",
      challenge:
        "Pengguna perlu memahami alasan sebuah tautan atau berkas patut diperiksa tanpa harus langsung membukanya di perangkat. Hasil analisis juga harus menyampaikan bukti dan batasannya agar indikator tidak disalahartikan sebagai jaminan keamanan.",
      solution:
        "Menyatukan pemeriksaan URL dan gambar QR, analisis statis APK, opsi browser sandbox terisolasi, serta Share Card untuk membagikan hasil yang sudah lengkap. Academy dan komunitas melengkapi alur dengan materi belajar dan contoh kasus.",
      result:
        "Pengunjung dapat melihat satu alur pemeriksaan dari input sampai langkah lanjutan, disertai penjelasan tentang bukti dan keterbatasan analisis. Situs membedakan indikator pola URL dari jaminan keamanan dan menjelaskan bahwa sandbox merupakan tindakan terpisah yang dipilih pengguna.",
      featuredImage: "/images/portfolio/guardian-lab.webp",
      projectUrl: "https://guardian-lab.alfian-gading.my.id/",
      techStack: ["Next.js", "AI URL Analysis", "Browser Sandbox"],
      published: true,
      order: 2,
    },
    {
      slug: "satu-platform-kolaborasi-mahasiswa",
      title: "SATU Platform: Kolaborasi Proyek dan Portofolio Mahasiswa",
      client: "SATU Platform",
      industry: "EdTech & Kolaborasi Mahasiswa",
      summary:
        "Platform kolaborasi mahasiswa untuk menemukan peran dalam proyek, bekerja bersama tim, memperoleh tinjauan kampus, dan menyusun portofolio dengan kendali privasi.",
      challenge:
        "Mahasiswa membutuhkan jalur untuk menemukan kesempatan berkontribusi dan menunjukkan hasil kerja, sementara kampus perlu meninjau bukti kontribusi. Karya dan percakapan tim juga tidak seharusnya otomatis terbuka untuk publik.",
      solution:
        "Membangun alur dari pencarian peran, pengajuan minat, kerja tim, dan pengajuan kontribusi untuk ditinjau hingga pengaturan jangkauan portofolio. Demo interaktif memakai data sintetis agar pengunjung dapat mencoba alurnya tanpa mengubah izin akun.",
      result:
        "Pengunjung dapat menelusuri simulasi dari rekomendasi proyek hingga kontribusi, tinjauan, dan pilihan berbagi karya. Situs menjelaskan bahwa bukti privat serta percakapan tim tidak ikut dipublikasikan, dan mahasiswa tetap mengendalikan jangkauan portofolionya.",
      featuredImage: "/images/portfolio/satu-platform.webp",
      projectUrl: "https://satu-platform.my.id/",
      techStack: ["PHP 8.5", "Inertia.js"],
      published: true,
      order: 3,
    },
    {
      slug: "ciks-coffee-point-of-sales",
      title: "CIKS Coffee: Point of Sales dan Operasional Kedai",
      client: "CIKS Coffee",
      industry: "Food & Beverage / Point of Sales",
      summary:
        "Aplikasi operasional kedai yang menghubungkan kasir, katalog produk, varian minuman, stok bahan, antrean pesanan, dan pengelolaan meja.",
      challenge:
        "Kasir perlu mencari produk, mengatur varian, menyusun pesanan, dan memproses pembayaran sambil menjaga pemakaian bahan tetap tercatat. Pesanan dari pelanggan mobile juga perlu diteruskan ke antrean karyawan, sementara pemilik membutuhkan data stok, transaksi, dan meja yang saling terhubung.",
      solution:
        "Membangun POS web dengan pencarian dan filter kategori, keranjang, pilihan varian Base/Lite untuk kopi, serta checkout tunai dan QRIS. Aplikasi menghitung kebutuhan resep dan memperbarui stok bahan saat transaksi diproses. Alur ini dilengkapi antrean pesanan realtime, verifikasi QRIS mobile, pengelolaan meja, dan laporan operasional.",
      result:
        "Kasir dapat menangani transaksi dari satu layar, sedangkan pesanan mobile masuk ke antrean karyawan dan perubahan statusnya diperbarui tanpa memuat ulang halaman. Data resep, stok, meja, dan transaksi dikelola dalam aplikasi yang sama tanpa mengandalkan klaim metrik yang tidak dipublikasikan.",
      featuredImage: "/images/portfolio/ciks-coffee-point-of-sales.webp",
      projectUrl: "https://github.com/DeryWahyu/ciks_coffee_web",
      techStack: [
        "Laravel 13",
        "PHP 8.3+",
        "MySQL",
        "Tailwind CSS",
        "Laravel Reverb",
      ],
      published: true,
      order: 4,
    },
  ];

  await prisma.caseStudy.deleteMany({
    where: {
      slug: {
        in: [
          "technova-b2b-platform",
          "kopi-kita-ecommerce",
          "finsmart-mobile-app",
          "medikare-cloud-hospital",
        ],
      },
    },
  });
  for (const cs of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: cs.slug },
      update: cs,
      create: cs,
    });
  }

  console.log("✔ Case studies seeded");

  // ----------------------------------------------------------------
  // Invoices
  // ----------------------------------------------------------------
  const year = new Date().getFullYear();

  // Paid invoice
  await prisma.invoice.create({
    data: {
      number: `INV-${year}-0001`,
      status: "PAID",
      issueDate: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      paidAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      subtotal: "12500000",
      taxRate: "11",
      taxAmount: "1375000",
      total: "13875000",
      currency: "IDR",
      clientId: client1.id,
      projectId: project1.id,
      notes: "Pembayaran termin 1, Discovery + Design.",
      items: {
        create: [
          {
            description: "Discovery & Wireframing",
            quantity: "1",
            price: "5000000",
            total: "5000000",
            order: 1,
          },
          {
            description: "UI/UX Design (10 halaman)",
            quantity: "10",
            price: "750000",
            total: "7500000",
            order: 2,
          },
        ],
      },
    },
  });

  // Sent invoice
  await prisma.invoice.create({
    data: {
      number: `INV-${year}-0002`,
      status: "SENT",
      issueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000),
      subtotal: "8000000",
      taxRate: "11",
      taxAmount: "880000",
      total: "8880000",
      currency: "IDR",
      clientId: client1.id,
      projectId: project1.id,
      notes: "Pembayaran termin 2, Frontend development.",
      items: {
        create: [
          {
            description: "Frontend Development (milestone 3)",
            quantity: "1",
            price: "8000000",
            total: "8000000",
            order: 1,
          },
        ],
      },
    },
  });

  // Draft invoice for client2
  await prisma.invoice.create({
    data: {
      number: `INV-${year}-0003`,
      status: "DRAFT",
      issueDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      subtotal: "7500000",
      taxRate: "11",
      taxAmount: "825000",
      total: "8325000",
      currency: "IDR",
      clientId: client2.id,
      projectId: project2.id,
      notes: "Pembayaran awal, Riset & Prototype.",
      items: {
        create: [
          {
            description: "User Research & Prototype",
            quantity: "1",
            price: "7500000",
            total: "7500000",
            order: 1,
          },
        ],
      },
    },
  });

  // Invoices for client3 (project3)
  await prisma.invoice.create({
    data: {
      number: `INV-${year}-0004`,
      status: "PAID",
      issueDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      paidAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      subtotal: "19250000",
      taxRate: "11",
      taxAmount: "2117500",
      total: "21367500",
      currency: "IDR",
      clientId: client3.id,
      projectId: project3.id,
      notes: "Pembayaran termin 1 (50%), Discovery, Arsitektur & UI/UX Design.",
      items: {
        create: [
          {
            description: "Discovery & Perancangan Arsitektur",
            quantity: "1",
            price: "8250000",
            total: "8250000",
            order: 1,
          },
          {
            description: "Desain UI/UX & Design System",
            quantity: "1",
            price: "11000000",
            total: "11000000",
            order: 2,
          },
        ],
      },
    },
  });

  await prisma.invoice.create({
    data: {
      number: `INV-${year}-0005`,
      status: "SENT",
      issueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000),
      subtotal: "9625000",
      taxRate: "11",
      taxAmount: "1058750",
      total: "10683750",
      currency: "IDR",
      clientId: client3.id,
      projectId: project3.id,
      notes:
        "Pembayaran termin 2 (25%), Frontend & Integrasi Dashboard Analytics.",
      items: {
        create: [
          {
            description:
              "Frontend & Integrasi Dashboard Analytics (Milestone 3)",
            quantity: "1",
            price: "9625000",
            total: "9625000",
            order: 1,
          },
        ],
      },
    },
  });

  console.log("✔ Invoices seeded");

  // --- Calculator Config & Data ---
  await prisma.calculatorConfig.upsert({
    where: { id: "calculator" },
    update: {
      featureDisclaimer:
        'Satu input = satu fitur spesifik.\n[BENAR] Contoh: "Login dengan Google"\n[SALAH] Contoh: "Sistem login lengkap dengan social media, 2FA, dan forgot password"\n\nJika fitur terlalu besar, tim kami akan memecahnya saat review.',
      revisionPolicy:
        "• Bug dari Aldera Tech = revisi gratis tanpa batas\n• Revisi dari Anda = 2x gratis (1 revisi = 1 fitur)\n• Revisi tambahan = Rp 300.000/fitur\n• Contoh: Jika Anda ingin merevisi 3 fitur sekaligus, itu menggunakan 3 jatah revisi.",
    },
    create: {
      featureDisclaimer:
        'Satu input = satu fitur spesifik.\n[BENAR] Contoh: "Login dengan Google"\n[SALAH] Contoh: "Sistem login lengkap dengan social media, 2FA, dan forgot password"\n\nJika fitur terlalu besar, tim kami akan memecahnya saat review.',
      revisionPolicy:
        "• Bug dari Aldera Tech = revisi gratis tanpa batas\n• Revisi dari Anda = 2x gratis (1 revisi = 1 fitur)\n• Revisi tambahan = Rp 300.000/fitur\n• Contoh: Jika Anda ingin merevisi 3 fitur sekaligus, itu menggunakan 3 jatah revisi.",
      freeRevisions: 2,
      revisionPricePerItem: 300000,
      urgencyMultiplier: 1.5,
      urgencyThresholdDays: 14,
      dpPercentage: 25,
    },
  });

  await prisma.featureOption.deleteMany();
  await prisma.addOnOption.deleteMany();
  await prisma.projectType.deleteMany();

  await prisma.projectType.create({
    data: {
      name: "Web App & SaaS",
      slug: "web-app",
      description:
        "Platform SaaS, web application kustom, dashboard analytics, dan portal korporat interaktif",
      basePrice: 12000000,
      icon: "code2",
      dependentFields: [
        {
          label: "Jumlah Modul / Halaman Utama",
          type: "number",
          pricePerUnit: 750000,
          unit: "modul",
          min: 1,
          max: 50,
        },
      ],
      order: 0,
    },
  });

  await prisma.projectType.create({
    data: {
      name: "Mobile App iOS / Android",
      slug: "mobile-app",
      description:
        "Aplikasi mobile cross-platform (React Native / Flutter) siap rilis di Play Store & App Store",
      basePrice: 15000000,
      icon: "smartphone",
      dependentFields: [
        {
          label: "Jumlah Layar / Screen Utama",
          type: "number",
          pricePerUnit: 800000,
          unit: "layar",
          min: 1,
          max: 40,
        },
      ],
      order: 1,
    },
  });

  await prisma.projectType.create({
    data: {
      name: "E-Commerce Platform",
      slug: "ecommerce",
      description:
        "Toko online kustom, payment gateway Midtrans, sistem katalog, manajemen inventori, dan logistik kurir",
      basePrice: 18000000,
      icon: "shoppingBag",
      dependentFields: [
        {
          label: "Jumlah Fitur Transaksi Khusus",
          type: "number",
          pricePerUnit: 1000000,
          unit: "fitur",
          min: 1,
          max: 20,
        },
      ],
      order: 2,
    },
  });

  await prisma.projectType.create({
    data: {
      name: "Custom Enterprise Solution",
      slug: "custom-enterprise",
      description:
        "Sistem arsitektur enterprise kustom, AI integration, otomasi workflow bisnis, dan integrasi API legacy",
      basePrice: 25000000,
      icon: "layers",
      dependentFields: [
        {
          label: "Jumlah Integrasi Sub-sistem",
          type: "number",
          pricePerUnit: 1500000,
          unit: "integrasi",
          min: 1,
          max: 15,
        },
      ],
      order: 3,
    },
  });

  // Standard features (all project types)
  const standardFeatures = [
    { name: "Login / Register", price: 500000 },
    { name: "Dashboard Admin", price: 1000000 },
    { name: "Upload File", price: 500000 },
    { name: "Notifikasi Email", price: 500000 },
    { name: "Search & Filter", price: 500000 },
    { name: "CRUD Data", price: 500000 },
    { name: "Export PDF/Excel", price: 500000 },
  ];
  for (let i = 0; i < standardFeatures.length; i++) {
    await prisma.featureOption.create({
      data: { ...standardFeatures[i], order: i, isMajor: false },
    });
  }

  // Major features
  const majorFeatures = [
    {
      name: "Integrasi Payment Gateway",
      price: 3000000,
      disclaimer: "Termasuk Midtrans. Gateway lain mungkin berbeda harga.",
    },
    {
      name: "Integrasi API Pihak Ketiga",
      price: 2000000,
      disclaimer:
        "Satu integrasi per item. Jika butuh 3 API berbeda, tambahkan 3x.",
    },
    { name: "Real-time Chat", price: 2500000 },
    { name: "Multi-language (i18n)", price: 1500000 },
    { name: "Sistem Role & Permission", price: 1500000 },
  ];
  for (let i = 0; i < majorFeatures.length; i++) {
    await prisma.featureOption.create({
      data: {
        ...majorFeatures[i],
        order: standardFeatures.length + i,
        isMajor: true,
      },
    });
  }

  // Add-ons
  await prisma.addOnOption.create({
    data: {
      name: "Domain + Deploy",
      description: "Termasuk domain .com/.id dan hosting/deploy ke server",
      pricePerMonth: 150000,
      minMonths: 3,
      maxMonths: 12,
      order: 0,
    },
  });
  await prisma.addOnOption.create({
    data: {
      name: "Maintenance",
      description: "Pemeliharaan rutin, update keamanan, dan monitoring",
      pricePerMonth: 500000,
      minMonths: 1,
      maxMonths: 12,
      order: 1,
    },
  });

  console.log("✔ Calculator config & data seeded");

  console.log("\n✅ Seeding complete!");
  console.log("Six static seeded accounts are ready.");
  console.log(
    "Each account must change its password before using the application."
  );
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
