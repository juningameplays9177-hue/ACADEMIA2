import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { overviewContent } from "@/lib/dashboard-data";
import { requireStudentPaymentAccess } from "@/middlewares/with-role-guard";

export default async function StudentDashboardPage() {
  await requireStudentPaymentAccess("dashboard");
  return <DashboardPage config={overviewContent.STUDENT} />;
}
