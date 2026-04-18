import { redirect } from "next/navigation";
import { AcademySelector } from "@/components/auth/academy-selector";
import { Card } from "@/components/ui/card";
import { requireSession } from "@/middlewares/with-role-guard";
import { listActiveTenants } from "@/repositories/tenant-repository";

export default async function SelectAcademyPage() {
  const session = await requireSession();

  if (session.activeTenantId) {
    redirect("/dashboard");
  }

  const allActiveTenants = await listActiveTenants();
  const academies = allActiveTenants.map((tenant) => {
    const linkedAcademy = (session.academies ?? []).find(
      (academy) => academy.tenantId === tenant.id || academy.slug === tenant.slug,
    );

    return {
      tenantId: tenant.id,
      name: tenant.name,
      slug: tenant.slug,
      city: tenant.city,
      logoUrl: tenant.logoUrl,
      status: tenant.status === "ACTIVE" ? "ACTIVE" : "SUSPENDED",
      membershipStatus: linkedAcademy?.membershipStatus ?? "INACTIVE",
      planName: linkedAcademy?.planName ?? tenant.plan,
      amountCents: linkedAcademy?.amountCents ?? 16900,
    };
  });

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-hero-grid opacity-80" />
      <div className="relative mx-auto max-w-7xl">
        <Card className="glass-panel p-6 sm:p-8 lg:p-10">
          <AcademySelector session={session} academies={academies} />
        </Card>
      </div>
    </main>
  );
}
