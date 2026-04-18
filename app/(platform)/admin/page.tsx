import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { overviewContent } from "@/lib/dashboard-data";

export default function AdminDashboardPage() {
  return <DashboardPage config={overviewContent.ADMIN} />;
}
