import { Activity, Flame, MousePointerClick, Users } from "lucide-react";
import {
  FREE_TOOLS,
  TOOL_CATEGORIES,
} from "@/app/(public)/tools/_data/tools-registry";
import { AdminBanner } from "@/app/admin/_components/admin-banner";
import { AdminMascot } from "@/app/admin/_components/admin-mascot";
import { AdminStatCard } from "@/app/admin/_components/admin-stat-card";
import { ParamFilterPills } from "@/components/shared/param-filter-pills";
import { ParamFilterSelect } from "@/components/shared/param-filter-select";
import { SearchFilterBar } from "@/components/shared/search-filter-bar";
import type { AdminToolsUsageData } from "../_data/tools-usage";
import { ToolsUsageRanking } from "./tools-usage-ranking";
import { ToolsUsageTable } from "./tools-usage-table";

const RANGE_OPTIONS = [
  { label: "Hari Ini", value: "today" },
  { label: "7 Hari", value: "7d" },
  { label: "30 Hari", value: "30d" },
  { label: "Semua Waktu", value: "all" },
];

const SORT_OPTIONS = [
  { label: "Paling Ramai", value: "popular" },
  { label: "Paling Sedikit", value: "least" },
  { label: "Terbaru Digunakan", value: "recent" },
];

const USER_TYPE_OPTIONS = [
  { label: "Semua Pengguna", value: "ALL" },
  { label: "Akun Login", value: "REGISTERED" },
  { label: "Pengunjung Tamu", value: "GUEST" },
];

const EVENT_OPTIONS = [
  { label: "Semua Aktivitas", value: "ALL" },
  { label: "Pemakaian Aktif", value: "USE" },
  { label: "Kunjungan Halaman", value: "VIEW" },
];

const CATEGORY_OPTIONS = [
  { label: "Semua Kategori", value: "ALL" },
  ...TOOL_CATEGORIES.map((c) => ({ label: c.label, value: c.id })),
];

const TOOL_OPTIONS = [
  { label: "Semua Tools", value: "ALL" },
  ...FREE_TOOLS.map((t) => ({ label: t.shortTitle, value: t.slug })),
];

export function ToolsUsageContent({ data }: { data: AdminToolsUsageData }) {
  const { summary, rankings, logs, totalLogCount, page, pageSize, filters } =
    data;

  return (
    <div className="space-y-6">
      <AdminBanner
        data-admin-page-header
        className="flex flex-wrap items-center justify-between gap-4"
        category="analytics"
        mascot={<AdminMascot pose="vision" size="header" />}
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Pemantauan Tools Gratis
          </h1>
          <p className="text-sm text-muted-foreground">
            Pantau pengguna, tren kunjungan, dan peringkat alat gratis paling
            diminati di Aldera Tech.
          </p>
        </div>
      </AdminBanner>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStatCard
          label="Total Aktivitas"
          value={summary.totalEvents}
          helper={`${summary.useEvents} pemakaian · ${summary.viewEvents} kunjungan`}
          icon={Activity}
          artwork="tech-web"
          toneClassName="border-primary/20 bg-primary/10 text-primary"
        />
        <AdminStatCard
          label="Pengguna Unik"
          value={summary.uniqueVisitors}
          helper={`${summary.registeredUsers} akun login · ${summary.guestVisitors} tamu`}
          icon={Users}
          artwork="service-quality"
          toneClassName="border-sky-200 bg-sky-50 text-sky-700"
        />
        <AdminStatCard
          label="Pemakaian Aktif"
          value={summary.useEvents}
          helper="Interaksi & proses di dalam tool"
          icon={MousePointerClick}
          artwork="tech-backend"
          toneClassName="border-emerald-200 bg-emerald-50 text-emerald-700"
        />
        <AdminStatCard
          label="Tool Paling Ramai"
          value={summary.topTool?.shortTitle ?? "Belum ada"}
          helper={
            summary.topTool
              ? `${summary.topTool.totalEvents} aktivitas · ${summary.topTool.uniqueVisitors} pengguna`
              : "Belum ada aktivitas pada periode ini"
          }
          icon={Flame}
          artwork="service-seo"
          toneClassName="border-amber-200 bg-amber-50 text-amber-700"
        />
      </div>

      <div className="space-y-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ParamFilterPills
            paramKey="range"
            options={RANGE_OPTIONS}
            defaultValue="30d"
          />
          <ParamFilterSelect
            paramKey="sort"
            options={SORT_OPTIONS}
            defaultValue="popular"
            placeholder="Urutkan peringkat..."
            ariaLabel="Urutkan peringkat tools"
            className="h-9 w-[180px] text-xs"
          />
        </div>

        <SearchFilterBar
          placeholder="Cari nama, email, IP, atau nama tool..."
          searchParamKey="q"
        >
          <ParamFilterSelect
            paramKey="category"
            options={CATEGORY_OPTIONS}
            placeholder="Kategori"
            ariaLabel="Filter kategori tool"
            className="h-9 w-[165px] text-xs"
          />
          <ParamFilterSelect
            paramKey="tool"
            options={TOOL_OPTIONS}
            placeholder="Pilih tool"
            ariaLabel="Filter nama tool"
            className="h-9 w-[185px] text-xs"
          />
          <ParamFilterSelect
            paramKey="userType"
            options={USER_TYPE_OPTIONS}
            placeholder="Tipe pengguna"
            ariaLabel="Filter tipe pengguna"
            className="h-9 w-[155px] text-xs"
          />
          <ParamFilterSelect
            paramKey="event"
            options={EVENT_OPTIONS}
            placeholder="Jenis aktivitas"
            ariaLabel="Filter jenis aktivitas"
            className="h-9 w-[155px] text-xs"
          />
        </SearchFilterBar>
      </div>

      <ToolsUsageRanking rankings={rankings} filters={filters} />

      <ToolsUsageTable
        logs={logs}
        totalLogCount={totalLogCount}
        page={page}
        pageSize={pageSize}
        filters={filters}
      />
    </div>
  );
}
