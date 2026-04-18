import { AppShell } from "@/components/layout/app-shell";
import { requireActiveSession } from "@/middlewares/with-role-guard";
import { resolveTenantContext } from "@/services/tenant/tenant-resolver";

export default async function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireActiveSession();
  const tenant = await resolveTenantContext();

  return (
    <AppShell session={session} tenant={tenant}>
      {children}
    </AppShell>
  );
}
