import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { overviewContent } from "@/lib/dashboard-data";

export default function UltraDashboardPage() {
  return <DashboardPage config={overviewContent.ULTRA_ADMIN} />;
}
