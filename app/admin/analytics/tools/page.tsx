import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { hasPermission, isStaff, PERMISSIONS } from "@/lib/permissions";
import { ADMIN_ROUTES, AUTH_ROUTES, DASHBOARD_ROUTES } from "@/lib/routes";
import { ToolsUsageContent } from "./_components/tools-usage-content";
import {
  getAdminToolsUsage,
  type ToolUsageRawSearchParams,
} from "./_data/tools-usage";

export const metadata = {
  title: "Pemantauan Tools Gratis",
  description:
    "Pantau pengguna dan peringkat popularitas seluruh tools gratis Aldera Tech.",
};

export interface AdminToolsUsagePageProps {
  searchParams: Promise<ToolUsageRawSearchParams>;
}

export default async function AdminToolsUsagePage({
  searchParams,
}: AdminToolsUsagePageProps) {
  const session = await auth();
  if (!session?.user) {
    redirect(AUTH_ROUTES.loginWithCallback(ADMIN_ROUTES.toolsUsage));
  }

  const roles =
    session.user.roles ?? (session.user.role ? [session.user.role] : []);

  if (!hasPermission(roles, PERMISSIONS.ANALYTICS_VIEW)) {
    redirect(isStaff(roles) ? ADMIN_ROUTES.home : DASHBOARD_ROUTES.home);
  }

  const sp = await searchParams;
  const data = await getAdminToolsUsage(sp ?? {});

  return <ToolsUsageContent data={data} />;
}
