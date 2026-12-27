import Link from "next/link";
import { RotateCcw, UserCheck, UserRound } from "lucide-react";
import { AdminEmptyState } from "@/app/admin/_components/admin-empty-state";
import { DataPagination } from "@/components/shared/data-pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ROLE_LABELS } from "@/lib/permissions";
import { ADMIN_ROUTES } from "@/lib/routes";
import { formatDate } from "@/lib/utils";
import type {
  NormalizedToolUsageFilters,
  ToolUsageRow,
} from "../_data/tools-usage";

export function ToolsUsageTable({
  logs,
  totalLogCount,
  page,
  pageSize,
  filters,
}: {
  logs: readonly ToolUsageRow[];
  totalLogCount: number;
  page: number;
  pageSize: number;
  filters: NormalizedToolUsageFilters;
}) {
  const hasActiveFilter =
    Boolean(filters.q) ||
    filters.tool !== "ALL" ||
    filters.category !== "ALL" ||
    filters.userType !== "ALL" ||
    filters.event !== "ALL" ||
    filters.range !== "30d" ||
    filters.sort !== "popular";

  return (
    <Card className="overflow-hidden p-0">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b px-6 py-4">
        <div>
          <CardTitle className="text-base">
            Riwayat Pengguna Tools Gratis
          </CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Menampilkan {totalLogCount} catatan aktivitas yang cocok dengan
            filter saat ini.
          </p>
        </div>
        {hasActiveFilter ? (
          <Button asChild variant="outline" size="sm">
            <Link href={ADMIN_ROUTES.toolsUsage}>
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset Filter
            </Link>
          </Button>
        ) : null}
      </CardHeader>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Waktu</TableHead>
            <TableHead>Pengguna</TableHead>
            <TableHead>Tool</TableHead>
            <TableHead>Aktivitas</TableHead>
            <TableHead className="hidden md:table-cell">Perangkat</TableHead>
            <TableHead className="hidden lg:table-cell">IP</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="p-0">
                <AdminEmptyState context="toolUsage" />
              </TableCell>
            </TableRow>
          ) : (
            logs.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="text-xs text-muted-foreground tabular-nums">
                  {formatDate(row.createdAt, {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </TableCell>
                <TableCell>
                  {row.user ? (
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <UserCheck
                          className="size-3.5 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold">
                          {row.user.name}
                        </span>
                        <Badge
                          variant="secondary"
                          className="px-1.5 py-0 text-[10px]"
                        >
                          {row.user.roles
                            .map((r) => ROLE_LABELS[r] ?? r)
                            .join(", ")}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {row.user.email}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <UserRound
                          className="size-3.5 text-slate-400"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium">
                          {row.guestLabel}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Pengunjung tamu (tanpa login)
                      </div>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <div className="text-sm font-medium">{row.toolTitle}</div>
                  <div className="text-xs text-muted-foreground">
                    {row.toolCategoryLabel}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={row.eventType === "USE" ? "default" : "outline"}
                    className="text-xs"
                  >
                    {row.eventType === "USE" ? "Pemakaian" : "Kunjungan"}
                  </Badge>
                </TableCell>
                <TableCell className="hidden text-xs text-muted-foreground md:table-cell">
                  {row.deviceSummary}
                </TableCell>
                <TableCell className="hidden font-mono text-xs text-muted-foreground lg:table-cell">
                  {row.ip ?? "-"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <DataPagination
        currentPage={page}
        totalItems={totalLogCount}
        pageSize={pageSize}
      />
    </Card>
  );
}
