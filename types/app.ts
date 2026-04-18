import { UserRole } from "@/lib/constants";

export type UserAcademy = {
  tenantId: string;
  name: string;
  slug: string;
  city?: string;
  logoUrl?: string;
  status: "ACTIVE" | "SUSPENDED" | "BLOCKED";
  membershipStatus?: "ACTIVE" | "PENDING" | "INACTIVE";
  planName?: string;
  amountCents?: number;
};

export type AppSession = {
  userId: string;
  role: UserRole;
  name: string;
  email: string;
  avatarUrl?: string;
  academies: UserAcademy[];
  activeTenantId?: string;
  activeAcademyName?: string;
  activeAcademySlug?: string;
  activeMembershipStatus?: "ACTIVE" | "PENDING" | "INACTIVE";
};

export type TenantContext = {
  tenantId?: string;
  tenantSlug: string;
  tenantName: string;
  domain?: string;
  status: "ACTIVE" | "SUSPENDED" | "BLOCKED";
};

export type StatCard = {
  label: string;
  value: string;
  change?: string;
};
