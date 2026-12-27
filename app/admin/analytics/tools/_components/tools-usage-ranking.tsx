import Link from "next/link";
import { Flame, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ADMIN_ROUTES } from "@/lib/routes";
import { cn, formatDate } from "@/lib/utils";
import type {
  NormalizedToolUsageFilters,
  ToolRankingItem,
} from "../_data/tools-usage";

const SORT_TITLE_MAP = {
  popular: "Peringkat Tools Paling Ramai",
  least: "Peringkat Tools Paling Sedikit Dipakai",
  recent: "Tools Terbaru Digunakan",
} as const;

export function ToolsUsageRanking({
  rankings,
  filters,
}: {
  rankings: readonly ToolRankingItem[];
  filters: NormalizedToolUsageFilters;
}) {
  const maxEvents = Math.max(...rankings.map((item) => item.totalEvents), 1);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <CardTitle className="flex items-center gap-2 text-base">
            <Flame className="size-4 text-primary" aria-hidden="true" />
            {SORT_TITLE_MAP[filters.sort]}
          </CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Klik nama tool untuk menyaring riwayat penggunanya di tabel bawah.
          </p>
        </div>
        <Badge variant="secondary" className="font-mono text-xs">
          {rankings.length} tools
        </Badge>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-14 text-center">#</TableHead>
              <TableHead>Tool Gratis</TableHead>
              <TableHead className="min-w-[180px]">Total Aktivitas</TableHead>
              <TableHead className="hidden text-right sm:table-cell">
                Pemakaian
              </TableHead>
              <TableHead className="hidden text-right md:table-cell">
                Kunjungan
              </TableHead>
              <TableHead className="text-right">Pengguna Unik</TableHead>
              <TableHead className="hidden text-right lg:table-cell">
                Terakhir Dipakai
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rankings.map((item, idx) => {
              const rank = idx + 1;
              const widthPct =
                item.totalEvents > 0
                  ? Math.max(
                      6,
                      Math.round((item.totalEvents / maxEvents) * 100)
                    )
                  : 0;
              const isSelected = filters.tool === item.slug;
              const filterHref = ADMIN_ROUTES.toolsUsageWithParams({
                q: filters.q || undefined,
                tool: isSelected ? "ALL" : item.slug,
                category: filters.category,
                userType: filters.userType,
                event: filters.event,
                range: filters.range,
                sort: filters.sort,
                page: 1,
              });

              return (
                <TableRow
                  key={item.slug}
                  className={cn(isSelected && "bg-primary/5")}
                >
                  <TableCell className="text-center font-mono text-xs">
                    <span
                      className={cn(
                        "inline-flex size-6 items-center justify-center rounded-full font-bold",
                        filters.sort === "popular" &&
                          rank === 1 &&
                          item.totalEvents > 0
                          ? "bg-amber-100 text-amber-800"
                          : filters.sort === "popular" &&
                              rank === 2 &&
                              item.totalEvents > 0
                            ? "bg-sky-100 text-sky-800"
                            : filters.sort === "popular" &&
                                rank === 3 &&
                                item.totalEvents > 0
                              ? "bg-indigo-100 text-indigo-800"
                              : "text-muted-foreground"
                      )}
                    >
                      {rank}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Link
                      href={filterHref}
                      className="group inline-flex flex-col gap-0.5 hover:text-primary"
                    >
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                        {item.shortTitle}
                        {isSelected ? (
                          <Filter
                            className="size-3 text-primary"
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {item.categoryLabel}
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 text-sm font-bold tabular-nums">
                        {item.totalEvents}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-right font-medium text-emerald-700 tabular-nums sm:table-cell">
                    {item.useCount}
                  </TableCell>
                  <TableCell className="hidden text-right text-muted-foreground tabular-nums md:table-cell">
                    {item.viewCount}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="text-sm font-semibold tabular-nums">
                      {item.uniqueVisitors}
                    </div>
                    <div className="text-[11px] text-muted-foreground tabular-nums">
                      {item.registeredUsers} akun · {item.guestVisitors} tamu
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-right text-xs text-muted-foreground tabular-nums lg:table-cell">
                    {item.lastUsedAt
                      ? formatDate(item.lastUsedAt, {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Belum ada"}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
