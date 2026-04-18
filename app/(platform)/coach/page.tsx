import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { overviewContent } from "@/lib/dashboard-data";

export default function CoachDashboardPage() {
  return <DashboardPage config={overviewContent.COACH} />;
}
