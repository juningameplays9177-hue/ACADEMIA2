import { redirect } from "next/navigation";
import { requireActiveSession } from "@/middlewares/with-role-guard";

export default async function DashboardRedirectPage() {
  const session = await requireActiveSession();

  const destination =
    session.role === "STUDENT"
      ? "/student"
      : session.role === "COACH"
        ? "/coach"
        : session.role === "ADMIN"
          ? "/admin"
          : "/ultra";

  redirect(destination);
}
