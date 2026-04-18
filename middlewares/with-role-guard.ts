import { redirect } from "next/navigation";
import { getSession } from "@/services/auth/session";
import type { UserRole } from "@/lib/constants";

export async function requireSession(allowedRoles?: UserRole[]) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (allowedRoles && !allowedRoles.includes(session.role)) {
    redirect("/");
  }

  return session;
}

export async function requireActiveSession(allowedRoles?: UserRole[]) {
  const session = await requireSession(allowedRoles);

  if (session.role !== "ULTRA_ADMIN" && !session.activeTenantId) {
    redirect("/");
  }

  return session;
}

export async function requireStudentPaymentAccess(section?: string) {
  const session = await requireActiveSession(["STUDENT"]);
  const allowedWhenBlocked = new Set(["payments", "profile"]);

  if (session.activeMembershipStatus !== "ACTIVE" && !allowedWhenBlocked.has(section ?? "dashboard")) {
    redirect("/student/payments");
  }

  return session;
}
