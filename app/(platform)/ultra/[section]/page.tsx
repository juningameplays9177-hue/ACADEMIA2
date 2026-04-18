import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { TenantManagementPanel } from "@/components/ultra/tenant-management-panel";
import { getSectionConfig } from "@/lib/route-section";
import { getGlobalMetrics, listTenantsSummary } from "@/repositories/tenant-repository";

export default async function UltraSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = getSectionConfig("ULTRA_ADMIN", section);

  if (!config) {
    notFound();
  }

  const [metrics, tenants] = await Promise.all([getGlobalMetrics(), listTenantsSummary()]);

  return (
    <DashboardPage
      config={config}
      aside={
        <>
          {section === "tenants" ? (
            <TenantManagementPanel tenants={tenants} />
          ) : (
            <>
              <Card className="space-y-4">
                <div>
                  <p className="text-sm text-muted">Resumo global</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">Indicadores da plataforma</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-muted">Receita</p>
                    <p className="mt-1 text-xl font-semibold text-white">
                      {metrics.globalRevenue.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-muted">Academias</p>
                    <p className="mt-1 text-xl font-semibold text-white">{metrics.totalGyms}</p>
                  </div>
                </div>
              </Card>
              <Card className="space-y-3">
                <div>
                  <p className="text-sm text-muted">Top tenants</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">Operação ativa</h3>
                </div>
                {tenants.slice(0, 3).map((tenant) => (
                  <div key={tenant.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-medium text-white">{tenant.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      {tenant.plan} • {tenant.status} • {tenant.users} usuários
                    </p>
                  </div>
                ))}
              </Card>
            </>
          )}
        </>
      }
    />
  );
}
