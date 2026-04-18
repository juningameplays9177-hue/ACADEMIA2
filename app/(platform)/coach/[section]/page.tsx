import { notFound } from "next/navigation";
import { AiAssistantCard } from "@/components/dashboard/ai-assistant-card";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { getSectionConfig } from "@/lib/route-section";

export default async function CoachSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = getSectionConfig("COACH", section);

  if (!config) {
    notFound();
  }

  return (
    <DashboardPage
      config={config}
      aside={
        <>
          {section === "chat" ? <ChatPanel /> : null}
          {section === "workouts" ? (
            <AiAssistantCard
              endpoint="/api/ai/workout"
              title="Assistente de treino"
              placeholder="Ex.: treino para aluna iniciante com foco em glúteos e 3x/semana"
            />
          ) : null}
        </>
      }
    />
  );
}
