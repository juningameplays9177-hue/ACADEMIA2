import { notFound } from "next/navigation";
import { AiAssistantCard } from "@/components/dashboard/ai-assistant-card";
import { CalorieProgressCard } from "@/components/dashboard/calorie-progress-card";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { PaymentCard } from "@/components/dashboard/payment-card";
import { getSectionConfig } from "@/lib/route-section";
import { requireActiveSession, requireStudentPaymentAccess } from "@/middlewares/with-role-guard";

export default async function StudentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const session = await requireActiveSession(["STUDENT"]);
  await requireStudentPaymentAccess(section);
  const config = getSectionConfig("STUDENT", section);

  if (!config) {
    notFound();
  }

  return (
    <DashboardPage
      config={config}
      aside={
        <>
          {section === "nutrition" ? (
            <>
              <CalorieProgressCard dailyLimit={2000} initialCalories={1200} />
              <AiAssistantCard
                endpoint="/api/ai/diet"
                title="Sugestão de dieta"
                placeholder="Ex.: dieta para cutting com 2200 kcal e treino 5x por semana"
              />
            </>
          ) : section === "workouts" ? (
            <AiAssistantCard
              endpoint="/api/ai/workout"
              title="Sugestão de treino"
              placeholder="Ex.: treino para hipertrofia intermediária com 4 dias"
            />
          ) : section === "payments" ? (
            <PaymentCard
              planName={
                session.academies.find((academy) => academy.tenantId === session.activeTenantId)?.planName ??
                "Plano Premium"
              }
              amountCents={
                session.academies.find((academy) => academy.tenantId === session.activeTenantId)?.amountCents ??
                16900
              }
              customerEmail={session.email}
              status={session.activeMembershipStatus}
              tenantId={session.activeTenantId}
            />
          ) : null}
        </>
      }
    />
  );
}
