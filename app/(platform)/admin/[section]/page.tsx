import { notFound } from "next/navigation";
import { PaymentCard } from "@/components/dashboard/payment-card";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { getSectionConfig } from "@/lib/route-section";

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = getSectionConfig("ADMIN", section);

  if (!config) {
    notFound();
  }

  return (
    <DashboardPage
      config={config}
      aside={
        <>
          {section === "payments" || section === "plans" ? (
            <PaymentCard
              planName="Tenant Premium"
              amountCents={49900}
              customerEmail="admin@fitprime.com"
            />
          ) : null}
        </>
      }
    />
  );
}
