import { auth } from "@/auth";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { isServiceAvailable } from "@/lib/service-availability";
import { PublicShell } from "./_components/public-shell";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [session, aiRelayEnabled] = await Promise.all([
    auth(),
    isServiceAvailable("ai_router"),
  ]);
  return (
    <PublicShell
      navbar={<Navbar session={session} />}
      footer={<Footer aiRelayEnabled={aiRelayEnabled} />}
    >
      {children}
    </PublicShell>
  );
}
