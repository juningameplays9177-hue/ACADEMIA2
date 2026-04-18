import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import type { AppSession, TenantContext } from "@/types/app";

type AppShellProps = {
  session: AppSession;
  tenant: TenantContext;
  children: ReactNode;
};

export function AppShell({ session, tenant, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar role={session.role} session={session} />
      <div className="lg:pl-[290px]">
        <Header session={session} tenant={tenant} />
        <main className="page-shell">{children}</main>
      </div>
    </div>
  );
}
