import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ForcePasswordChangeDialog } from "./_components/force-password-change-dialog";
import { isStaff } from "@/lib/permissions";
import { ADMIN_ROUTES, AUTH_ROUTES, DASHBOARD_ROUTES } from "@/lib/routes";
import { getSafeInternalPath } from "@/lib/safe-internal-path";
import { prisma } from "@/lib/prisma";

type ForcePasswordChangePageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
};

export default async function ForcePasswordChangePage({
  searchParams,
}: ForcePasswordChangePageProps) {
  const session = await auth();
  if (!session?.user?.id) redirect(AUTH_ROUTES.login);

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { isActive: true, mustChangePassword: true },
  });
  if (!user?.isActive) redirect(AUTH_ROUTES.login);

  const defaultPath = isStaff(session.user.roles ?? session.user.role)
    ? ADMIN_ROUTES.home
    : DASHBOARD_ROUTES.home;
  if (!user.mustChangePassword) redirect(defaultPath);

  const params = await searchParams;
  const callbackUrl = Array.isArray(params.callbackUrl)
    ? params.callbackUrl[0]
    : params.callbackUrl;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8">
      <ForcePasswordChangeDialog
        nextPath={getSafeInternalPath(callbackUrl, defaultPath)}
      />
    </main>
  );
}
